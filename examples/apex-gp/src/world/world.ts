/**
 * The circuit world, built from the shared track data (src/track) and a seed. Static geometry is merged per
 * material and repeats are instanced, so the whole world stays within about 100 draw calls.
 * No lights, sky, fog or post-processing here: those belong to the renderer setup.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { disposeObject3D } from '../kit/core/dispose/implementation.js';
import type { Track } from '../track/track.js';
import type { WorldBatches, WorldContext } from './context.js';
import { buildEnvironment } from './environment.js';
import { buildStructures } from './structures.js';
import { createMaterials } from './textures.js';
import { analyseTrack, buildTrackside } from './trackside.js';
import { Batch, Placement, color, instanced, prepare, type WorldPart } from './util.js';

export interface World {
  group: THREE.Group;
  /** Start gantry: `lit` red columns (0..5) are on; `out` switches every light off (lights out, go). */
  setStartLights(lit: number, out: boolean): void;
  /** Animates crowd and flags. Cheap: advances one shared time uniform. */
  update(dt: number, cameraPos: THREE.Vector3): void;
  dispose(): void;
}

export interface WorldOptions {
  /** Same seed, same world. */
  seed?: number;
  /** Max texture anisotropy (pass renderer.capabilities.getMaxAnisotropy(), capped at 8-16). */
  anisotropy?: number;
}

export interface WorldStats {
  drawCalls: number;
  meshes: number;
  crowd: number;
  trees: number;
  flags: number;
  tyres: number;
}

/** Draw calls of a subtree: one per visible mesh, or one per group of a multi-material mesh. */
export function countDrawCalls(root: THREE.Object3D): number {
  let n = 0;
  root.traverseVisible((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    n += Array.isArray(m.material) ? Math.max(1, m.geometry.groups.length) : 1;
  });
  return n;
}

function crowdGeometry(): THREE.BufferGeometry {
  const torso = prepare(new THREE.BoxGeometry(0.44, 0.6, 0.3), color(0xffffff), new THREE.Matrix4().makeTranslation(0, 0.75, 0));
  const head = prepare(new THREE.BoxGeometry(0.22, 0.24, 0.22), color(0xd9a27e), new THREE.Matrix4().makeTranslation(0, 1.19, 0));
  const g = mergeGeometries([torso, head], false);
  torso.dispose();
  head.dispose();
  if (!g) throw new Error('crowd geometry merge failed');
  return g;
}

export function buildWorld(track: Track, options: WorldOptions = {}): World {
  const seed = options.seed ?? 1950;
  const mats = createMaterials(options.anisotropy ?? 8);
  const batches: WorldBatches = {
    road: new Batch(), paint: new Batch(), kerb: new Batch(), gravel: new Batch(), concrete: new Batch(),
    metal: new Batch(), glass: new Batch(), ads: new Batch(), fence: new Batch(),
  };
  const ctx: WorldContext = {
    track, seed, place: new Placement(track), mats, batches,
    crowd: { matrices: [], colors: [] }, flags: { matrices: [], colors: [] }, objects: [], lights: [],
  };
  const zones = analyseTrack(track);
  buildTrackside(ctx, zones);
  buildStructures(ctx, zones);
  const env = buildEnvironment(ctx);

  const group = new THREE.Group();
  group.name = 'world';
  const add = (o: THREE.Object3D | null) => { if (o) group.add(o); };
  const surfaces: [keyof WorldBatches, THREE.Material, WorldPart, boolean, boolean][] = [
    ['road', mats.road, 'surface', false, true],
    ['paint', mats.paint, 'surface', false, true],
    ['kerb', mats.kerb, 'surface', false, true],
    ['gravel', mats.gravel, 'surface', false, true],
    ['concrete', mats.concrete, 'scenery', true, true],
    ['metal', mats.metal, 'scenery', true, true],
    ['glass', mats.glass, 'scenery', true, false],
    ['ads', mats.ads, 'scenery', false, true],
    ['fence', mats.fence, 'scenery', false, false],
  ];
  for (const [key, material, part, cast, receive] of surfaces) {
    const mesh = batches[key].mesh(material, key, part);
    if (!mesh) continue;
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    add(mesh);
  }
  for (const o of ctx.objects) add(o);
  const crowd = instanced(crowdGeometry(), mats.crowd, ctx.crowd.matrices, ctx.crowd.colors, 'crowd');
  if (crowd) { crowd.userData.minClearance = track.barrierOffset + 2; add(crowd); }
  const flagGeo = new THREE.PlaneGeometry(1.8, 1.1, 8, 1).translate(0.9, 0, 0);
  const flags = instanced(flagGeo, mats.flag, ctx.flags.matrices, ctx.flags.colors, 'flags');
  add(flags);
  group.updateMatrixWorld(true);

  const tyres = group.getObjectByName('tyre-walls') as THREE.InstancedMesh | undefined;
  const stats: WorldStats = {
    drawCalls: countDrawCalls(group), meshes: 0, crowd: ctx.crowd.matrices.length, trees: env.treeCount,
    flags: ctx.flags.matrices.length, tyres: tyres ? tyres.count : 0,
  };
  group.traverse((o) => { if ((o as THREE.Mesh).isMesh) stats.meshes++; });
  group.userData.stats = stats;

  const lights = ctx.lights.slice();
  const setStartLights = (lit: number, out: boolean) => {
    const on = out ? 0 : Math.max(0, Math.min(5, Math.floor(lit)));
    lights.forEach((m, k) => {
      const active = k < on;
      m.emissiveIntensity = active ? 6 : 0;
      m.color.setHex(active ? 0xff2a1a : 0x2a0606);
    });
  };
  setStartLights(0, true);

  return {
    group,
    setStartLights,
    update(dt) {
      if (Number.isFinite(dt)) mats.time.value = (mats.time.value + Math.min(Math.max(dt, 0), 0.1)) % 3600;
    },
    dispose() {
      group.removeFromParent();
      disposeObject3D(group);
    },
  };
}
