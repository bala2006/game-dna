/**
 * Arcade car physics in the ground plane. Heading convention: the car faces
 * (cos heading, sin heading) in world (x, z); increasing heading turns right.
 */
import { approach, clamp, wrapAngle } from './math';

export interface DriveInput {
  /** -1 full left .. +1 full right. */
  steer: number;
  /** 0..1 */
  throttle: number;
  /** 0..1; also reverses once the car is stopped. */
  brake: number;
}

export interface CarState {
  x: number;
  z: number;
  y: number;
  heading: number;
  vx: number;
  vz: number;
  /** Smoothed steering position, -1..1. */
  steer: number;
  yawRate: number;
  /** Lateral (sliding) speed in m/s, used for tyre noise and visuals. */
  slip: number;
  /** Longitudinal acceleration of the last step, m/s^2. */
  accel: number;
  onRoad: boolean;
  /** Track segment hint for local projection. */
  hint: number;
}

export interface Surface {
  onRoad: boolean;
  /** Road grade along the track direction (rise / run). */
  grade: number;
  /** cos of the angle between the car heading and the track direction. */
  alignment: number;
}

export const CAR = {
  wheelBase: 2.6,
  /** Peak engine acceleration from standstill, m/s^2. */
  engineAccel: 9.5,
  /** Top speed on asphalt, m/s (about 252 km/h). */
  maxSpeed: 70,
  brakeDecel: 26,
  reverseAccel: 6,
  maxReverse: 12,
  /** Max lateral acceleration (grip) on asphalt and grass, m/s^2. */
  gripRoad: 15,
  gripGrass: 8,
  /** How quickly sideways sliding dies out, 1/s. */
  lateralDampRoad: 7,
  lateralDampGrass: 3.2,
  rollingRoad: 0.35,
  rollingGrass: 3.2,
  dragRoad: 0.0003,
  dragGrass: 0.012,
  engineBrake: 1.4,
  /** Steering speed toward the target, and back to centre, in full-locks per second. */
  steerRate: 5,
  steerReturnRate: 7,
  maxSteerAngle: 0.6,
  steerSpeedFalloff: 18,
  gravity: 9.81,
} as const;

export function createCar(x: number, z: number, y: number, heading: number, hint: number): CarState {
  return {
    x,
    z,
    y,
    heading,
    vx: 0,
    vz: 0,
    steer: 0,
    yawRate: 0,
    slip: 0,
    accel: 0,
    onRoad: true,
    hint,
  };
}

/** Speed along the car's nose direction, m/s (negative when reversing). */
export function forwardSpeed(car: CarState): number {
  return car.vx * Math.cos(car.heading) + car.vz * Math.sin(car.heading);
}

export function speedKmh(car: CarState): number {
  return Math.hypot(car.vx, car.vz) * 3.6;
}

/** Engine acceleration at forward speed v: strong off the line, fading to zero at top speed. */
function engineForce(v: number): number {
  const r = clamp(v / CAR.maxSpeed, 0, 1);
  return CAR.engineAccel * (1 - r * r) * (0.75 + 0.25 * (1 - r));
}

/**
 * Advances the car by one fixed time step. Mutates `car`.
 * `allowReverse` is false after the finish so the brakes just stop the car.
 */
export function stepCar(
  car: CarState,
  input: DriveInput,
  dt: number,
  surface: Surface,
  allowReverse = true,
): void {
  const steerIn = clamp(input.steer, -1, 1);
  const throttle = clamp(input.throttle, 0, 1);
  const brake = clamp(input.brake, 0, 1);

  // Steering wheel moves at a finite rate, so digital keys still feel smooth.
  const returning = Math.abs(steerIn) < Math.abs(car.steer) || Math.sign(steerIn) !== Math.sign(car.steer);
  car.steer = approach(car.steer, steerIn, (returning ? CAR.steerReturnRate : CAR.steerRate) * dt);

  const cosH = Math.cos(car.heading);
  const sinH = Math.sin(car.heading);
  let vf = car.vx * cosH + car.vz * sinH;
  let vl = car.vx * -sinH + car.vz * cosH;

  const onRoad = surface.onRoad;
  let a = 0;
  if (vf > 0.5) {
    // Rolling forward: gas accelerates, brake slows down.
    a += throttle * engineForce(vf) - brake * CAR.brakeDecel;
  } else if (vf < -0.5) {
    // Rolling backward: brake keeps reversing, gas acts as the brake.
    a += throttle * CAR.brakeDecel;
    if (allowReverse && throttle === 0 && vf > -CAR.maxReverse) a -= brake * CAR.reverseAccel;
  } else if (throttle > 0) {
    a += throttle * engineForce(vf);
  } else if (brake > 0) {
    // Stop completely first; reverse only engages from standstill.
    if (vf > 0) a -= brake * CAR.brakeDecel;
    else if (allowReverse) a -= brake * CAR.reverseAccel;
  }
  const rolling = onRoad ? CAR.rollingRoad : CAR.rollingGrass;
  const drag = onRoad ? CAR.dragRoad : CAR.dragGrass;
  let resist = rolling + drag * vf * vf;
  if (throttle === 0) resist += CAR.engineBrake;
  // Hills: gravity component along the direction of travel (arcade-scaled).
  a -= CAR.gravity * surface.grade * surface.alignment * 0.6;

  const vfBefore = vf;
  vf += a * dt;
  // Resistance always pulls toward zero and never flips the direction of travel.
  const resistDv = resist * dt;
  if (vf > 0) vf = Math.max(0, vf - resistDv);
  else if (vf < 0) vf = Math.min(0, vf + resistDv);
  // Braking hard stops the car first; reversing only starts from (near) standstill.
  if (vfBefore > 0 && vf < 0) vf = 0;
  if (vfBefore < 0 && vf > 0) vf = 0;
  if (!allowReverse && vf < 0) vf = 0;
  vf = clamp(vf, -CAR.maxReverse, CAR.maxSpeed * 1.08);
  car.accel = (vf - vfBefore) / dt;

  // Yaw: bicycle model, speed-sensitive steering, limited by tyre grip.
  const grip = onRoad ? CAR.gripRoad : CAR.gripGrass;
  const steerAngle = car.steer * CAR.maxSteerAngle / (1 + Math.abs(vf) / CAR.steerSpeedFalloff);
  let yawRate = (vf * Math.tan(steerAngle)) / CAR.wheelBase;
  const gripYaw = (grip * 1.1) / Math.max(Math.abs(vf), 1);
  yawRate = clamp(yawRate, -gripYaw, gripYaw);
  car.yawRate = yawRate;
  car.heading = wrapAngle(car.heading + yawRate * dt);

  // Re-express the velocity relative to the new heading: turning turns part of it into
  // sideways slip, which the tyres then kill off. This gives a small, controllable drift.
  const vx = cosH * vf - sinH * vl;
  const vz = sinH * vf + cosH * vl;
  const c2 = Math.cos(car.heading);
  const s2 = Math.sin(car.heading);
  const nf = vx * c2 + vz * s2;
  let nl = vx * -s2 + vz * c2;
  nl *= Math.exp(-(onRoad ? CAR.lateralDampRoad : CAR.lateralDampGrass) * dt);
  car.vx = c2 * nf - s2 * nl;
  car.vz = s2 * nf + c2 * nl;
  car.slip = Math.abs(nl);
  car.onRoad = onRoad;

  if (Math.abs(nf) < 0.02 && throttle === 0 && brake === 0) {
    car.vx = 0;
    car.vz = 0;
  }
  car.x += car.vx * dt;
  car.z += car.vz * dt;
}
