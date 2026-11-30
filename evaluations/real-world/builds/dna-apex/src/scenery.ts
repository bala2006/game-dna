/**
 * three.js meshes from the track data: terrain (a detailed square plus a coarse ring to the
 * horizon), road ribbons, curbs, guardrails, start gantry, corner boards, instanced trees in
 * culling cells, and landmarks. Reads the track; never writes simulation state.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createResourceTracker } from './kit/dispose.js';
import { createNoise, deriveSeed, smoothstep } from './kit/random.js';
import { hsv } from './kit/stage.js';
import { heightfieldGeometry, ribbonGeometry, type HeightFn } from './kit/world.js';
import type { Look } from './look.js';
import { bannerTexture } from './textures.js';
import { treeSpots, type Landmark, type Track, type TreeSpot } from './track.js';

export type GantryState = 'off' | 1 | 2 | 3 | 'go';

export interface Scenery {
  group: THREE.Group;
  /** Turbine blades, mast beacons. `time` in seconds of presentation time. */
  update(time: number, dt: number): void;
  setGantry(state: GantryState): void;
  /** `low` stops trees casting shadows and hides far tree cells. */
  setDetail(level: 'high' | 'low', viewer?: { x: number; z: number }): void;
  /** Ground height for the camera, so outside views stay above the terrain. */
  ground: HeightFn;
  counts: { trees: number; treeCells: number; posts: number; boards: number };
  dispose(): void;
}

const lift = (g: THREE.BufferGeometry, height: HeightFn): THREE.BufferGeometry => {
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + height(p.getX(i), p.getZ(i)));
  p.needsUpdate = true;
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
};

function shadeByHeight(g: THREE.BufferGeometry, top: number, low = 0.5, high = 1.08): THREE.BufferGeometry {
  const p = g.getAttribute('position'), c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const k = low + (high - low) * Math.min(1, Math.max(0, p.getY(i) / top));
    c.set([k, k, k], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}

function pineGeometries(): { crown: THREE.BufferGeometry; trunk: THREE.BufferGeometry } {
  const parts = [
    new THREE.ConeGeometry(2.7, 5.6, 9).translate(0, 4.4, 0),
    new THREE.ConeGeometry(2.0, 4.8, 9).translate(0, 7.3, 0),
    new THREE.ConeGeometry(1.2, 3.6, 8).translate(0, 9.9, 0),
  ];
  const crown = shadeByHeight(mergeGeometries(parts) ?? parts[0]!, 11.7, 0.45, 1.06);
  parts.forEach((p) => p.dispose());
  return { crown, trunk: new THREE.CylinderGeometry(0.16, 0.27, 3.4, 6).translate(0, 1.7, 0) };
}

function broadleafGeometries(seed: number): { crown: THREE.BufferGeometry; trunk: THREE.BufferGeometry } {
  const noise = createNoise(seed);
  const blob = (r: number, x: number, y: number, z: number, ch: number) => {
    const g = new THREE.IcosahedronGeometry(r, 1), p = g.getAttribute('position'), v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const k = 0.82 + 0.36 * noise.value(v.x * 0.9 + 10, v.y * 0.9 + v.z * 0.7, ch);
      p.setXYZ(i, v.x * k + x, v.y * k * 0.86 + y, v.z * k + z);
    }
    return g;
  };
  const parts = [blob(3.1, 0, 6.3, 0, 1), blob(2.3, 1.3, 7.7, -0.7, 2), blob(2.1, -1.2, 7.3, 0.9, 3)];
  const crown = mergeGeometries(parts) ?? parts[0]!;
  crown.computeVertexNormals();
  shadeByHeight(crown, 10.2, 0.42, 1.08);
  parts.forEach((p) => p.dispose());
  return { crown, trunk: new THREE.CylinderGeometry(0.2, 0.33, 4.6, 6).translate(0, 2.3, 0) };
}

export interface SceneryOptions {
  quality?: 'high' | 'low';
  /** Trees to place; defaults to 2600 (high) or 1500 (low). */
  trees?: number;
  /** At `low` detail, tree cells farther than this from the viewer are hidden. */
  treeRange?: number;
}

export function buildScenery(track: Track, look: Look, { quality = 'high', trees, treeRange = 520 }: SceneryOptions = {}): Scenery {
  const tracker = createResourceTracker({ keep: look.shared });
  const group = tracker.track(new THREE.Group());
  group.name = `track-${track.seed}`;
  const { frames, elevation, height, center, terrainHalf } = track;
  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[], { cast = false, receive = true } = {}) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = cast;
    m.receiveShadow = receive;
    group.add(m);
    return m;
  };

  // Terrain colors by rule: muted grass, dry patches, darker forest floor, rock on steep or high ground.
  const dry = createNoise(deriveSeed(track.seed, 'dry')), forest = createNoise(deriveSeed(track.seed, 'forest'));
  const rockColor = hsv(28, 0.17, 0.46), dryColor = hsv(50, 0.34, 0.5), forestColor = hsv(96, 0.36, 0.3);
  const terrainColor = (x: number, y: number, z: number, up: number) => {
    const c = hsv(84 + 16 * (dry.fbm(x / 300, z / 300, 2, 3) - 0.5), 0.36, 0.42);
    c.lerp(dryColor, 0.75 * smoothstep(0.52, 0.68, dry.fbm(x / 65, z / 65, 4, 3)));
    c.lerp(forestColor, 0.6 * smoothstep(0.44, 0.58, forest.fbm(x / 90, z / 90, 1, 3)));
    c.lerp(rockColor, Math.max(smoothstep(0.93, 0.8, up), smoothstep(70, 130, y)));
    return c;
  };
  const fineSpacing = 10;
  const fine = heightfieldGeometry({ size: terrainHalf * 2, segments: Math.round((terrainHalf * 2) / fineSpacing), height, color: terrainColor, uvTile: 7, offset: center });
  mesh(fine, look.terrain);
  // The coarse ring to the horizon shares the detailed square's edge vertices (both grids sit on
  // multiples of 40 m) and drops every cell inside it, so nothing is drawn twice.
  const farHalf = terrainHalf + 1600;
  const far = heightfieldGeometry({ size: farHalf * 2, segments: Math.round((farHalf * 2) / 40), height, color: terrainColor, uvTile: 7, offset: center });
  const farIndex = far.getIndex(), farPos = far.getAttribute('position');
  if (farIndex) {
    const inside = (i: number) => Math.abs(farPos.getX(i) - center.x) <= terrainHalf + 0.5 && Math.abs(farPos.getZ(i) - center.z) <= terrainHalf + 0.5;
    const kept: number[] = [];
    for (let t = 0; t < farIndex.count; t += 3) {
      const a = farIndex.getX(t), b = farIndex.getX(t + 1), c = farIndex.getX(t + 2);
      if (!(inside(a) && inside(b) && inside(c))) kept.push(a, b, c);
    }
    far.setIndex(kept);
  }
  mesh(far, look.terrain, { receive: false });

  // Road surface, paint, curbs at corners, guardrails and posts. Inside the flat band the ground is `elevation`.
  const { roadHalf: W, curb, barrier } = track;
  mesh(lift(ribbonGeometry(frames, { from: -W, to: W, y0: 0.03, vTile: W * 2 }), elevation), look.road);
  for (const s of [1, -1]) {
    const a = s * (W - 0.55), b = s * (W - 0.25);
    mesh(lift(ribbonGeometry(frames, { from: Math.min(a, b), to: Math.max(a, b), y0: 0.036, vTile: 4 }), elevation), look.line);
  }
  const red = hsv(2, 0.82, 0.78), white = hsv(40, 0.04, 0.93);
  const cornerOnly = (i: number) => Math.abs(track.curvature[i] ?? 0) < 1 / 170;
  mesh(lift(ribbonGeometry(frames, { from: W, to: W + curb, y0: 0.035, y1: 0.11, colorOf: (i) => (i % 2 ? red : white), flatColor: true, skip: cornerOnly }), elevation), look.curb);
  mesh(lift(ribbonGeometry(frames, { from: -W - curb, to: -W, y0: 0.11, y1: 0.035, colorOf: (i) => (i % 2 ? red : white), flatColor: true, skip: cornerOnly }), elevation), look.curb);
  for (const s of [1, -1]) {
    const rail = mesh(lift(ribbonGeometry(frames, { from: s * barrier, to: s * barrier, y0: 0.42, y1: 0.82, vTile: 4 }), elevation), look.rail, { cast: true });
    rail.receiveShadow = true;
  }
  const postGeo = new THREE.BoxGeometry(0.12, 0.85, 0.14).translate(0, 0.42, 0);
  const postCount = Math.ceil(frames.count / 2) * 2;
  const posts = new THREE.InstancedMesh(postGeo, look.post, postCount);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
  let n = 0;
  for (let i = 0; i < frames.count; i += 2) for (const s of [1, -1]) {
    const p = frames.offset(i, s * (barrier + 0.08)), t = frames.tangents[i]!;
    m4.compose(v.set(p.x, elevation(p.x, p.z), p.z), q.setFromAxisAngle(up, Math.atan2(t.x, t.z)), sc);
    posts.setMatrixAt(n++, m4);
  }
  posts.count = n;
  posts.castShadow = true;
  posts.receiveShadow = true;
  group.add(posts);

  // Start and finish line, and the gantry over it.
  mesh(lift(ribbonGeometry(frames, { from: -W, to: W, y0: 0.04, vTile: frames.distance[1] ?? 2, skip: (i) => i !== 0 }), elevation), look.checker);
  const gantry = new THREE.Group(), g0 = frames.at(1.5), gh = elevation(g0.x, g0.z);
  gantry.position.set(g0.x, gh, g0.z);
  gantry.rotation.y = Math.atan2(g0.tangent.x, g0.tangent.z);
  const span = W + curb + 1.6;
  for (const x of [-span, span]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.6, 7.2, 0.6).translate(0, 3.6, 0), look.steel);
    leg.position.x = x;
    leg.castShadow = true;
    gantry.add(leg);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(span * 2 + 0.6, 1.6, 0.8), look.dark);
  beam.position.y = 6.6;
  beam.castShadow = true;
  gantry.add(beam);
  const bannerMap = tracker.track(bannerTexture('APEX SPRINT'));
  const bannerMat = tracker.track(new THREE.MeshStandardMaterial({ map: bannerMap, roughness: 0.6, emissive: 0xffffff, emissiveMap: bannerMap, emissiveIntensity: 0.25 }));
  for (const dir of [-1, 1]) {
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(span * 1.6, span * 0.2), bannerMat);
    banner.position.set(0, 6.6, dir * 0.41);
    banner.rotation.y = dir < 0 ? Math.PI : 0;
    gantry.add(banner);
  }
  const lampOff = new THREE.Color(0x1a0707), lampRed = new THREE.Color(0xff2a1a), lampGreen = new THREE.Color(0x30ff6a);
  const lamps: THREE.MeshStandardMaterial[] = [];
  for (let k = 0; k < 3; k++) {
    const mat = tracker.track(new THREE.MeshStandardMaterial({ color: 0x111111, emissive: lampOff.clone(), emissiveIntensity: 1, roughness: 0.3 }));
    lamps.push(mat);
    for (const dir of [-1, 1]) {
      const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20), mat);
      lamp.position.set((k - 1) * 1.3, 4.85, dir * 0.42);
      lamp.rotation.y = dir < 0 ? Math.PI : 0;
      gantry.add(lamp);
    }
  }
  const lampPanel = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.9, 0.7), look.dark);
  lampPanel.position.y = 4.85;
  gantry.add(lampPanel);
  group.add(gantry);
  const setGantry = (state: GantryState) => {
    lamps.forEach((m, k) => {
      const on = state === 'go' ? lampGreen : typeof state === 'number' && k < 4 - state ? lampRed : lampOff;
      m.emissive.copy(on);
      m.emissiveIntensity = on === lampOff ? 1 : 3.2;
    });
  };

  // Corner boards on the outside guardrail of tight corners, facing oncoming cars.
  const boardGeo = new THREE.PlaneGeometry(2.4, 0.9);
  const boards = new THREE.InstancedMesh(boardGeo, look.chevron, Math.max(1, track.boards.length));
  track.boards.forEach((b, i) => {
    const p = frames.at(b.s, b.side * (barrier + 0.25));
    m4.compose(v.set(p.x, elevation(p.x, p.z) + 1.35, p.z), q.setFromAxisAngle(up, Math.atan2(-p.tangent.x, -p.tangent.z)), sc.set(b.side > 0 ? 1 : -1, 1, 1));
    boards.setMatrixAt(i, m4);
  });
  boards.count = track.boards.length;
  sc.set(1, 1, 1);
  group.add(boards);

  // Trees: instanced per 420 m cell and part, so off-screen cells are culled.
  const spots = treeSpots(track, { count: trees ?? (quality === 'low' ? 1500 : 2600) });
  const pine = pineGeometries(), broad = broadleafGeometries(deriveSeed(track.seed, 'leaf'));
  const cellSize = 420, cells = new Map<string, TreeSpot[]>();
  for (const s of spots) {
    const key = `${Math.floor((s.x - center.x) / cellSize)},${Math.floor((s.z - center.z) / cellSize)}`;
    let list = cells.get(key);
    if (!list) cells.set(key, (list = []));
    list.push(s);
  }
  const treeMeshes: { mesh: THREE.InstancedMesh; cx: number; cz: number }[] = [];
  const color = new THREE.Color();
  for (const list of cells.values()) {
    for (const kind of ['pine', 'broadleaf'] as const) {
      const items = list.filter((t) => t.kind === kind);
      if (items.length === 0) continue;
      const geo = kind === 'pine' ? pine : broad;
      const crown = new THREE.InstancedMesh(geo.crown, look.crown, items.length), trunk = new THREE.InstancedMesh(geo.trunk, look.trunk, items.length);
      let cx = 0, cz = 0;
      items.forEach((t, i) => {
        m4.compose(v.set(t.x, height(t.x, t.z) - 0.3, t.z), q.setFromAxisAngle(up, t.yaw), sc.setScalar(t.scale * (kind === 'pine' ? 1.35 : 1.15)));
        crown.setMatrixAt(i, m4);
        trunk.setMatrixAt(i, m4);
        crown.setColorAt(i, kind === 'pine' ? color.copy(hsv(122 + t.tint * 16, 0.42, 0.29 + t.tint * 0.05)) : color.copy(hsv(76 + t.tint * 26, 0.46, 0.38 + t.tint * 0.06)));
        cx += t.x / items.length;
        cz += t.z / items.length;
      });
      for (const m of [crown, trunk]) {
        m.castShadow = true;
        m.receiveShadow = true;
        m.computeBoundingSphere();
        group.add(m);
        treeMeshes.push({ mesh: m, cx, cz });
      }
    }
  }
  sc.set(1, 1, 1);

  // Landmarks: one tall, unique shape every 380-520 m.
  const spinners: THREE.Object3D[] = [], beacons: THREE.MeshStandardMaterial[] = [];
  const beaconMat = tracker.track(new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff2010, emissiveIntensity: 3, roughness: 0.4 }));
  beacons.push(beaconMat);
  const redPaint = tracker.track(new THREE.MeshStandardMaterial({ color: hsv(4, 0.75, 0.7), roughness: 0.55 }));
  for (const l of track.landmarks) group.add(landmark(l, height(l.x, l.z) - 0.6));
  function landmark(l: Landmark, y: number): THREE.Group {
    const root = new THREE.Group();
    root.position.set(l.x, y, l.z);
    root.rotation.y = l.yaw;
    const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, yy = 0, z = 0, parent: THREE.Object3D = root) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, yy, z);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    if (l.kind === 'turbine') {
      add(new THREE.CylinderGeometry(0.9, 1.8, 64, 14), look.white, 0, 32);
      add(new THREE.BoxGeometry(2.4, 2.4, 6.5), look.white, 0, 64.5, -0.8);
      const rotor = new THREE.Group();
      rotor.position.set(0, 64.5, 2.7);
      root.add(rotor);
      add(new THREE.SphereGeometry(1.25, 14, 10), look.white, 0, 0, 0, rotor);
      for (let k = 0; k < 3; k++) {
        const blade = add(new THREE.BoxGeometry(1.5, 30, 0.35).translate(0, 15.5, 0), look.white, 0, 0, 0.2, rotor);
        blade.rotation.z = (k * Math.PI * 2) / 3;
      }
      rotor.userData.speed = 0.9;
      spinners.push(rotor);
    } else if (l.kind === 'tower') {
      for (const [x, z] of [[-3.4, -3.4], [3.4, -3.4], [-3.4, 3.4], [3.4, 3.4]] as const) add(new THREE.CylinderGeometry(0.32, 0.42, 24, 8), look.steel, x, 12, z);
      add(new THREE.CylinderGeometry(6.4, 6.4, 8.5, 24), look.white, 0, 28);
      add(new THREE.CylinderGeometry(6.48, 6.48, 1.8, 24), redPaint, 0, 28);
      add(new THREE.ConeGeometry(6.8, 3.2, 24), redPaint, 0, 33.8);
      add(new THREE.SphereGeometry(0.4, 10, 8), beaconMat, 0, 35.6);
    } else {
      for (let k = 0; k < 8; k++) add(new THREE.CylinderGeometry(0.55 - k * 0.04, 0.59 - k * 0.04, 11, 8), k % 2 ? look.white : redPaint, 0, 5.5 + k * 11);
      add(new THREE.BoxGeometry(5, 3, 4), look.white, 4, 1.5, 3);
      add(new THREE.SphereGeometry(0.6, 10, 8), beaconMat, 0, 89);
      add(new THREE.SphereGeometry(0.45, 10, 8), beaconMat, 0, 45);
    }
    return root;
  }

  const setDetail = (level: 'high' | 'low', viewer?: { x: number; z: number }) => {
    for (const t of treeMeshes) {
      t.mesh.castShadow = level === 'high';
      t.mesh.visible = level === 'high' || !viewer || Math.hypot(t.cx - viewer.x, t.cz - viewer.z) < treeRange;
    }
  };
  if (quality === 'low') for (const t of treeMeshes) if (t.mesh.geometry === pine.trunk || t.mesh.geometry === broad.trunk) t.mesh.castShadow = false;

  setGantry('off');
  return {
    group,
    update(time) {
      for (const s of spinners) s.rotation.z = time * (s.userData.speed as number);
      for (const b of beacons) b.emissiveIntensity = Math.sin(time * Math.PI * 1.2) > 0.2 ? 3.5 : 0.15;
    },
    setGantry,
    setDetail,
    ground: height,
    counts: { trees: spots.length, treeCells: cells.size, posts: n, boards: track.boards.length },
    dispose() {
      group.removeFromParent();
      tracker.dispose();
    },
  };
}
