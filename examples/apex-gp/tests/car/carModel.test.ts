import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { createCarModel, STEER_ANGLE_MAX, type CarModel } from '../../src/car/carModel';
import { getCarGeometries } from '../../src/car/geometry';
import { CAR_DIMS, COCKPIT_EYE, LIVERIES, createCarState, type CarState } from '../../src/contracts';

const near = (a: number, b: number) => Math.abs(a - b) / b;
const find = (m: CarModel, name: string) => {
  const o = m.group.getObjectByName(name);
  if (!o) throw new Error(`missing ${name}`);
  return o;
};
const meshes = (root: THREE.Object3D) => {
  const out: THREE.Mesh[] = [];
  root.traverse((o) => { if ((o as THREE.Mesh).isMesh) out.push(o as THREE.Mesh); });
  return out;
};
const visibleInTree = (o: THREE.Object3D) => {
  for (let p: THREE.Object3D | null = o; p; p = p.parent) if (!p.visible) return false;
  return true;
};
const state = (patch: Partial<CarState> = {}): CarState => ({ ...createCarState(0, LIVERIES[0]!, true, 0, 0, 0), ...patch });
const run = (m: CarModel, car: CarState, frames = 60) => { for (let i = 0; i < frames; i++) m.update(car, 1 / 60); };
const worldY = (m: CarModel, local: THREE.Vector3) => {
  m.group.updateMatrixWorld(true);
  return find(m, 'body').localToWorld(local.clone()).y;
};

describe('car model', () => {
  for (const livery of LIVERIES) {
    it(`${livery.name}: size within 3% of CAR_DIMS and <= 30 draw calls`, () => {
      const m = createCarModel(livery);
      const size = new THREE.Box3().setFromObject(m.group).getSize(new THREE.Vector3());
      expect(near(size.z, CAR_DIMS.length)).toBeLessThan(0.03);
      expect(near(size.x, CAR_DIMS.width)).toBeLessThan(0.03);
      expect(near(size.y, CAR_DIMS.height)).toBeLessThan(0.03);
      expect(meshes(m.group).length).toBeLessThanOrEqual(30);
      m.dispose();
    });
  }

  it('shares geometry across cars', () => {
    const a = createCarModel(LIVERIES[0]!), b = createCarModel(LIVERIES[1]!);
    expect((find(a, 'paintPrimary') as THREE.Mesh).geometry).toBe((find(b, 'paintPrimary') as THREE.Mesh).geometry);
    expect((find(a, 'paintPrimary') as THREE.Mesh).material).not.toBe((find(b, 'paintPrimary') as THREE.Mesh).material);
    a.dispose(); b.dispose();
  });

  it('wheels sit on the ground at the axles and track', () => {
    const m = createCarModel(LIVERIES[0]!);
    expect(find(m, 'wheelFL').position.toArray()).toEqual([CAR_DIMS.trackFront / 2, CAR_DIMS.wheelRadiusFront, CAR_DIMS.wheelbase / 2]);
    expect(find(m, 'wheelRR').position.toArray()).toEqual([-CAR_DIMS.trackRear / 2, CAR_DIMS.wheelRadiusRear, -CAR_DIMS.wheelbase / 2]);
    const box = new THREE.Box3().setFromObject(m.group);
    expect(box.min.y).toBeCloseTo(0, 2);
    m.dispose();
  });

  it('update moves, yaws, steers and spins', () => {
    const m = createCarModel(LIVERIES[2]!);
    m.update(state({ x: 12, z: -7, heading: 1.1, steer: 0.5, wheelSpin: 2.3, speed: 1 }), 1 / 60);
    expect(m.group.position.toArray()).toEqual([12, 0, -7]);
    expect(m.group.rotation.y).toBeCloseTo(1.1);
    expect(find(m, 'steerFL').rotation.y).toBeCloseTo(0.5 * STEER_ANGLE_MAX);
    expect(find(m, 'steerFR').rotation.y).toBeCloseTo(0.5 * STEER_ANGLE_MAX);
    expect(find(m, 'steerRL').rotation.y).toBe(0);
    for (const id of ['FL', 'FR', 'RL', 'RR']) expect(find(m, `spin${id}`).rotation.x).toBeCloseTo(2.3);
    expect(find(m, 'steeringWheel').rotation.z).toBeCloseTo(-0.5 * STEER_ANGLE_MAX * 3);
    // Forward rolling: rotating about +X by a positive angle moves the tire top toward +Z.
    const top = new THREE.Vector3(0, 1, 0).applyEuler(new THREE.Euler(0.1, 0, 0));
    expect(top.z).toBeGreaterThan(0);
    m.dispose();
  });

  it('body rolls outward and pitches nose-down under braking; wheels stay level', () => {
    const m = createCarModel(LIVERIES[0]!);
    const left = new THREE.Vector3(0.7, 0.5, 0), right = new THREE.Vector3(-0.7, 0.5, 0), nose = new THREE.Vector3(0, 0.3, 2.6);
    run(m, state());
    const noseRest = worldY(m, nose);
    run(m, state({ latAccel: 30 }));
    expect(worldY(m, left)).toBeGreaterThan(worldY(m, right) + 0.01);
    const rollDeg = THREE.MathUtils.radToDeg(find(m, 'bodyPivot').rotation.z);
    expect(rollDeg).toBeCloseTo((30 / 9.81) * 0.6, 1);
    expect(find(m, 'wheelFL').rotation.z).toBe(0);
    run(m, state({ accel: -40, brake: 1 }));
    expect(worldY(m, nose)).toBeLessThan(noseRest - 0.01);
    expect(((find(m, 'rearLight') as THREE.Mesh).material as THREE.MeshStandardMaterial).emissiveIntensity).toBeGreaterThan(2);
    run(m, state({ brake: 0 }), 1);
    expect(((find(m, 'rearLight') as THREE.Mesh).material as THREE.MeshStandardMaterial).emissiveIntensity).toBeLessThan(1);
    m.dispose();
  });

  it('bounces on kerbs and settles on road', () => {
    const m = createCarModel(LIVERIES[0]!);
    const ys: number[] = [];
    for (let i = 0; i < 60; i++) { m.update(state({ surface: 'kerb', speed: 30 }), 1 / 60); ys.push(find(m, 'bodyPivot').position.y); }
    expect(Math.max(...ys) - Math.min(...ys)).toBeGreaterThan(0.004);
    run(m, state({ surface: 'road', speed: 30 }), 120);
    expect(find(m, 'bodyPivot').position.y).toBeCloseTo(0.3, 3);
    m.dispose();
  });

  it('swaps tire logos for blurred tires at speed', () => {
    const m = createCarModel(LIVERIES[0]!);
    const tire = find(m, 'tireFL') as THREE.Mesh;
    const g = getCarGeometries();
    m.update(state({ speed: 5 }), 1 / 60);
    expect(tire.geometry).toBe(g.tireFront.marked);
    m.update(state({ speed: 60 }), 1 / 60);
    expect(tire.geometry).toBe(g.tireFront.plain);
    m.dispose();
  });

  it('cockpit view: nothing visible within 0.25 m of the eye; key parts are in view', () => {
    const m = createCarModel(LIVERIES[0]!);
    const eye = new THREE.Vector3(COCKPIT_EYE.x, COCKPIT_EYE.y, COCKPIT_EYE.z);
    const minDist = () => {
      m.group.updateMatrixWorld(true);
      let min = Infinity;
      const v = new THREE.Vector3();
      for (const mesh of meshes(m.group)) {
        if (!visibleInTree(mesh)) continue;
        const p = mesh.geometry.getAttribute('position');
        for (let i = 0; i < p.count; i++) min = Math.min(min, v.fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld).distanceTo(eye));
      }
      return min;
    };
    expect(minDist()).toBeLessThan(0.25); // helmet is close to the eye
    m.setCockpitView(true);
    expect(minDist()).toBeGreaterThanOrEqual(0.25);
    expect(find(m, 'helmet').visible).toBe(false);

    const cam = new THREE.PerspectiveCamera(70, 16 / 9, 0.05, 500);
    cam.position.copy(eye);
    cam.lookAt(eye.x, eye.y, eye.z + 10);
    cam.updateMatrixWorld(true);
    const inView = (p: THREE.Vector3) => { const n = p.clone().project(cam); return Math.abs(n.x) < 1 && Math.abs(n.y) < 1 && n.z < 1; };
    const display = find(m, 'steeringDisplay').getWorldPosition(new THREE.Vector3());
    expect(inView(display)).toBe(true);
    expect(inView(new THREE.Vector3(0, 0.8, 0.27))).toBe(true); // halo pillar
    expect(inView(new THREE.Vector3(0.8, CAR_DIMS.wheelRadiusFront * 2, CAR_DIMS.wheelbase / 2))).toBe(true);
    expect(inView(new THREE.Vector3(-0.8, CAR_DIMS.wheelRadiusFront * 2, CAR_DIMS.wheelbase / 2))).toBe(true);
    expect(inView(new THREE.Vector3(0, 0.3, 2.5))).toBe(true); // nose ahead
    m.setCockpitView(false);
    expect(find(m, 'helmet').visible).toBe(true);
    m.dispose();
  });
});
