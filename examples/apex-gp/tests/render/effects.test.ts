import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createCarState, LIVERIES, type CarState } from '../../src/contracts';
import { createEffects, EFFECT_NAMES, MAX_PUFFS, MAX_SKID_SEGMENTS, MAX_SPARKS } from '../../src/render/effects';

type FxMesh = THREE.Mesh<THREE.InstancedBufferGeometry | THREE.BufferGeometry, THREE.ShaderMaterial>;

function fakeCars(count: number): CarState[] {
  return Array.from({ length: count }, (_, i) => createCarState(i, LIVERIES[i % LIVERIES.length]!, i === 0, 0, 0, 0));
}

/** Cars lapping a 150 m circle at 60 m/s, sliding, with the surface and impacts changing over the run. */
function drive(cars: CarState[], frame: number, dt: number): void {
  const surfaces = ['road', 'grass', 'kerb'] as const;
  for (const c of cars) {
    const a = (frame * dt * 60) / 150 + c.id * 0.4;
    c.x = 300 + Math.cos(a) * 150;
    c.z = Math.sin(a) * 150;
    c.heading = Math.atan2(-Math.sin(a), Math.cos(a));
    c.speed = 60;
    c.vx = Math.sin(c.heading) * 60;
    c.vz = Math.cos(c.heading) * 60;
    c.slip = 10;
    c.brake = frame % 2;
    c.surface = surfaces[Math.floor(frame / 200) % 3]!;
    c.offTrack = c.surface === 'grass';
    c.impact = frame % 10 === 0 ? 8 + (frame % 7) : 0;
  }
}

function camera(): THREE.PerspectiveCamera {
  const cam = new THREE.PerspectiveCamera(65, 16 / 9, 0.05, 4000);
  cam.position.set(300, 20, 0);
  cam.updateMatrixWorld();
  return cam;
}

const find = (scene: THREE.Scene, name: string): FxMesh => scene.getObjectByName(name) as FxMesh;
const instances = (m: FxMesh): number => (m.geometry as THREE.InstancedBufferGeometry).instanceCount;

describe('createEffects', () => {
  it('keeps scene children and particle counts capped over 600 updates', () => {
    const scene = new THREE.Scene();
    const fx = createEffects(scene);
    const initial = scene.children.length;
    expect(initial).toBeLessThanOrEqual(5); // effects add at most five draw calls
    const puffs = find(scene, EFFECT_NAMES.puffs), sparks = find(scene, EFFECT_NAMES.sparks), skids = find(scene, EFFECT_NAMES.skids);
    const skidArray = skids.geometry.getAttribute('position').array;
    const cars = fakeCars(8), cam = camera(), dt = 1 / 60;
    let maxPuffs = 0, maxSparks = 0;
    for (let f = 0; f < 600; f++) {
      drive(cars, f, dt);
      fx.update(cars, dt, cam);
      expect(scene.children.length).toBe(initial);
      const p = instances(puffs), s = instances(sparks);
      expect(p).toBeLessThanOrEqual(MAX_PUFFS);
      expect(s).toBeLessThanOrEqual(MAX_SPARKS);
      maxPuffs = Math.max(maxPuffs, p);
      maxSparks = Math.max(maxSparks, s);
    }
    expect(maxPuffs).toBeGreaterThan(0);
    expect(maxSparks).toBeGreaterThan(0);
    // The skid ring wrapped and kept its one fixed buffer.
    expect(skids.material.uniforms.uHead!.value).toBeGreaterThan(MAX_SKID_SEGMENTS);
    expect(skids.geometry.getAttribute('position').array).toBe(skidArray);
    expect(skidArray.length).toBe(MAX_SKID_SEGMENTS * 12);
    fx.dispose();
    expect(scene.children.length).toBe(0);
  });

  it('saturates at the cap under stress without exceeding it', () => {
    const scene = new THREE.Scene();
    const fx = createEffects(scene);
    const cars = fakeCars(32), cam = camera(), dt = 1 / 30;
    const puffs = find(scene, EFFECT_NAMES.puffs);
    let max = 0;
    for (let f = 0; f < 200; f++) {
      drive(cars, f, dt);
      fx.update(cars, dt, cam);
      max = Math.max(max, instances(puffs));
    }
    expect(max).toBe(MAX_PUFFS);
    fx.dispose();
  });

  it('rebuilds the same particles from the same seed', () => {
    const run = (): Float32Array => {
      const scene = new THREE.Scene();
      const fx = createEffects(scene, 42);
      const cars = fakeCars(4), cam = camera();
      for (let f = 0; f < 120; f++) { drive(cars, f, 1 / 60); fx.update(cars, 1 / 60, cam); }
      const out = Float32Array.from(find(scene, EFFECT_NAMES.puffs).geometry.getAttribute('iPos').array as Float32Array);
      fx.dispose();
      return out;
    };
    expect(run()).toEqual(run());
  });

  it('emits nothing for idle cars or a zero time step', () => {
    const scene = new THREE.Scene();
    const fx = createEffects(scene);
    const cars = fakeCars(8), cam = camera();
    for (let f = 0; f < 60; f++) fx.update(cars, 1 / 60, cam);
    drive(cars, 5, 1 / 60);
    fx.update(cars, 0, cam);
    expect(instances(find(scene, EFFECT_NAMES.puffs))).toBe(0);
    expect(instances(find(scene, EFFECT_NAMES.sparks))).toBe(0);
    fx.dispose();
  });
});
