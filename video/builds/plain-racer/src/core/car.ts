import { clamp, wrapAngle } from './rng';
import type { Track } from './track';
import { BARRIER_OFFSET } from './constants';

/** Arcade coupe tuning (SI units). */
export const CAR = {
  WHEELBASE: 2.6,
  MAX_STEER: 0.6,
  STEER_SPEED_SENS: 18,
  /** Max lateral acceleration from tyre grip (m/s^2). */
  GRIP_ACC: 17,
  /** How fast sideways slip decays (1/s). */
  LAT_GRIP: 9,
  ENGINE: 13,
  /** Top speed (m/s), about 209 km/h. */
  VMAX: 58,
  BRAKE: 26,
  REV_ACC: 6,
  REV_MAX: 9,
  ROLL: 0.6,
  DRAG: 0.0009,
  HALF_WIDTH: 1.0,
  /** Bounce off the barrier: fraction of the normal velocity reflected. */
  RESTITUTION: 0.25,
  /** Speed lost per m/s of impact speed into the barrier. */
  IMPACT_LOSS: 0.035,
  /** Speed lost per second while scraping along a barrier. */
  SCRAPE: 1.2,
  STEER_RATE: 5,
} as const;

/** The car centre may not get further than this from the centreline. */
export const BARRIER_LIMIT = BARRIER_OFFSET - CAR.HALF_WIDTH;

export interface DriveInput {
  /** -1 (full left) .. 1 (full right). */
  steer: number;
  throttle: number;
  brake: number;
}

export const NO_INPUT: DriveInput = { steer: 0, throttle: 0, brake: 0 };

export interface CarState {
  x: number;
  z: number;
  /** Radians; forward vector is (sin heading, cos heading). */
  heading: number;
  vx: number;
  vz: number;
  /** Smoothed steering actually applied (-1..1). */
  steer: number;
  throttle: number;
  brake: number;
  /** Track distance of the car (from the last projection). */
  s: number;
  lateral: number;
  seg: number;
}

export interface BarrierHit {
  /** Speed into the barrier at contact (m/s); 0 when just scraping. */
  impact: number;
  side: 1 | -1;
}

export function createCar(track: Track, s: number, lateral = 0): CarState {
  const p = track.pointAt(s);
  const pos = track.offsetPoint(s, lateral);
  const proj = track.project(pos.x, pos.z);
  return {
    x: pos.x,
    z: pos.z,
    heading: p.heading,
    vx: 0,
    vz: 0,
    steer: 0,
    throttle: 0,
    brake: 0,
    s: proj.s,
    lateral: proj.lateral,
    seg: proj.seg,
  };
}

export function forwardSpeed(car: CarState): number {
  return car.vx * Math.sin(car.heading) + car.vz * Math.cos(car.heading);
}

export function lateralSpeed(car: CarState): number {
  return car.vx * -Math.cos(car.heading) + car.vz * Math.sin(car.heading);
}

export function speedOf(car: CarState): number {
  return Math.hypot(car.vx, car.vz);
}

/** Advance the car one step and resolve barrier contact. */
export function stepCar(car: CarState, input: DriveInput, dt: number, track: Track): BarrierHit | null {
  const fx = Math.sin(car.heading);
  const fz = Math.cos(car.heading);
  const rx = -fz;
  const rz = fx;
  let vf = car.vx * fx + car.vz * fz;
  let vl = car.vx * rx + car.vz * rz;

  const target = clamp(input.steer, -1, 1);
  const returning = Math.abs(target) < Math.abs(car.steer) || target * car.steer < 0;
  const rate = CAR.STEER_RATE * (returning ? 1.6 : 1) * dt;
  car.steer += clamp(target - car.steer, -rate, rate);
  const thr = clamp(input.throttle, 0, 1);
  const brk = clamp(input.brake, 0, 1);
  car.throttle = thr;
  car.brake = brk;

  if (thr > 0) {
    if (vf >= 0) vf += thr * CAR.ENGINE * Math.max(0, 1 - vf / CAR.VMAX) * dt;
    else vf = Math.min(0, vf + thr * CAR.BRAKE * dt);
  }
  if (brk > 0) {
    if (vf > 0.3) vf = Math.max(0, vf - brk * CAR.BRAKE * dt);
    else if (thr === 0) vf = Math.max(-CAR.REV_MAX, vf - brk * CAR.REV_ACC * dt);
  }
  const res = (CAR.ROLL + CAR.DRAG * vf * vf) * dt;
  if (vf > 0) vf = Math.max(0, vf - res);
  else if (vf < 0) vf = Math.min(0, vf + res);
  vl *= Math.exp(-CAR.LAT_GRIP * dt);
  car.vx = fx * vf + rx * vl;
  car.vz = fz * vf + rz * vl;

  // Bicycle-model yaw rate, capped by tyre grip. Positive steer turns right (heading decreases).
  const spd = Math.abs(vf);
  const delta = (car.steer * CAR.MAX_STEER) / (1 + spd / CAR.STEER_SPEED_SENS);
  const omegaMax = CAR.GRIP_ACC / Math.max(spd, 3);
  const omega = clamp((vf / CAR.WHEELBASE) * Math.tan(delta), -omegaMax, omegaMax);
  car.heading = wrapAngle(car.heading - omega * dt);

  car.x += car.vx * dt;
  car.z += car.vz * dt;
  return resolveBarrier(car, track, dt);
}

/**
 * Keep the car inside the barriers. On contact the car is pushed back onto the road,
 * its velocity into the wall is reflected with damping, and it loses speed.
 */
export function resolveBarrier(car: CarState, track: Track, dt: number): BarrierHit | null {
  const p = track.project(car.x, car.z, car.seg);
  car.seg = p.seg;
  car.s = p.s;
  car.lateral = p.lateral;
  if (p.dist <= BARRIER_LIMIT) return null;

  const side: 1 | -1 = p.lateral >= 0 ? 1 : -1;
  const pen = p.dist - BARRIER_LIMIT;
  car.x -= p.ox * pen;
  car.z -= p.oz * pen;
  car.lateral = side * BARRIER_LIMIT;

  const vn = car.vx * p.ox + car.vz * p.oz;
  let impact = 0;
  if (vn > 0) {
    car.vx -= (1 + CAR.RESTITUTION) * vn * p.ox;
    car.vz -= (1 + CAR.RESTITUTION) * vn * p.oz;
    impact = vn;
  }
  const keep = Math.max(0.4, 1 - CAR.IMPACT_LOSS * impact) * Math.max(0, 1 - CAR.SCRAPE * dt);
  car.vx *= keep;
  car.vz *= keep;

  // Turn the nose back along the barrier so the car does not stay pinned.
  const along = Math.sin(car.heading) * p.tx + Math.cos(car.heading) * p.tz >= 0 ? 1 : -1;
  const tangentHeading = Math.atan2(p.tx * along, p.tz * along);
  const diff = wrapAngle(tangentHeading - car.heading);
  car.heading = wrapAngle(car.heading + diff * Math.min(1, 0.08 + impact * 0.03));
  return { impact, side };
}
