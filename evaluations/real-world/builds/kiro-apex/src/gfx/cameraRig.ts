/** Chase, far chase and driver's-seat cameras with frame-rate independent smoothing. */
import * as THREE from 'three';
import { dampFactor, lerpAngle } from '../core/math';

export type CameraMode = 'chase' | 'driver' | 'far';
export const CAMERA_MODES: readonly CameraMode[] = ['chase', 'driver', 'far'];
export const CAMERA_LABELS: Record<CameraMode, string> = {
  chase: 'CHASE CAM',
  driver: "DRIVER'S SEAT",
  far: 'FAR CHASE',
};

interface ChaseSetup {
  distance: number;
  height: number;
  lookAhead: number;
  lookHeight: number;
  fov: number;
}

const SETUPS: Record<'chase' | 'far', ChaseSetup> = {
  chase: { distance: 6.6, height: 2.3, lookAhead: 4, lookHeight: 1.1, fov: 60 },
  far: { distance: 11.5, height: 4.2, lookAhead: 6, lookHeight: 1.2, fov: 55 },
};

/**
 * Vertical FOV that keeps enough horizontal view on narrow (portrait phone) screens:
 * below an aspect of 1.3 the horizontal angle is held constant instead of the vertical one.
 */
export function fovForAspect(baseVertical: number, aspect: number): number {
  const ref = 1.3;
  if (aspect >= ref) return baseVertical;
  const half = THREE.MathUtils.degToRad(baseVertical) / 2;
  const horizontal = Math.atan(Math.tan(half) * ref);
  const v = 2 * Math.atan(Math.tan(horizontal) / Math.max(0.3, aspect));
  return Math.min(100, THREE.MathUtils.radToDeg(v));
}

export class CameraRig {
  readonly camera = new THREE.PerspectiveCamera(60, 1, 0.25, 2600);
  mode: CameraMode = 'chase';
  private yaw = 0;
  private height = 0;
  private fovBoost = 0;
  private aspect = 1;
  private snapNext = true;
  private shake = 0;
  private readonly look = new THREE.Vector3();

  setMode(mode: CameraMode): void {
    this.mode = mode;
    this.snapNext = true;
  }

  cycle(): CameraMode {
    const i = CAMERA_MODES.indexOf(this.mode);
    this.setMode(CAMERA_MODES[(i + 1) % CAMERA_MODES.length]);
    return this.mode;
  }

  snap(): void {
    this.snapNext = true;
  }

  bump(strength: number): void {
    this.shake = Math.max(this.shake, strength);
  }

  resize(width: number, height: number): void {
    this.aspect = width / Math.max(1, height);
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
  }

  update(
    dt: number,
    car: { x: number; y: number; z: number; heading: number },
    speed: number,
    seat: THREE.Object3D,
    groundAt: (x: number, z: number) => number,
  ): void {
    const cam = this.camera;
    const speedFactor = Math.min(1, Math.abs(speed) / 70);
    this.fovBoost += (speedFactor * 9 - this.fovBoost) * dampFactor(3, dt);
    this.shake *= Math.exp(-8 * dt);

    if (this.mode === 'driver') {
      seat.getWorldPosition(cam.position);
      seat.getWorldQuaternion(cam.quaternion);
      cam.near = 0.05;
      cam.fov = fovForAspect(72, this.aspect) + this.fovBoost * 0.6;
      cam.updateProjectionMatrix();
      this.snapNext = true; // re-centre the chase camera when switching back
      this.yaw = car.heading;
      return;
    }

    const setup = SETUPS[this.mode];
    if (this.snapNext) {
      this.yaw = car.heading;
      this.height = car.y + setup.height;
      this.snapNext = false;
    } else {
      this.yaw = lerpAngle(this.yaw, car.heading, dampFactor(5.5, dt));
      this.height += (car.y + setup.height - this.height) * dampFactor(6, dt);
    }
    const fx = Math.cos(this.yaw);
    const fz = Math.sin(this.yaw);
    const dist = setup.distance + speedFactor * 1.2;
    const px = car.x - fx * dist;
    const pz = car.z - fz * dist;
    const minY = groundAt(px, pz) + 0.7;
    cam.position.set(px, Math.max(this.height, minY), pz);
    if (this.shake > 0.001) {
      const s = this.shake * 0.25;
      cam.position.x += (Math.random() - 0.5) * s;
      cam.position.y += (Math.random() - 0.5) * s;
    }
    this.look.set(
      car.x + Math.cos(car.heading) * setup.lookAhead,
      car.y + setup.lookHeight,
      car.z + Math.sin(car.heading) * setup.lookAhead,
    );
    cam.up.set(0, 1, 0);
    cam.lookAt(this.look);
    cam.near = 0.25;
    cam.fov = fovForAspect(setup.fov, this.aspect) + this.fovBoost;
    cam.updateProjectionMatrix();
  }
}
