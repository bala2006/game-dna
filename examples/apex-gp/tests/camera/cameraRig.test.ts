import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { COCKPIT_EYE, LIVERIES, createCarState, type CameraMode, type CarState } from '../../src/contracts';
import { CAMERA_VIEWS, MIN_CAMERA_Y, createCameraRig, follow } from '../../src/camera/cameraRig';

const makeCar = (x = 0, z = 0, heading = 0): CarState => createCarState(0, LIVERIES[0]!, true, x, z, heading);
const makeCamera = () => new THREE.PerspectiveCamera(60, 16 / 9, 0.05, 3000);
const forward = (h: number) => new THREE.Vector3(Math.sin(h), 0, Math.cos(h));
const left = (h: number) => new THREE.Vector3(Math.cos(h), 0, -Math.sin(h));
const pitchOf = (cam: THREE.PerspectiveCamera) => Math.asin(cam.getWorldDirection(new THREE.Vector3()).y);

function run(rig: ReturnType<typeof createCameraRig>, car: CarState, seconds: number, fps: number, lookBack = false) {
  const dt = 1 / fps;
  for (let i = 0; i < Math.round(seconds * fps); i++) rig.update(car, dt, lookBack);
}

/** Car on a constant-radius arc at constant speed, exact at any time t. */
function arcCar(car: CarState, t: number, h0: number, speed: number, yawRate: number) {
  const h = h0 + yawRate * t;
  car.heading = Math.atan2(Math.sin(h), Math.cos(h));
  car.x = (speed / yawRate) * (Math.cos(h0) - Math.cos(h));
  car.z = (speed / yawRate) * (Math.sin(h) - Math.sin(h0));
  car.speed = speed;
  car.vx = Math.sin(h) * speed;
  car.vz = Math.cos(h) * speed;
  car.latAccel = speed * yawRate;
  car.yawRate = yawRate;
}

describe('follow smoothing', () => {
  it('is exact for a linearly moving target regardless of step size', () => {
    const sim = (fps: number) => {
      let x = 0, prev = 0;
      for (let i = 1; i <= fps; i++) { const t = (i / fps) * 3; x = follow(x, prev, t, 1 / fps, 0.2); prev = t; }
      return x;
    };
    expect(Math.abs(sim(30) - sim(240))).toBeLessThan(1e-9);
  });
});

describe('camera rig', () => {
  it.each([0, Math.PI / 2, -2])('chase and thirdPerson sit behind the car at heading %f', (h) => {
    for (const mode of ['chase', 'thirdPerson'] as CameraMode[]) {
      const cam = makeCamera(), rig = createCameraRig(cam), car = makeCar(30, -12, h);
      rig.setMode(mode);
      rig.snap(car);
      run(rig, car, 0.5, 60);
      const rel = cam.position.clone().sub(new THREE.Vector3(car.x, 0, car.z));
      expect(rel.dot(forward(h))).toBeLessThan(0);
      const back = -rel.dot(forward(h));
      expect(back).toBeCloseTo(CAMERA_VIEWS[mode as 'chase' | 'thirdPerson'].distance, 1);
      expect(cam.position.y).toBeCloseTo(CAMERA_VIEWS[mode as 'chase' | 'thirdPerson'].height, 1);
    }
  });

  it.each([0, Math.PI / 2, -2, 3.1])('cockpit is at car-local COCKPIT_EYE within 1 cm (heading %f)', (h) => {
    const cam = makeCamera(), rig = createCameraRig(cam), car = makeCar(-40, 75, h);
    rig.setMode('cockpit');
    car.speed = 85; car.surface = 'kerb'; car.latAccel = 30;
    rig.snap(car);
    for (let i = 0; i < 90; i++) {
      rig.update(car, 1 / 60, i > 45);
      const want = new THREE.Vector3(car.x, COCKPIT_EYE.y, car.z)
        .addScaledVector(left(h), COCKPIT_EYE.x)
        .addScaledVector(forward(h), COCKPIT_EYE.z);
      expect(cam.position.distanceTo(want)).toBeLessThan(0.01);
    }
  });

  it('cockpit looks forward, slightly down, and backward with lookBack', () => {
    const cam = makeCamera(), rig = createCameraRig(cam), car = makeCar(0, 0, 0.7);
    rig.setMode('cockpit');
    rig.snap(car);
    rig.update(car, 1 / 60, false);
    const dir = cam.getWorldDirection(new THREE.Vector3());
    expect(dir.dot(forward(0.7))).toBeGreaterThan(0.99);
    expect(dir.y).toBeLessThan(0);
    rig.update(car, 1 / 60, true);
    expect(cam.getWorldDirection(new THREE.Vector3()).dot(forward(0.7))).toBeLessThan(-0.99);
  });

  it('chase lookBack moves the camera in front of the car looking back', () => {
    const cam = makeCamera(), rig = createCameraRig(cam), car = makeCar(5, 5, -2);
    rig.snap(car);
    rig.update(car, 1 / 60, true);
    const rel = cam.position.clone().sub(new THREE.Vector3(car.x, 0, car.z));
    expect(rel.dot(forward(-2))).toBeGreaterThan(0);
    expect(cam.getWorldDirection(new THREE.Vector3()).dot(forward(-2))).toBeLessThan(0);
  });

  it.each(['chase', 'thirdPerson'] as CameraMode[])('%s converges within 5 cm at 30 vs 120 fps after 2 s', (mode) => {
    const result = (fps: number) => {
      const cam = makeCamera(), rig = createCameraRig(cam), car = makeCar();
      rig.setMode(mode);
      arcCar(car, 0, 0.3, 0, 0.6);
      car.x = car.z = 0; car.speed = 0; car.latAccel = 0;
      rig.snap(car); // at rest, then the car launches into a turn: a step input for every filter
      const dt = 1 / fps;
      for (let i = 1; i <= 2 * fps; i++) {
        arcCar(car, i * dt, 0.3, 55, 0.6);
        car.accel = 8;
        rig.update(car, dt, false);
      }
      return { pos: cam.position.clone(), fov: cam.fov };
    };
    const a = result(30), b = result(120);
    expect(a.pos.distanceTo(b.pos)).toBeLessThan(0.05);
    expect(Math.abs(a.fov - b.fov)).toBeLessThan(0.1);
  });

  it.each(['chase', 'thirdPerson', 'cockpit'] as CameraMode[])('%s FOV widens with speed', (mode) => {
    const fovAt = (speed: number) => {
      const cam = makeCamera(), rig = createCameraRig(cam), car = makeCar();
      rig.setMode(mode);
      car.speed = speed;
      rig.snap(car);
      run(rig, car, 2, 60);
      return cam.fov;
    };
    const [lo, hi] = CAMERA_VIEWS[mode].fov;
    expect(fovAt(0)).toBeCloseTo(lo, 3);
    expect(fovAt(90)).toBeCloseTo(hi, 3);
    expect(fovAt(45)).toBeGreaterThan(fovAt(0));
  });

  it('keeps chase pitch inside [-0.35, 0.1] rad and the camera above 0.4 m under heavy shake', () => {
    for (const mode of ['chase', 'thirdPerson'] as CameraMode[]) {
      const cam = makeCamera(), rig = createCameraRig(cam), car = makeCar();
      rig.setMode(mode);
      rig.snap(car);
      for (let i = 0; i < 120; i++) {
        if (i % 20 === 0) rig.addTrauma(1);
        car.accel = i < 60 ? -45 : 12;
        car.latAccel = 40 * Math.sin(i / 10);
        car.speed = 70;
        rig.update(car, 1 / 60, false);
        expect(cam.position.y).toBeGreaterThanOrEqual(MIN_CAMERA_Y - 1e-9);
        expect(pitchOf(cam)).toBeGreaterThan(-0.35);
        expect(pitchOf(cam)).toBeLessThan(0.1);
      }
    }
  });

  it('cuts in front of a wall at once and recovers within 60 frames when clear', () => {
    const wallZ = -3; // a barrier plane 3 m behind a car at the origin facing +Z
    let wall = true;
    const occlude = (from: THREE.Vector3, dir: THREE.Vector3, far: number) => {
      if (!wall || dir.z >= 0) return null;
      const t = (wallZ - from.z) / dir.z;
      return t >= 0 && t <= far ? t : null;
    };
    const cam = makeCamera(), rig = createCameraRig(cam, { occlude }), car = makeCar();
    rig.snap(car);
    for (let i = 0; i < 30; i++) {
      rig.update(car, 1 / 60, false);
      expect(cam.position.z).toBeGreaterThan(wallZ);
    }
    wall = false;
    let frames = 0;
    while (cam.position.z > -CAMERA_VIEWS.chase.distance * 0.97 && frames < 600) { rig.update(car, 1 / 60, false); frames++; }
    expect(frames).toBeLessThanOrEqual(60);
  });

  it('next() cycles chase -> cockpit -> thirdPerson -> chase', () => {
    const rig = createCameraRig(makeCamera());
    expect(rig.mode).toBe('chase');
    expect([rig.next(), rig.next(), rig.next()]).toEqual(['cockpit', 'thirdPerson', 'chase']);
  });
});
