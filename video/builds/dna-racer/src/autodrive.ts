/**
 * Automatic driver for `?auto=1` and the tests: pure pursuit on the centerline for steering, and a
 * speed target from the curvature ahead (how tight the car can turn at a speed, plus braking room).
 * Pure and deterministic; reads the same track and car state the player sees.
 */
import { clamp, wrapAngle } from './kit/random.js';
import { TUNE, type Car, type Controls } from './sim.js';
import type { Track } from './track.js';

/** Highest yaw rate the handling allows at speed `v`, rad/s. */
const yawAt = (v: number) => TUNE.yaw * Math.min(1, v / TUNE.yawSpeed) * (1 - TUNE.yawFade * Math.min(1, v / TUNE.top));

/** Fastest speed at which the car can hold a corner of radius `r` with `margin` of its yaw to spare. */
export function cornerSpeed(r: number, margin = 0.72): number {
  for (let v = TUNE.top; v > 6; v -= 0.5) if (v / (yawAt(v) * margin) <= r) return v;
  return 6;
}

export interface AutoDriverOptions {
  /** Share of the top speed the driver aims for, 0 to 1. */
  pace?: number;
  /** Share of full braking it plans with. */
  brakePlan?: number;
}

/** Controls for one tick. */
export function autoDrive(track: Track, car: Car, { pace = 1, brakePlan = 0.55 }: AutoDriverOptions = {}, out: Controls = { steer: 0, throttle: 0, brake: 0, drift: false }): Controls {
  const v = Math.max(0, car.speed), s = car.s;
  const look = 7 + v * 0.42;
  const p = track.frames.at(s + look);
  const err = wrapAngle(Math.atan2(p.x - car.x, p.z - car.z) - car.heading);
  out.steer = clamp(err * 2.6, -1, 1);
  let target = TUNE.top * pace;
  const horizon = 30 + (v * v) / (2 * TUNE.brake * brakePlan);
  for (let d = 0; d <= horizon; d += 6) {
    const k = Math.abs(track.curvatureAt(s + d));
    if (k < 1e-4) continue;
    const vc = cornerSpeed(1 / k) * pace;
    target = Math.min(target, Math.sqrt(vc * vc + 2 * TUNE.brake * brakePlan * Math.max(0, d - 4)));
  }
  out.throttle = v < target - 0.5 ? 1 : v < target + 0.5 ? 0.25 : 0;
  out.brake = v > target + 1.5 ? clamp((v - target) / 5, 0.2, 1) : 0;
  out.drift = false;
  return out;
}
