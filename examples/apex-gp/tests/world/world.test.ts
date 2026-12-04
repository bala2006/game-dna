import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createPathIndex } from '../../src/kit/world/world/implementation.js';
import { createTrack } from '../../src/track/track.js';
import { buildWorld, countDrawCalls, type WorldStats } from '../../src/world/world.js';

const track = createTrack();
const path = createPathIndex(track.samples.map((s) => ({ x: s.x, z: s.z })), { closed: true });
const dist = (x: number, z: number): number => path.nearest(x, z).distance;
const bo = track.barrierOffset;
/** Meshes allowed on or over the track: road, kerbs, lines, gravel, terrain, start gantry, footbridge. */
const EXEMPT = new Set(['surface', 'gantry', 'bridge']);

function meshes(root: THREE.Object3D): THREE.Mesh[] {
  const out: THREE.Mesh[] = [];
  root.traverse((o) => { if ((o as THREE.Mesh).isMesh) out.push(o as THREE.Mesh); });
  return out;
}

function hashWorld(root: THREE.Object3D): number {
  let h = 0;
  const mix = (v: number) => { h = (Math.imul(h, 31) + Math.round(v * 100)) | 0; };
  for (const m of meshes(root)) {
    const p = m.geometry.getAttribute('position');
    mix(p.count);
    for (let i = 0; i < p.count; i += 7) { mix(p.getX(i)); mix(p.getY(i)); mix(p.getZ(i)); }
    if ((m as THREE.InstancedMesh).isInstancedMesh) {
      const a = (m as THREE.InstancedMesh).instanceMatrix.array;
      for (let i = 12; i < a.length; i += 16) { mix(a[i]); mix(a[i + 2]); }
    }
  }
  return h;
}

describe('world', () => {
  const world = buildWorld(track);
  world.group.updateMatrixWorld(true);
  const stats = world.group.userData.stats as WorldStats;

  it('builds within the 200 draw-call budget', () => {
    const calls = countDrawCalls(world.group);
    console.log('world stats', JSON.stringify(stats));
    expect(calls).toBe(stats.drawCalls);
    expect(calls).toBeLessThanOrEqual(200);
    expect(stats.crowd).toBeGreaterThan(5000);
    expect(stats.trees).toBeGreaterThan(2000);
    expect(stats.tyres).toBeGreaterThan(100);
    expect(stats.flags).toBeGreaterThan(20);
    for (const m of meshes(world.group)) {
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      for (const mat of mats) expect(mat).toBeInstanceOf(THREE.MeshStandardMaterial);
    }
  });

  it('keeps every scenery bounding-box center beyond barrierOffset of the centerline', () => {
    const box = new THREE.Box3(), c = new THREE.Vector3(), im = new THREE.Matrix4();
    let checked = 0;
    for (const m of meshes(world.group)) {
      if (EXEMPT.has(m.userData.worldPart as string)) continue;
      m.geometry.computeBoundingBox();
      const gb = m.geometry.boundingBox as THREE.Box3;
      if ((m as THREE.InstancedMesh).isInstancedMesh) {
        const inst = m as THREE.InstancedMesh, min = (inst.userData.minClearance as number | undefined) ?? bo;
        for (let i = 0; i < inst.count; i++) {
          inst.getMatrixAt(i, im);
          box.copy(gb).applyMatrix4(im).getCenter(c);
          expect(dist(c.x, c.z), `${m.name} #${i} bbox center`).toBeGreaterThanOrEqual(bo);
          const t = new THREE.Vector3().setFromMatrixPosition(im);
          expect(dist(t.x, t.z), `${m.name} #${i} origin`).toBeGreaterThanOrEqual(min - 0.05);
          checked++;
        }
      } else {
        // merged batches: every placed piece (an object, or one segment of a strip) keeps its own box center
        const pieces = m.userData.pieces as Float32Array | undefined;
        if (pieces && pieces.length > 0) {
          for (let i = 0; i < pieces.length; i += 2) {
            expect(dist(pieces[i], pieces[i + 1]), `${m.name} piece ${i / 2} bbox center`).toBeGreaterThanOrEqual(bo);
            checked++;
          }
        } else {
          box.copy(gb).applyMatrix4(m.matrixWorld).getCenter(c);
          expect(dist(c.x, c.z), `${m.name} bbox center`).toBeGreaterThanOrEqual(bo);
          checked++;
        }
      }
    }
    expect(checked).toBeGreaterThan(1000);
  });

  it('keeps every vertex of merged scenery at or behind the barrier line', () => {
    for (const m of meshes(world.group)) {
      if (EXEMPT.has(m.userData.worldPart as string) || (m as THREE.InstancedMesh).isInstancedMesh) continue;
      const p = m.geometry.getAttribute('position');
      let worst = Infinity;
      for (let i = 0; i < p.count; i++) worst = Math.min(worst, dist(p.getX(i), p.getZ(i)));
      expect(worst, `${m.name} closest vertex`).toBeGreaterThanOrEqual(bo - 0.05);
    }
  });

  it('keeps trees outside barrierOffset + 6 m and the bridge deck at least 6 m above the track', () => {
    const trees = meshes(world.group).filter((m) => m.name.startsWith('trees-')) as THREE.InstancedMesh[];
    expect(trees.length).toBeGreaterThan(2);
    const im = new THREE.Matrix4(), t = new THREE.Vector3();
    for (const tm of trees) for (let i = 0; i < tm.count; i++) {
      tm.getMatrixAt(i, im);
      t.setFromMatrixPosition(im);
      expect(dist(t.x, t.z)).toBeGreaterThanOrEqual(bo + 6);
    }
    const bridge = meshes(world.group).filter((m) => m.userData.worldPart === 'bridge');
    expect(bridge.length).toBeGreaterThan(0);
    let overTrack = 0;
    for (const m of bridge) {
      const p = m.geometry.getAttribute('position');
      for (let i = 0; i < p.count; i++) if (dist(p.getX(i), p.getZ(i)) < bo) { overTrack++; expect(p.getY(i)).toBeGreaterThanOrEqual(6); }
    }
    expect(overTrack).toBeGreaterThan(0);
  });

  it('drives the five start-light columns', () => {
    const lights = meshes(world.group).filter((m) => m.name.startsWith('start-light-'));
    expect(lights.length).toBe(5);
    const lit = () => lights.filter((m) => (m.material as THREE.MeshStandardMaterial).emissiveIntensity > 0).length;
    expect(lit()).toBe(0);
    world.setStartLights(3, false);
    expect(lit()).toBe(3);
    world.setStartLights(5, false);
    expect(lit()).toBe(5);
    world.setStartLights(5, true);
    expect(lit()).toBe(0);
  });

  it('builds the same world from the same seed and a different one from another seed', () => {
    const a = buildWorld(track, { seed: 7 }), b = buildWorld(track, { seed: 7 }), c = buildWorld(track, { seed: 8 });
    expect(hashWorld(a.group)).toBe(hashWorld(b.group));
    expect(hashWorld(a.group)).not.toBe(hashWorld(c.group));
    for (const w of [a, b, c]) w.dispose();
  });

  it('updates and disposes cleanly', () => {
    expect(() => world.update(1 / 60, new THREE.Vector3(0, 2, -20))).not.toThrow();
    expect(() => world.dispose()).not.toThrow();
  });
});
