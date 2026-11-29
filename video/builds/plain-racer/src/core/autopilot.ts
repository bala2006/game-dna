import { clamp } from './rng';
import { forwardSpeed, type CarState, type DriveInput } from './car';
import type { Track } from './track';

const LAT_TARGET = 12.5;
const BRAKE_PLAN = 16;

/** Simple pure-pursuit driver with curvature-based speed planning. */
export function autopilot(track: Track, car: CarState): DriveInput {
  const v = forwardSpeed(car);
  const look = 9 + Math.max(0, v) * 0.5;
  const target = track.pointAt(car.s + look);
  const dx = target.x - car.x;
  const dz = target.z - car.z;
  const fx = Math.sin(car.heading);
  const fz = Math.cos(car.heading);
  const ahead = dx * fx + dz * fz;
  const right = dx * -fz + dz * fx;
  const angle = Math.atan2(right, ahead);

  // Facing the wrong way and nearly stopped: back up while turning.
  if (Math.abs(angle) > 1.7 && v < 4) {
    return { steer: -Math.sign(angle), throttle: 0, brake: 1 };
  }

  let vTarget = 58;
  const horizon = 30 + Math.max(0, v) * 2.5;
  for (let d = 0; d <= horizon; d += 4) {
    const k = track.curvatureAt(car.s + d);
    const vCorner = Math.sqrt(LAT_TARGET / Math.max(k, 1e-4));
    vTarget = Math.min(vTarget, Math.sqrt(vCorner * vCorner + 2 * BRAKE_PLAN * d));
  }
  const steer = clamp(angle * 2.4, -1, 1);
  let throttle = 0;
  let brake = 0;
  if (v < vTarget - 0.5) throttle = 1;
  else if (v > vTarget + 1.5) brake = clamp((v - vTarget) / 6, 0.2, 1);
  return { steer, throttle, brake };
}
