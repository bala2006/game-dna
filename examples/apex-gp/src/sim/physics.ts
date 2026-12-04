/**
 * Race car physics. Pure: no three.js, no DOM, no clocks, no randomness.
 * Units: meters, seconds, radians, m/s, m/s^2. +Z forward at heading 0, +X is the driver's LEFT,
 * heading = atan2(forward.x, forward.z), positive steer turns LEFT (see src/contracts.ts).
 *
 * Model: arcade split of velocity into forward speed and lateral slide (kit stepVehicle), with
 *  - yaw from a kinematic bicycle (v * tan(delta) / wheelbase), capped by the shared tire limit
 *    lateralGripLimit(v) / v. Steering past the cap gives understeer (scrub + slip), not more yaw.
 *  - longitudinal: traction-limited then power-limited drive, aero drag c*v^2, rolling resistance,
 *    lift-off engine braking, brakes = brakingDecelLimit(v) minus drag (so the total matches the AI plan).
 *  - surfaces from the signed lateral offset: road, kerb (slight grip loss), grass (45% grip, drag, 38 m/s limit).
 *  - barriers as half-planes at |lat| = barrierOffset, resolved with kit bounceOffWall along the sample normal.
 * Integration is semi-implicit Euler (velocity first, then position) inside stepVehicle.
 * Every rate is time-based, so results hold at 30, 60 and 144 Hz; the game runs it at 60 Hz (contracts.DT).
 */
import { CAR_DIMS, brakingDecelLimit, lateralGripLimit, type CarState, type DriveInput } from '../contracts';
import type { Track } from '../track/track';
import {
  bounceOffWall,
  createVehicleState,
  createVehicleStep,
  stepVehicle,
  type VehicleInput,
  type VehicleTuning,
} from '../kit/vehicle/handling/implementation';
import { clamp } from '../kit/math/random/implementation';

/** All handling numbers in one place. Speeds m/s, accelerations m/s^2, rates 1/s, angles rad. */
export const CAR_TUNING = {
  // --- engine and drive ---
  /** Wheel power per kilogram, W/kg (about 750 kW / 800 kg). Power-limited accel = P/m / v. */
  powerPerMass: 950,
  /** Traction-limited drive accel at rest; grows with downforce: base + gain * v^2. */
  tractionBase: 9.6,
  tractionGain: 0.004,
  /** Aero drag decel coefficient: c * v^2. Sets top speed near 92 m/s with powerPerMass. */
  dragCoeff: 0.0012,
  /** Rolling resistance, always opposing motion. */
  rolling: 0.2,
  /** Extra decel with throttle fully released while rolling forward. */
  engineBrake: 1.0,
  /** Hard safety clamp on forward speed (the real limit is power vs drag). */
  maxSpeed: 110,

  // --- gearbox ---
  /** Road speed at redlineRpm in each gear 1..8. */
  gearTopSpeed: [24, 34, 44, 54, 64, 74, 86, 100] as readonly number[],
  idleRpm: 4500,
  redlineRpm: 12500,
  upshiftRpm: 12000,
  /** Downshift when the lower gear would run below this rpm. */
  downshiftRpm: 9800,
  /** Launch clutch: in gear 1 the engine revs to idle + throttle * this while the wheels catch up. */
  launchRpm: 5500,
  /** Power multiplier vs rpm: low at idle, full from powerPeakRpm. */
  powerAtIdle: 0.82,
  powerPeakRpm: 11500,

  // --- brakes and reverse ---
  /** Share of brakingDecelLimit(v) the car actually reaches (AI plans with the limit; stay within 10%). */
  brakeShare: 0.95,
  /** Below this forward speed with brake held, the car is "stopped" and the brake drives backward. */
  reverseEngageSpeed: 0.3,
  reverseAccel: 4,
  reverseTop: 8,
  /** Throttle multiplier while rolling backward, so throttle stops a reversing car. */
  reverseThrottle: 1,

  // --- steering ---
  /** Front wheel angle at full lock, low speed. */
  lockAngle: 0.36,
  /** At speed, full lock is reduced so it asks for this multiple of the grip-limited yaw (understeer margin). */
  steerOverGrip: 1.6,
  /** Smoothed steer follows input at this rate (1/s), and returns toward center faster. */
  steerRate: 11,
  steerReturnRate: 14,

  // --- lateral grip ---
  /** Share of lateral slide kept per 1/60 s (kit convention). Lower = grippier. */
  gripKeepRoad: 0.25,
  gripKeepKerb: 0.35,
  gripKeepGrass: 0.75,
  /** Understeer: share of the unmet lateral accel demand that becomes scrub decel, capped. */
  understeerScrub: 0.15,
  understeerScrubMax: 6,
  /** Front-axle scrub slide (m/s) multiplier for the slip readout. */
  understeerSlipGain: 5,

  // --- surfaces (multipliers of the asphalt limits) ---
  kerb: { grip: 0.88, traction: 0.9, brake: 0.9, drag: 1.2, limit: 110 },
  grass: { grip: 0.45, traction: 0.5, brake: 0.45, drag: 3.0, limit: 38 },
  /** Rate at which speed above a surface limit bleeds away (1/s). */
  overspeedBleed: 0.6,

  // --- barriers ---
  barrierRestitution: 0.2,
  /** Velocity kept after a barrier hit: max(barrierKeepMin, 1 - barrierScrub * impact). */
  barrierScrub: 0.012,
  barrierKeepMin: 0.6,

  // --- car to car ---
  /** Collision circle centers along heading (m), front and rear. */
  contactOffset: 1.3,
  contactRestitution: 0.3,
  contactIterations: 2,
} as const;

const T = CAR_TUNING;
const ROAD = { grip: 1, traction: 1, brake: 1, drag: 0, limit: T.maxSpeed } as const;
type SurfaceParams = { grip: number; traction: number; brake: number; drag: number; limit: number };

// Scratch objects reused every call (single-threaded, no state carried between calls).
const scratchVehicle = createVehicleState();
const scratchStep = createVehicleStep();
const scratchInput: VehicleInput = { steer: 0, throttle: 0, brake: 0, drift: false };
const scratchTuning: VehicleTuning = {
  top: T.maxSpeed, accel: 0, accelFade: 0, reverseThrottle: T.reverseThrottle, brake: 0,
  reverseAccel: T.reverseAccel, reverseTop: T.reverseTop, coast: 0, pedalDeadzone: 0.02,
  overspeedBleed: T.overspeedBleed, steerRate: 1e9, yaw: 0, yawSpeed: 1e-3, yawFade: 0,
  driftYaw: 1, gripKeep: T.gripKeepRoad, gripGain: 0, driftKeep: T.gripKeepRoad,
};

function surfaceOf(lat: number, track: Track): CarState['surface'] {
  const a = Math.abs(lat);
  if (a <= track.halfWidth) return 'road';
  if (a <= track.halfWidth + track.kerbWidth) return 'kerb';
  return 'grass';
}

/** Front-wheel lock share (0..1] available at forward speed v: full at low speed, reduced at speed. */
export function steerLockScale(v: number): number {
  const sp = Math.abs(v);
  if (sp < 1) return 1;
  const delta = Math.atan((T.steerOverGrip * lateralGripLimit(sp) * CAR_DIMS.wheelbase) / (sp * sp));
  return Math.min(1, delta / T.lockAngle);
}

/** Drive accel at full throttle for forward speed v, rpm and surface traction (before drag). */
function driveAccel(v: number, rpm: number, traction: number): number {
  const sp = Math.max(0, v);
  const tractionLimit = (T.tractionBase + T.tractionGain * sp * sp) * traction;
  const curve = T.powerAtIdle + (1 - T.powerAtIdle) * clamp((rpm - T.idleRpm) / (T.powerPeakRpm - T.idleRpm), 0, 1);
  const powerLimit = (T.powerPerMass * curve) / Math.max(sp, 1);
  return Math.min(tractionLimit, powerLimit);
}

function wheelRpm(v: number, gear: number): number {
  const top = T.gearTopSpeed[clamp(gear, 1, 8) - 1] ?? T.gearTopSpeed[0];
  return (Math.abs(v) / top) * T.redlineRpm;
}

function updateGearbox(car: CarState, throttle: number): void {
  const v = car.speed;
  if (v < -0.5) {
    car.gear = 0;
    car.rpm = clamp(T.idleRpm + (-v / T.reverseTop) * 4000, T.idleRpm, T.redlineRpm);
    return;
  }
  let gear = car.gear < 1 ? 1 : car.gear;
  // One shift per tick at most, with hysteresis between up and down thresholds.
  if (gear < 8 && wheelRpm(v, gear) >= T.upshiftRpm) gear++;
  else if (gear > 1 && wheelRpm(v, gear - 1) < T.downshiftRpm) gear--;
  car.gear = gear;
  let rpm = wheelRpm(v, gear);
  if (gear === 1) rpm = Math.max(rpm, T.idleRpm + throttle * T.launchRpm);
  car.rpm = clamp(rpm, T.idleRpm, T.redlineRpm);
}

/** Removes `decel * dt` of forward speed (never reversing direction) along heading (fx, fz). */
function resistForward(car: CarState, fx: number, fz: number, decel: number, dt: number): void {
  const vf = car.vx * fx + car.vz * fz;
  const dv = Math.min(Math.abs(vf), decel * dt) * Math.sign(vf);
  car.vx -= fx * dv;
  car.vz -= fz * dv;
}

function writeProjection(car: CarState, track: Track): void {
  const p = track.project(car.x, car.z, car.trackIndex);
  car.trackIndex = p.index;
  car.trackS = p.s;
  car.trackLat = p.lat;
}

/**
 * Advances one car by dt seconds. Writes every physics field and the track projection of `car`.
 * Resets `impact` to the barrier impact of this tick (0 if none); resolveCarContacts may raise it after.
 */
export function stepCar(car: CarState, input: DriveInput, dt: number, track: Track): void {
  const steerIn = clamp(Number.isFinite(input.steer) ? input.steer : 0, -1, 1);
  const throttle = clamp(Number.isFinite(input.throttle) ? input.throttle : 0, 0, 1);
  const brake = clamp(Number.isFinite(input.brake) ? input.brake : 0, 0, 1);
  car.throttle = throttle;
  car.brake = brake;
  car.impact = 0;

  // Surface under the car at the start of the tick sets this tick's limits.
  writeProjection(car, track);
  const startSurface = surfaceOf(car.trackLat, track);
  const surf: SurfaceParams = startSurface === 'road' ? ROAD : startSurface === 'kerb' ? T.kerb : T.grass;

  let fx = Math.sin(car.heading), fz = Math.cos(car.heading);
  const vfStart = car.vx * fx + car.vz * fz;
  const sp = Math.abs(vfStart);

  // --- steering: smoothed toward a speed-scaled target; car.steer is the share of low-speed lock ---
  const target = steerIn * steerLockScale(sp);
  const rate = Math.abs(target) < Math.abs(car.steer) || target * car.steer < 0 ? T.steerReturnRate : T.steerRate;
  car.steer += (target - car.steer) * (1 - Math.exp(-rate * dt));
  const delta = Math.abs(car.steer) * T.lockAngle;
  const yawKin = (sp * Math.tan(delta)) / CAR_DIMS.wheelbase;
  const latLimit = lateralGripLimit(sp) * surf.grip;
  const yawCap = latLimit / Math.max(sp, 0.1);
  const yawMag = Math.min(yawKin, yawCap);
  const unmetLat = (yawKin - yawMag) * sp; // m/s^2 the driver asked for beyond the tires
  const deltaNeeded = Math.atan((yawMag * CAR_DIMS.wheelbase) / Math.max(sp, 0.1));
  const frontScrub = sp * Math.max(0, delta - deltaNeeded) * T.understeerSlipGain;

  // --- resistive forces: aero drag, rolling, surface drag, engine braking, understeer scrub ---
  const drag = T.dragCoeff * vfStart * vfStart;
  let resist = drag + T.rolling + surf.drag + Math.min(T.understeerScrubMax, unmetLat * T.understeerScrub);
  if (vfStart > 0) resist += T.engineBrake * (1 - throttle);
  resistForward(car, fx, fz, resist, dt);

  // --- drive, brakes, reverse ---
  const stopped = Math.abs(vfStart) < T.reverseEngageSpeed;
  const reversing = vfStart < -0.05;
  const wantsReverse = (stopped || reversing) && brake > 0.3 && throttle < 0.2;
  const tun = scratchTuning;
  tun.accel = driveAccel(vfStart, car.rpm, surf.traction);
  tun.brake = wantsReverse
    ? T.reverseAccel
    : Math.max(0, brakingDecelLimit(sp) * T.brakeShare * surf.brake - drag - T.rolling - surf.drag);
  tun.yaw = yawMag;
  tun.gripKeep = startSurface === 'road' ? T.gripKeepRoad : startSurface === 'kerb' ? T.gripKeepKerb : T.gripKeepGrass;
  tun.driftKeep = tun.gripKeep;

  const vin = scratchInput;
  vin.steer = car.steer > 0 ? 1 : car.steer < 0 ? -1 : 0;
  vin.throttle = throttle;
  vin.brake = brake;

  const vs = scratchVehicle;
  vs.x = car.x; vs.z = car.z; vs.heading = car.heading; vs.vx = car.vx; vs.vz = car.vz;
  vs.speed = car.speed; vs.steer = vin.steer;
  const vx0 = car.vx, vz0 = car.vz;
  const out = stepVehicle(vs, vin, tun, dt, scratchStep, surf.limit);
  car.x = vs.x; car.z = vs.z; car.heading = vs.heading; car.vx = vs.vx; car.vz = vs.vz;

  fx = Math.sin(car.heading); fz = Math.cos(car.heading);
  let vf = vs.speed;
  // Brakes stop a forward-rolling car; they only drive it backward once it was stopped.
  if (!wantsReverse && vfStart >= -0.05 && vf < 0) {
    car.vx -= fx * vf; car.vz -= fz * vf;
    car.x -= fx * vf * dt; car.z -= fz * vf * dt;
    vf = 0;
  }
  // Lateral accel measured from the velocity change (tire force only, before barriers). Left = (cos h, -sin h).
  const lx = Math.cos(car.heading), lz = -Math.sin(car.heading);
  car.latAccel = ((car.vx - vx0) * lx + (car.vz - vz0) * lz) / dt;
  car.accel = (vf - vfStart) / dt;
  car.yawRate = out.yawRate;
  car.slip = Math.hypot(out.slip, frontScrub);

  // --- barriers ---
  writeProjection(car, track);
  if (resolveBarrier(car, track) > 0) vf = car.vx * fx + car.vz * fz;
  car.speed = vf;

  const surface = surfaceOf(car.trackLat, track);
  car.surface = surface;
  car.offTrack = surface === 'grass';

  updateGearbox(car, throttle);
  car.wheelSpin = (car.wheelSpin + (vf / CAR_DIMS.wheelRadiusRear) * dt) % (Math.PI * 2);
}

/**
 * Barriers are half-planes at |lat| = track.barrierOffset each side. Keeps the car center within
 * barrierOffset - CAR_DIMS.width/2: pushes out along the nearest sample's normal (lat only, no motion
 * along the tangent), reflects the normal velocity with barrierRestitution and scrubs speed.
 * Expects car.trackIndex/trackS/trackLat to be current; rewrites them. Sets and returns car.impact
 * (0 when no hit; a hit while already moving away still separates but reports 0).
 */
export function resolveBarrier(car: CarState, track: Track): number {
  const maxLat = track.barrierOffset - CAR_DIMS.width / 2;
  const absLat = Math.abs(car.trackLat);
  if (!(absLat > maxLat)) return 0;
  const sm = track.at(car.trackIndex);
  const side = car.trackLat > 0 ? -1 : 1; // wall normal points back toward the centerline
  const nx = sm.nx * side, nz = sm.nz * side;
  const into = Math.max(0, -(car.vx * nx + car.vz * nz));
  const keep = Math.max(T.barrierKeepMin, 1 - T.barrierScrub * into);
  const impact = bounceOffWall(car, nx, nz, absLat - maxLat, T.barrierRestitution, keep);
  writeProjection(car, track);
  // Nearest sample can change after the push on tight corners: correct the small residual once more.
  const resid = Math.abs(car.trackLat) - maxLat;
  if (resid > 0) {
    const s2 = track.at(car.trackIndex);
    const side2 = car.trackLat > 0 ? -1 : 1;
    car.x += s2.nx * side2 * resid;
    car.z += s2.nz * side2 * resid;
    writeProjection(car, track);
  }
  if (impact > car.impact) car.impact = impact;
  return impact;
}

/**
 * Car-to-car contacts. Each car is two circles (front/rear at +-contactOffset along heading, radius
 * CAR_DIMS.collisionRadius). Overlaps are split equally (equal mass) and the approaching normal velocity
 * exchanges an impulse with contactRestitution. Raises `impact` on both cars to the closing speed.
 * Pair order is the array order, so results are deterministic.
 */
export function resolveCarContacts(cars: CarState[]): void {
  const r = CAR_DIMS.collisionRadius;
  const off = T.contactOffset;
  const reach = 2 * (off + r);
  const e = T.contactRestitution;
  for (let it = 0; it < T.contactIterations; it++) {
    for (let i = 0; i < cars.length; i++) {
      const a = cars[i];
      for (let j = i + 1; j < cars.length; j++) {
        const b = cars[j];
        const cdx = a.x - b.x, cdz = a.z - b.z;
        if (cdx * cdx + cdz * cdz > reach * reach) continue;
        // Deepest of the four circle pairs.
        const afx = Math.sin(a.heading) * off, afz = Math.cos(a.heading) * off;
        const bfx = Math.sin(b.heading) * off, bfz = Math.cos(b.heading) * off;
        let best = 0, nx = 0, nz = 0;
        for (let sa = -1; sa <= 1; sa += 2) {
          for (let sb = -1; sb <= 1; sb += 2) {
            const dx = a.x + afx * sa - (b.x + bfx * sb);
            const dz = a.z + afz * sa - (b.z + bfz * sb);
            const d = Math.hypot(dx, dz);
            const pen = 2 * r - d;
            if (pen > best) {
              best = pen;
              if (d > 1e-6) { nx = dx / d; nz = dz / d; }
              else {
                const cd = Math.hypot(cdx, cdz);
                if (cd > 1e-6) { nx = cdx / cd; nz = cdz / cd; } else { nx = 1; nz = 0; }
              }
            }
          }
        }
        if (best <= 0) continue;
        // Separate: half each, along the normal from b to a.
        const h = best * 0.5;
        a.x += nx * h; a.z += nz * h;
        b.x -= nx * h; b.z -= nz * h;
        const vn = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz;
        if (vn < 0) {
          const jn = (-(1 + e) * vn) / 2;
          a.vx += nx * jn; a.vz += nz * jn;
          b.vx -= nx * jn; b.vz -= nz * jn;
          const imp = -vn;
          if (imp > a.impact) a.impact = imp;
          if (imp > b.impact) b.impact = imp;
          a.speed = a.vx * Math.sin(a.heading) + a.vz * Math.cos(a.heading);
          b.speed = b.vx * Math.sin(b.heading) + b.vz * Math.cos(b.heading);
        }
      }
    }
  }
}

/** Places the car on the centerline at car.trackIndex, facing the race direction, at rest. */
export function resetCarToTrack(car: CarState, track: Track): void {
  const sm = track.at(car.trackIndex);
  car.trackIndex = ((car.trackIndex % track.samples.length) + track.samples.length) % track.samples.length;
  car.x = sm.x;
  car.z = sm.z;
  car.heading = sm.heading;
  car.vx = 0; car.vz = 0; car.speed = 0;
  car.steer = 0; car.throttle = 0; car.brake = 0;
  car.rpm = T.idleRpm; car.gear = 1;
  car.slip = 0; car.accel = 0; car.latAccel = 0; car.yawRate = 0;
  car.impact = 0;
  car.trackS = sm.s;
  car.trackLat = 0;
  car.surface = 'road';
  car.offTrack = false;
}
