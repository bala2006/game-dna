/**
 * Race simulation: plain data stepped at the contract rate. Update order per tick follows
 * `CONTRACTS.simulation.order`: input, vehicle, barriers, race. No three.js objects, no DOM, no
 * clocks, no randomness, so the same track and inputs give the same race in Node and the browser.
 */
import { CONTRACTS, COUNTDOWN_TICKS, DT, LAPS } from './contracts.js';
import { createEventQueue, type EventQueue } from './kit/events.js';
import { createStateMachine, type StateMachine } from './kit/fsm.js';
import {
  bounceOffWall, createVehicleState, createVehicleStep, stepVehicle,
  type VehicleInput, type VehicleState, type VehicleStep, type VehicleTuning,
} from './kit/handling.js';
import { clamp, wrapAngle } from './kit/random.js';
import type { PathHit } from './kit/world.js';
import { arcDelta, BARRIER, ROAD_HALF, tangentHeading, type Track } from './track.js';

/** Handling tuning: an arcade coupe (0-100 km/h in about 2.2 s, top speed 187 km/h). */
export const TUNE: VehicleTuning = {
  top: 52, accel: 14, accelFade: 0.35, reverseThrottle: 2.5,
  brake: 38, reverseAccel: 9, reverseTop: 12, coast: 4, pedalDeadzone: 0.05, overspeedBleed: 2.5,
  steerRate: 7, yaw: 2.1, yawSpeed: 8, yawFade: 0.62, driftYaw: 1.45,
  gripKeep: 0.32, gripGain: 0.25, driftKeep: 0.93,
};
/** Speed limit on the grass between the road edge and the barrier, m/s. With full throttle the car settles near 21 m/s (40 percent of top speed). */
export const OFFROAD_LIMIT = 16;
/** Barrier response: share of the speed into the barrier reflected, and share of all speed kept. */
export const BARRIER_RESTITUTION = 0.3;
export const BARRIER_KEEP = 0.88;
/** Impacts below this speed into the barrier raise no `hit` event, m/s. */
export const HIT_MIN = 2;
/** Impact speed that counts as a full-power hit, m/s. */
export const HIT_FULL = 18;
export const CAR_HALF_LENGTH = CONTRACTS.spatial.scales.carLength / 2;
export const CAR_HALF_WIDTH = CONTRACTS.spatial.scales.carWidth / 2;

export type Phase = 'countdown' | 'racing' | 'finished';
type FlowEvent = 'go' | 'finish' | 'reset';

/** Event payloads. Names come from `CONTRACTS.events`. */
export interface RaceEvents {
  countdown: { value: number };
  go: { tick: number };
  checkpoint: { index: number; lap: number };
  lap: { lap: number; ticks: number; best: boolean };
  finish: { totalTicks: number; bestTicks: number };
  hit: { power: number; speed: number; side: number };
  reset: { tick: number };
  notice: { text: string };
}

/** Driver controls for one tick. `steer` is -1 to 1, positive to the left. */
export interface Controls { steer: number; throttle: number; brake: number; drift: boolean }
export const NO_CONTROLS: Readonly<Controls> = Object.freeze({ steer: 0, throttle: 0, brake: 0, drift: false });

export interface Car extends VehicleState {
  prevX: number;
  prevZ: number;
  prevHeading: number;
  /** Arc position along the centerline, 0 to track length. */
  s: number;
  /** Signed distance from the centerline, positive to the left. */
  lateral: number;
  offroad: boolean;
}

export interface RaceState {
  lapsCompleted: number;
  /** Next checkpoint to pass: 0 or 1, then 2 when the finish line is armed. */
  nextCheckpoint: number;
  lapTicks: number;
  totalTicks: number;
  lapTimes: number[];
  bestTicks: number | null;
  wrongWayTicks: number;
  hits: number;
}

export interface BarrierContact {
  /** Speed into the barrier before the bounce, m/s; 0 when not touching. */
  impact: number;
  hit: PathHit;
  /** Signed distance from the centerline after the push, positive left. */
  lateral: number;
  pushed: boolean;
  /** +1 left barrier, -1 right barrier, 0 none. */
  side: number;
}

/**
 * Keeps the car inside the barriers: measures how far the car's footprint reaches across the track
 * at its current heading, pushes it back along the normal toward the centerline (never along the
 * track), reflects the speed into the barrier and scales the rest by `BARRIER_KEEP`.
 */
export function resolveBarrier(track: Track, car: VehicleState): BarrierContact {
  const hit = track.index.nearest(car.x, car.z);
  const n = track.points.length, a = track.points[hit.index], b = track.points[(hit.index + 1) % n];
  if (!a || !b) return { impact: 0, hit, lateral: 0, pushed: false, side: 0 };
  const tx = b.x - a.x, tz = b.z - a.z, tl = Math.hypot(tx, tz) || 1;
  const cx = a.x + tx * hit.t, cz = a.z + tz * hit.t;
  const dx = car.x - cx, dz = car.z - cz, d = Math.hypot(dx, dz);
  const lateral = (dx * tz - dz * tx) / tl;
  const rel = car.heading - Math.atan2(tx, tz);
  const reach = CAR_HALF_LENGTH * Math.abs(Math.sin(rel)) + CAR_HALF_WIDTH * Math.abs(Math.cos(rel));
  const limit = BARRIER - reach;
  if (d <= limit || d === 0) return { impact: 0, hit, lateral, pushed: false, side: 0 };
  const impact = bounceOffWall(car, -dx / d, -dz / d, d - limit, BARRIER_RESTITUTION, BARRIER_KEEP);
  // A hard hit swings the nose toward the barrier's line (or its reverse), so the car glances off
  // instead of staying pointed into the rail. This only ever shrinks the footprint's reach.
  let dh = wrapAngle(Math.atan2(tx, tz) - car.heading);
  if (Math.abs(dh) > Math.PI / 2) dh = wrapAngle(dh + Math.PI);
  car.heading += dh * 0.35 * clamp(impact / HIT_FULL, 0, 1);
  // The footprint's reach peaks near 67 degrees, so the swing can widen it: clear that too.
  const rel2 = car.heading - Math.atan2(tx, tz);
  const limit2 = BARRIER - (CAR_HALF_LENGTH * Math.abs(Math.sin(rel2)) + CAR_HALF_WIDTH * Math.abs(Math.cos(rel2)));
  if (limit2 < limit) { car.x -= (dx / d) * (limit - limit2); car.z -= (dz / d) * (limit - limit2); }
  car.speed = car.vx * Math.sin(car.heading) + car.vz * Math.cos(car.heading);
  const side = Math.sign(lateral) || 1;
  return { impact, hit, lateral: side * Math.min(limit, limit2), pushed: true, side };
}

/** Hit power 0..1 from impact speed. */
export const hitPower = (impact: number): number => clamp((impact - HIT_MIN) / (HIT_FULL - HIT_MIN), 0, 1);

const crossedForward = (track: Track, from: number, ds: number, at: number) => { const r = arcDelta(track, from, at); return ds > 0 && r > 0 && r <= ds; };
const crossedBackward = (track: Track, from: number, ds: number, at: number) => { const r = arcDelta(track, from, at); return ds < 0 && r <= 0 && r > ds; };

export class RaceSim {
  readonly laps: number;
  readonly events: EventQueue<RaceEvents>;
  readonly flow: StateMachine<Phase, FlowEvent>;
  /** Per-tick handling readout: slip, accel, yaw rate, lateral acceleration. */
  readonly motion: VehicleStep = createVehicleStep();
  car!: Car;
  race!: RaceState;
  /** Input applied in the last tick, after phase rules. */
  input: VehicleInput = { ...NO_CONTROLS };
  /** Last barrier contact. */
  contact: BarrierContact | null = null;
  /** Best lap on this track across restarts, in ticks. */
  sessionBest: number | null = null;
  /** Ticks stepped since construction (event stamps). */
  tick = 0;

  constructor(readonly track: Track, { laps = LAPS } = {}) {
    this.laps = laps;
    this.events = createEventQueue<RaceEvents>({ allowed: CONTRACTS.events, capacity: 4096 });
    this.flow = createStateMachine<Phase, FlowEvent>({
      initial: 'countdown',
      transitions: {
        countdown: { go: 'racing', reset: 'countdown' },
        racing: { finish: 'finished', reset: 'countdown' },
        finished: { reset: 'countdown' },
      },
    });
    this.reset();
  }

  get phase(): Phase { return this.flow.state; }
  /** Current lap, 1-based, capped at the lap count. */
  get lap(): number { return Math.min(this.laps, this.race.lapsCompleted + 1); }
  get speedKmh(): number { return Math.abs(this.car.speed) * 3.6; }
  /** Ticks left in the countdown (0 once racing). */
  get countdownTicks(): number { return this.phase === 'countdown' ? Math.max(0, COUNTDOWN_TICKS - this.flow.timeInState) : 0; }
  get wrongWay(): boolean { return this.race.wrongWayTicks > 45; }

  /** Back to the start grid with a fresh race and a new countdown. Keeps `sessionBest`. */
  reset(): void {
    const s = this.track.gridS, p = this.track.frames.at(s), h = tangentHeading(this.track, s);
    this.car = { ...createVehicleState(p.x, p.z, h), prevX: p.x, prevZ: p.z, prevHeading: h, s, lateral: 0, offroad: false };
    this.race = { lapsCompleted: 0, nextCheckpoint: 0, lapTicks: 0, totalTicks: 0, lapTimes: [], bestTicks: null, wrongWayTicks: 0, hits: 0 };
    this.input = { ...NO_CONTROLS };
    this.contact = null;
    Object.assign(this.motion, createVehicleStep());
    this.flow.reset('countdown');
    this.events.clear();
    this.events.tick = this.tick;
    this.events.emit('reset', { tick: this.tick });
  }

  /** Setup helper for tests and the dev hook: puts the car at arc `s`, `side` meters left, moving at `speed`. */
  place(s: number, side = 0, speed = 0, headingOffset = 0): void {
    const L = this.track.length, arc = ((s % L) + L) % L, p = this.track.frames.at(arc, -side);
    const h = tangentHeading(this.track, arc) + headingOffset;
    Object.assign(this.car, { x: p.x, z: p.z, prevX: p.x, prevZ: p.z, heading: h, prevHeading: h, s: arc, steer: 0,
      vx: Math.sin(h) * speed, vz: Math.cos(h) * speed, speed });
  }

  /** One fixed tick. */
  step(controls: Controls): void {
    this.tick++;
    this.events.tick = this.tick;
    const car = this.car, race = this.race;
    car.prevX = car.x;
    car.prevZ = car.z;
    car.prevHeading = car.heading;

    // input: phase rules decide what reaches the car.
    const input = this.input;
    if (this.phase === 'countdown') {
      const t = this.flow.timeInState;
      if (t % 60 === 0 && t < COUNTDOWN_TICKS) this.events.emit('countdown', { value: Math.round((COUNTDOWN_TICKS - t) / 60) });
      this.flow.tick();
      Object.assign(input, NO_CONTROLS);
      if (this.flow.timeInState >= COUNTDOWN_TICKS && this.flow.send('go')) this.events.emit('go', { tick: this.tick });
    } else if (this.phase === 'racing') {
      this.flow.tick();
      input.steer = clamp(controls.steer, -1, 1);
      input.throttle = clamp(controls.throttle, 0, 1);
      input.brake = clamp(controls.brake, 0, 1);
      input.drift = controls.drift;
      race.lapTicks++;
      race.totalTicks++;
    } else {
      this.flow.tick();
      input.steer = clamp(controls.steer, -1, 1);
      input.throttle = 0;
      input.brake = 0.35;
      input.drift = false;
    }

    // vehicle: the only writer of car motion.
    car.offroad = Math.abs(car.lateral) > ROAD_HALF + 0.4;
    stepVehicle(car, input, TUNE, DT, this.motion, car.offroad ? OFFROAD_LIMIT : TUNE.top);
    if (this.phase === 'countdown') { car.vx = car.vz = car.speed = 0; car.x = car.prevX; car.z = car.prevZ; car.heading = car.prevHeading; }

    // barriers
    const contact = resolveBarrier(this.track, car);
    this.contact = contact;
    car.lateral = contact.lateral;
    if (contact.impact > HIT_MIN) {
      race.hits++;
      this.events.emit('hit', { power: hitPower(contact.impact), speed: contact.impact, side: contact.side });
    }

    // race: progress, checkpoints in order, laps.
    const sPrev = car.s, sNow = this.track.progress(contact.hit), ds = arcDelta(this.track, sPrev, sNow);
    car.s = sNow;
    if (this.phase !== 'racing') return;
    race.wrongWayTicks = ds / DT < -2 ? race.wrongWayTicks + 1 : 0;
    const [c0, c1] = this.track.checkpoints;
    for (const [k, at] of [[0, c0], [1, c1]] as const) {
      if (crossedForward(this.track, sPrev, ds, at) && race.nextCheckpoint === k) {
        race.nextCheckpoint = k + 1;
        this.events.emit('checkpoint', { index: k, lap: this.lap });
      } else if (crossedBackward(this.track, sPrev, ds, at) && race.nextCheckpoint === k + 1) {
        race.nextCheckpoint = k;
      }
    }
    if (crossedForward(this.track, sPrev, ds, 0) && race.nextCheckpoint === 2) this.completeLap();
  }

  private completeLap(): void {
    const race = this.race, ticks = race.lapTicks;
    const best = race.bestTicks === null || ticks < race.bestTicks;
    if (best) race.bestTicks = ticks;
    if (this.sessionBest === null || ticks < this.sessionBest) this.sessionBest = ticks;
    race.lapTimes.push(ticks);
    race.lapsCompleted++;
    race.lapTicks = 0;
    race.nextCheckpoint = 0;
    this.events.emit('lap', { lap: race.lapsCompleted, ticks, best });
    if (race.lapsCompleted >= this.laps && this.flow.send('finish')) {
      this.events.emit('finish', { totalTicks: race.totalTicks, bestTicks: race.bestTicks ?? ticks });
    }
  }

  /** Removes and returns pending events. */
  drainEvents() { return this.events.drain(); }
}
