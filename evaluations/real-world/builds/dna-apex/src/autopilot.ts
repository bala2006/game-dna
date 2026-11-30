/**
 * An automatic driver for tests and `?auto`: steers at a point ahead on the centerline and picks
 * a target speed from the curvature ahead, the yaw the car can make and its braking distance.
 * Pure and deterministic; reads only simulation state and the track.
 */
import { clamp, wrapAngle } from './kit/random.js';
import type { DriveInput, RaceSim } from './sim.js';
import { TRACK } from './tuning.js';

/** Highest speed at which the handling model's yaw rate holds a corner of radius `r`. */
export function cornerSpeed(r: number, yaw: number, yawFade: number, top: number): number {
  return Math.min(top, (yaw * r) / (1 + (r * yaw * yawFade) / top));
}

export function autopilot(sim: RaceSim, { pace = 0.9, brakeDecel = 26 }: { pace?: number; brakeDecel?: number } = {}): DriveInput {
  const { car, track, tuning } = sim;
  const speed = Math.max(0, car.speed);
  const look = 7 + speed * 0.42;
  const aim = track.frames.at(sim.progress + look);
  const desired = Math.atan2(aim.x - car.x, aim.z - car.z);
  const err = wrapAngle(desired - car.heading);
  // Pull back toward the centerline when drifting wide.
  const steer = clamp(err * 2.6, -1, 1);

  // Target speed: the slowest corner ahead, given room to brake for it.
  const n = track.points.length, here = Math.floor(sim.progress / TRACK.spacing);
  const horizon = Math.ceil((speed * speed) / (2 * brakeDecel) / TRACK.spacing) + 10;
  let target = tuning.top;
  for (let k = 0; k <= horizon; k += 2) {
    const kappa = Math.abs(track.curvature[(here + k) % n] ?? 0);
    if (kappa < 1e-4) continue;
    const vc = pace * cornerSpeed(1 / kappa, tuning.yaw, tuning.yawFade, tuning.top);
    const allowed = Math.sqrt(vc * vc + 2 * brakeDecel * k * TRACK.spacing);
    if (allowed < target) target = allowed;
  }
  const throttle = speed < target - 0.5 ? 1 : speed < target ? 0.4 : 0;
  const brake = speed > target + 1.5 ? clamp((speed - target) / 6, 0.2, 1) : 0;
  return { steer, throttle, brake, drift: false };
}
