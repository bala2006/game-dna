/**
 * Every tunable number of the rules, in one place. Meters, seconds, m/s and m/s².
 * Starting points come from the GameDNA racing profile and the vehicle-dynamics skill
 * (Ridgeline Racer's tested set), with yaw lowered so the tightest corners need braking.
 */
import type { VehicleTuning } from './kit/handling.js';

export const CAR: VehicleTuning = {
  top: 52, // 187 km/h
  accel: 14, // 0-100 km/h in about 2.3 s
  accelFade: 0.35,
  reverseThrottle: 3,
  brake: 36,
  reverseAccel: 9,
  reverseTop: 12,
  coast: 4,
  pedalDeadzone: 0.05,
  overspeedBleed: 3,
  steerRate: 7,
  yaw: 1.75,
  yawSpeed: 8,
  yawFade: 0.72,
  driftYaw: 1.45,
  gripKeep: 0.32,
  gripGain: 0.25,
  driftKeep: 0.93,
};

export const RACE = {
  laps: 3,
  countdownMs: 3000,
  /** Speed limit on grass beyond the curbs. Full throttle settles near limit + accel / overspeedBleed, about 46 percent of top speed. */
  offroadLimit: 20,
  /** Share of gravity applied along slopes, so climbs cost a little speed. */
  slopeGravity: 0.6,
  /** The grid slot sits this far behind the start line. */
  gridBehind: 12,
  /** Barrier response: restitution of the normal speed and share of speed kept. */
  wallRestitution: 0.3,
  wallKeep: 0.94,
  /** Impact speeds (m/s into the wall) for a hit event of power 0 and power 1. */
  hitMin: 2,
  hitFull: 18,
  /** Moving against the track direction faster than this for `wrongWayMs` raises the wrong-way flag. */
  wrongWaySpeed: 3,
  wrongWayMs: 1200,
  /** Gentle braking after the flag so the car rolls to a stop. */
  finishBrake: 0.35,
} as const;

export const TRACK = {
  roadHalf: 6.5,
  curb: 1.2,
  barrier: 12.5,
  flatBand: 22,
  /** Checkpoints per lap, including the start line. */
  checkpoints: 8,
  /** Resampled centerline spacing. */
  spacing: 2,
  minRadius: 40,
  minLength: 1800,
  maxLength: 3000,
  /** Non-adjacent parts of the track stay at least this far apart (two barriers plus run-off). */
  minSeparation: 44,
} as const;

/** Front wheel angle at full steering, for the car view. */
export const MAX_WHEEL_ANGLE = 0.42;
