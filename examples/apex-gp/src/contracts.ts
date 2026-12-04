/**
 * Game Contracts: shared facts every system codes against. Owned by the Director.
 * Units: meters, seconds, radians. +Y up, +Z forward, ground plane XZ (flat track, y = 0).
 * heading = atan2(forward.x, forward.z). At heading 0 the car faces +Z and +X is on the driver's LEFT.
 * Positive steer turns LEFT (raises heading). This matches src/kit/vehicle/handling.
 * Update order per 60 Hz tick: input -> AI -> sim.stepCar (each car) -> sim.resolveCollisions -> race.step.
 * Only src/sim writes car position/velocity. Only src/race writes the race fields of CarState.
 * This file must not import three.
 */

export const SIM_HZ = 60;
export const DT = 1 / SIM_HZ;
export const MAX_STEPS_PER_FRAME = 5;
export const TOTAL_LAPS = 3;
export const NUM_CARS = 8;
export const COUNTDOWN_SECONDS = 5; // five red lights, one per second, then lights out

/** Race car dimensions (m). Car origin: ground level, centered between axles laterally and longitudinally. */
export const CAR_DIMS = {
  length: 5.6,
  width: 2.0,
  height: 0.95,
  wheelbase: 3.6,
  trackFront: 1.6,
  trackRear: 1.55,
  wheelRadiusFront: 0.33,
  wheelRadiusRear: 0.34,
  /** Collision circle radius used for car-to-car contact (two circles, front and rear, at +-1.3 m). */
  collisionRadius: 1.05,
} as const;

/** Driver eye in car-local space (+Z forward, +Y up, +X left). Cockpit camera mounts here. */
export const COCKPIT_EYE = { x: 0, y: 0.92, z: -0.35 } as const;

/**
 * Tire limits shared by the sim (must honor them on asphalt) and the AI (plans speeds with them).
 * Downforce makes grip grow with speed squared. m/s^2.
 */
export function lateralGripLimit(speed: number): number {
  return Math.min(56, 27 + 0.006 * speed * speed);
}
export function brakingDecelLimit(speed: number): number {
  return Math.min(48, 20 + 0.0045 * speed * speed);
}
/** Approximate top speed on asphalt (m/s), about 330 km/h. */
export const TOP_SPEED = 92;

/** Per-tick driver controls. steer -1..1 (positive = LEFT), throttle/brake 0..1. */
export interface DriveInput {
  steer: number;
  throttle: number;
  brake: number;
}

/** Edge-triggered UI/game buttons sampled once per frame by src/input. */
export interface UiButtons {
  cameraNext: boolean;
  reset: boolean;
  pause: boolean;
  start: boolean; // Enter / Space / gamepad A / tap on start screen
  lookBack: boolean; // held
  mute: boolean; // M key toggles audio
}

export type CameraMode = 'chase' | 'cockpit' | 'thirdPerson';
export const CAMERA_MODES: readonly CameraMode[] = ['chase', 'cockpit', 'thirdPerson'];

export interface CarLivery {
  name: string; // driver short name, e.g. "VER"
  team: string;
  primary: number; // 0xRRGGBB
  secondary: number;
  number: number;
}

export const LIVERIES: readonly CarLivery[] = [
  { name: 'YOU', team: 'Apex Racing', primary: 0xd81e2a, secondary: 0xffffff, number: 9 },
  { name: 'BRK', team: 'Silver Peak', primary: 0x9aa5b1, secondary: 0x00d2be, number: 12 },
  { name: 'CRV', team: 'Volt Blue', primary: 0x1e3cff, secondary: 0xffd400, number: 17 },
  { name: 'DNX', team: 'Orange Ridge', primary: 0xff8000, secondary: 0x1a1a1a, number: 31 },
  { name: 'EMB', team: 'Emerald', primary: 0x00694a, secondary: 0xc8f000, number: 40 },
  { name: 'FOX', team: 'Azure', primary: 0x2a7fff, secondary: 0xffffff, number: 52 },
  { name: 'GRN', team: 'Shadow', primary: 0x222222, secondary: 0xe10600, number: 61 },
  { name: 'HVN', team: 'Sakura', primary: 0xf2f2f2, secondary: 0x2b4562, number: 66 },
];

export interface CarState {
  id: number;
  livery: CarLivery;
  isPlayer: boolean;

  // --- physics, written only by src/sim ---
  x: number;
  z: number;
  heading: number;
  vx: number;
  vz: number;
  /** Forward speed m/s (negative reversing). */
  speed: number;
  /** Smoothed steer -1..1, positive left. Car model uses it for front wheel angle. */
  steer: number;
  throttle: number; // last applied 0..1
  brake: number; // last applied 0..1
  rpm: number; // 4000..13000 typical
  gear: number; // 0 = reverse/neutral shown as N or R, 1..8
  /** Lateral slide speed m/s. Smoke/skids from ~3. */
  slip: number;
  /** Longitudinal accel m/s^2 this tick. */
  accel: number;
  /** Lateral accel m/s^2, positive turning left. */
  latAccel: number;
  yawRate: number;
  /** True when the car center is beyond the road edge + kerb. */
  offTrack: boolean;
  /** Surface under the car: 'road' | 'kerb' | 'grass'. */
  surface: 'road' | 'kerb' | 'grass';
  /** Impact speed of a barrier or car contact this tick (m/s), 0 when none. */
  impact: number;
  /** Accumulated wheel rotation angle (rad) for visuals. */
  wheelSpin: number;

  // --- track projection, written by src/sim each tick ---
  /** Index of nearest centerline sample. */
  trackIndex: number;
  /** Distance along centerline 0..track.length. */
  trackS: number;
  /** Signed lateral offset from centerline (m), positive = LEFT of travel direction. */
  trackLat: number;

  // --- race, written only by src/race ---
  lap: number; // laps completed
  nextCheckpoint: number; // index into track.checkpoints
  lapStartTime: number; // race clock at start of current lap
  lastLapTime: number; // 0 if none
  bestLapTime: number; // 0 if none
  /** Total race distance: lap * track.length + distance into current lap (monotonic while driving forward). */
  raceDistance: number;
  position: number; // 1-based
  finished: boolean;
  finishTime: number;
  /** Gap to leader in seconds (estimated), 0 for leader. */
  gapToLeader: number;
}

export type RacePhase = 'menu' | 'countdown' | 'racing' | 'finished';

export type RaceEvent =
  | { type: 'light'; count: number } // 1..5 red lights on
  | { type: 'go' }
  | { type: 'checkpoint'; carId: number; index: number; split: number }
  | { type: 'lap'; carId: number; lap: number; lapTime: number; best: boolean; personalBest: boolean }
  | { type: 'finish'; carId: number; position: number; time: number }
  | { type: 'hit'; carId: number; power: number } // power 0..1
  | { type: 'wrongWay'; carId: number };

export interface RaceState {
  phase: RacePhase;
  /** Race clock seconds since lights out (0 before). */
  time: number;
  /** Seconds since countdown began. */
  countdownTime: number;
  /** Red lights currently lit 0..5. After go: 0. */
  lights: number;
  laps: number;
  cars: CarState[];
  /** Cars sorted by position (index 0 = leader). */
  order: CarState[];
  /** Overall fastest lap of the race so far. */
  fastestLap: { carId: number; time: number } | null;
  /** Events emitted during the most recent step; cleared at the start of each race.step. */
  events: RaceEvent[];
  /** Player is driving the wrong way (for HUD). */
  playerWrongWay: boolean;
}

export function createCarState(id: number, livery: CarLivery, isPlayer: boolean, x: number, z: number, heading: number): CarState {
  return {
    id, livery, isPlayer,
    x, z, heading, vx: 0, vz: 0, speed: 0, steer: 0, throttle: 0, brake: 0,
    rpm: 4000, gear: 1, slip: 0, accel: 0, latAccel: 0, yawRate: 0,
    offTrack: false, surface: 'road', impact: 0, wheelSpin: 0,
    trackIndex: 0, trackS: 0, trackLat: 0,
    lap: 0, nextCheckpoint: 0, lapStartTime: 0, lastLapTime: 0, bestLapTime: 0,
    raceDistance: 0, position: id + 1, finished: false, finishTime: 0, gapToLeader: 0,
  };
}
