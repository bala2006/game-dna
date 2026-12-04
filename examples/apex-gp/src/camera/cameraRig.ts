/**
 * Camera rig for the racer: chase, TV-style third-person and a rigid cockpit mount.
 * Presentation only: reads CarState, writes the three.js camera, never writes game state.
 *
 * Axes (src/contracts.ts): +Y up, heading = atan2(fwd.x, fwd.z), car-local +Z forward, +X left.
 * Smoothing is the exact solution of a first-order lag for a target that moves linearly within the
 * frame, so the result does not depend on frame rate. Chase views smooth heading and offsets in the
 * car's frame (not world position), so the camera never cuts corners at speed.
 * Near plane belongs to the renderer (0.05 m).
 */
import * as THREE from 'three';
import { CAMERA_MODES, COCKPIT_EYE, type CameraMode, type CarState } from '../contracts';
import { approach } from '../kit/camera/shots/implementation';
import { createShake } from '../kit/camera/shake/implementation';

export interface CameraRig {
  readonly mode: CameraMode;
  setMode(m: CameraMode): void;
  next(): CameraMode;
  update(car: CarState, dt: number, lookBack: boolean): void;
  snap(car: CarState): void;
  addTrauma(amount: number): void;
}

export interface CameraRigOptions {
  /**
   * Optional sight test for chase views: distance along `dir` (unit) from `from` to the first wall,
   * or null when clear within `far`. Test simplified barrier meshes only.
   */
  occlude?: (from: THREE.Vector3, dir: THREE.Vector3, far: number) => number | null;
}

interface FollowView {
  distance: number;
  height: number;
  lookAhead: number;
  lookHeight: number;
  /** Heading lag time constant at rest and at speed (s). */
  tauSlow: number;
  tauFast: number;
  /** Lateral swing, meters per m/s^2 of latAccel, and its limit. */
  swingPerAccel: number;
  swingMax: number;
  swingTau: number;
  /** Distance change per m/s^2 of longitudinal accel, and its limit. */
  pullPerAccel: number;
  pullMax: number;
  fov: readonly [number, number];
}

export const CAMERA_VIEWS = {
  chase: {
    distance: 6.5, height: 1.9, lookAhead: 4, lookHeight: 0.9,
    tauSlow: 0.2, tauFast: 0.08, swingPerAccel: 0.016, swingMax: 0.6, swingTau: 0.3,
    pullPerAccel: 0.012, pullMax: 0.35, fov: [62, 78],
  },
  thirdPerson: {
    distance: 12, height: 4.5, lookAhead: 6, lookHeight: 1.0,
    tauSlow: 0.35, tauFast: 0.18, swingPerAccel: 0.03, swingMax: 1.1, swingTau: 0.45,
    pullPerAccel: 0.02, pullMax: 0.6, fov: [58, 68],
  },
  cockpit: {
    fov: [72, 82] as const,
    /** Look pitch, radians (negative = down). */
    pitch: -0.06,
    rollPerAccel: 0.0008,
    rollMax: 0.03,
    rollTau: 0.15,
    /** Vibration amplitude at FOV_SPEED on asphalt, radians. Applied to rotation only (rigid mount). */
    vibration: 0.0012,
  },
} as const satisfies { chase: FollowView; thirdPerson: FollowView; cockpit: object };

/** Speed (m/s) at which FOV reaches its upper value. */
export const FOV_SPEED = 90;
export const FOV_TAU = 0.3;
/** Lowest camera height in chase views (m). */
export const MIN_CAMERA_Y = 0.4;
/** Height of the pivot the occlusion ray starts from, above the car origin (m). */
export const PIVOT_HEIGHT = 1.2;
const WALL_MARGIN = 0.2;
const OCCLUSION_RECOVER_TAU = 0.3;
const SURFACE_VIBRATION: Record<CarState['surface'], number> = { road: 1, kerb: 4, grass: 2.5 };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/**
 * First-order lag toward a target that moved linearly from `prevTarget` to `target` over `dt`.
 * Exact, so any split of the same time span gives the same result.
 */
export function follow(x: number, prevTarget: number, target: number, dt: number, tau: number): number {
  if (!(dt > 0)) return x;
  if (!(tau > 0)) return target;
  const a = Math.exp(-dt / tau);
  const rt = ((target - prevTarget) / dt) * tau;
  return target - rt + (x - prevTarget + rt) * a;
}

/** A value smoothed with `follow`, remembering its last target. */
class Lag {
  value = 0;
  private target = 0;
  step(target: number, dt: number, tau: number): number {
    this.value = follow(this.value, this.target, target, dt, tau);
    this.target = target;
    return this.value;
  }
  set(v: number): void { this.value = this.target = v; }
  /** The target from the last step (used to keep heading unwrapped). */
  get last(): number { return this.target; }
}

export function createCameraRig(camera: THREE.PerspectiveCamera, options: CameraRigOptions = {}): CameraRig {
  let mode: CameraMode = 'chase';
  let needsCut = true;
  let time = 0;
  let occlusion = 1; // fraction of the pivot-to-camera segment in use
  const heading = new Lag(); // unwrapped
  const swing = new Lag();
  const pull = new Lag();
  const fov = new Lag();
  const roll = new Lag();
  const shake = createShake({ seed: 7, maxOffset: 0.22, maxAngle: 0.025, decay: 1, frequency: 20 });

  const desired = new THREE.Vector3();
  const look = new THREE.Vector3();
  const pivot = new THREE.Vector3();
  const ray = new THREE.Vector3();

  const speedRatio = (car: CarState) => clamp(Math.abs(car.speed) / FOV_SPEED, 0, 1);
  const fovTarget = (car: CarState) => {
    const [lo, hi] = CAMERA_VIEWS[mode].fov;
    return lo + (hi - lo) * speedRatio(car);
  };
  const followView = (): FollowView | null => (mode === 'cockpit' ? null : CAMERA_VIEWS[mode]);
  const targets = (car: CarState) => {
    const v = followView();
    return {
      swing: v ? clamp(-car.latAccel * v.swingPerAccel, -v.swingMax, v.swingMax) : 0,
      pull: v ? clamp(car.accel * v.pullPerAccel, -v.pullMax, v.pullMax) : 0,
      roll: clamp(car.latAccel * CAMERA_VIEWS.cockpit.rollPerAccel, -CAMERA_VIEWS.cockpit.rollMax, CAMERA_VIEWS.cockpit.rollMax),
    };
  };

  const cut = (car: CarState) => {
    const t = targets(car);
    heading.set(car.heading);
    swing.set(t.swing);
    pull.set(t.pull);
    roll.set(t.roll);
    fov.set(fovTarget(car));
    occlusion = 1;
    needsCut = false;
  };

  const applyFov = (value: number) => {
    if (Math.abs(camera.fov - value) > 1e-4) {
      camera.fov = value;
      camera.updateProjectionMatrix();
    }
  };

  const poseFollow = (car: CarState, v: FollowView, lookBack: boolean, dt: number) => {
    const flip = lookBack ? Math.PI : 0;
    const h = heading.value + flip;
    const fx = Math.sin(h), fz = Math.cos(h); // camera-yaw forward
    const lx = Math.cos(h), lz = -Math.sin(h); // camera-yaw left
    const back = v.distance + pull.value;
    const side = lookBack ? -swing.value : swing.value;
    desired.set(car.x - fx * back + lx * side, v.height, car.z - fz * back + lz * side);
    const ch = car.heading + flip;
    look.set(car.x + Math.sin(ch) * v.lookAhead, v.lookHeight, car.z + Math.cos(ch) * v.lookAhead);

    // Occlusion: cast from the pivot toward the camera; cut in at once, ease back out.
    let want = 1;
    if (options.occlude) {
      pivot.set(car.x, PIVOT_HEIGHT, car.z);
      ray.subVectors(desired, pivot);
      const len = ray.length();
      if (len > 1e-6) {
        ray.divideScalar(len);
        const hit = options.occlude(pivot, ray, len);
        if (hit !== null && Number.isFinite(hit) && hit < len) want = clamp((hit - WALL_MARGIN) / len, 0.05, 1);
      }
      occlusion = want < occlusion ? want : approach(occlusion, want, dt, OCCLUSION_RECOVER_TAU);
      desired.lerpVectors(pivot, desired, occlusion);
    }

    camera.position.copy(desired);
    camera.up.set(0, 1, 0);
    camera.lookAt(look);
    const s = shake.update(dt);
    camera.translateX(s.x);
    camera.translateY(s.y);
    if (camera.position.y < MIN_CAMERA_Y) camera.position.y = MIN_CAMERA_Y;
    camera.rotateZ(s.angle);
  };

  const poseCockpit = (car: CarState, lookBack: boolean, dt: number) => {
    const h = car.heading;
    const fx = Math.sin(h), fz = Math.cos(h);
    const lx = Math.cos(h), lz = -Math.sin(h);
    // Rigid mount: exact car-local COCKPIT_EYE, no smoothing and no positional jitter.
    camera.position.set(
      car.x + lx * COCKPIT_EYE.x + fx * COCKPIT_EYE.z,
      COCKPIT_EYE.y,
      car.z + lz * COCKPIT_EYE.x + fz * COCKPIT_EYE.z,
    );
    const c = CAMERA_VIEWS.cockpit;
    const amp = c.vibration * speedRatio(car) ** 2 * SURFACE_VIBRATION[car.surface];
    const tau2 = Math.PI * 2;
    const s = shake.update(dt);
    const pitch = c.pitch + amp * Math.sin(time * tau2 * 23) + s.y * 0.12;
    const yaw = h + (lookBack ? Math.PI : 0) + amp * 0.6 * Math.sin(time * tau2 * 31 + 1) + s.x * 0.12;
    // three.js cameras look down -Z, so yaw h faces +Z-forward at rotation.y = h + PI.
    camera.rotation.set(pitch, yaw + Math.PI, roll.value + s.angle, 'YXZ');
  };

  const apply = (car: CarState, dt: number, lookBack: boolean) => {
    const v = followView();
    applyFov(fov.value);
    if (v) poseFollow(car, v, lookBack, dt);
    else poseCockpit(car, lookBack, dt);
    camera.updateMatrixWorld();
  };

  const rig: CameraRig = {
    get mode() { return mode; },
    setMode(m) {
      if (!CAMERA_MODES.includes(m) || m === mode) return;
      mode = m;
      needsCut = true; // cut between views; blending into a cockpit passes through the body
    },
    next() {
      const i = CAMERA_MODES.indexOf(mode);
      rig.setMode(CAMERA_MODES[(i + 1) % CAMERA_MODES.length] ?? 'chase');
      return mode;
    },
    update(car, dt, lookBack) {
      const step = Number.isFinite(dt) && dt > 0 ? dt : 0;
      if (needsCut) cut(car);
      time += step;
      const t = targets(car);
      const v = followView();
      const ratio = clamp(Math.abs(car.speed) / 60, 0, 1);
      // Keep the heading target continuous across the +-PI seam.
      const unwrapped = heading.last + wrap(car.heading - heading.last);
      heading.step(unwrapped, step, v ? v.tauSlow + (v.tauFast - v.tauSlow) * ratio : 0);
      swing.step(t.swing, step, v ? v.swingTau : 0);
      pull.step(t.pull, step, 0.25);
      roll.step(t.roll, step, CAMERA_VIEWS.cockpit.rollTau);
      fov.step(fovTarget(car), step, FOV_TAU);
      apply(car, step, lookBack);
    },
    snap(car) {
      cut(car);
      shake.reset();
      apply(car, 0, false);
    },
    addTrauma(amount) {
      if (Number.isFinite(amount) && amount > 0) shake.add(amount);
    },
  };
  return rig;
}
