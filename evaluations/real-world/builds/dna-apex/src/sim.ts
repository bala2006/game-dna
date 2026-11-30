/**
 * Race rules at the contract rate. Pure: no three.js, no DOM, no clocks, no Math.random.
 * One tick runs input, vehicle, barriers, race, in the order the contract lists.
 *
 * Protected rules (each has a test in tests/sim.test.ts):
 * - CD-01  Input is ignored during the 3 s countdown; the car does not move.
 * - LAP-01 A lap counts only after every checkpoint is crossed forward, in order, then the line.
 * - LAP-02 Crossing the line backwards, or skipping a checkpoint, never advances the lap.
 * - WALL-01 The car never ends a tick past a barrier, and a barrier push never moves it forward.
 * - TIME-01 Lap times are whole ticks, sum to the race time, and the best lap is their minimum.
 * - FIN-01 After the third lap the phase is `finished` and times no longer change.
 * - RST-01 restart() gives the same state as a fresh race on the same track.
 */
import { createEventQueue, type EventQueue } from './kit/events.js';
import { createStateMachine, type StateMachine } from './kit/fsm.js';
import { bounceOffWall, createVehicleState, createVehicleStep, stepVehicle, type VehicleState, type VehicleStep, type VehicleTuning } from './kit/handling.js';
import { clamp, smoothstep } from './kit/random.js';
import { CONTRACTS, DT, ticks } from './contracts.js';
import type { Track } from './track.js';
import { CAR, RACE } from './tuning.js';

export type Phase = 'countdown' | 'racing' | 'finished';
type FlowEvent = 'go' | 'finish';

/** One tick of driver input. `steer` is -1 to 1 with positive to the left, as `stepVehicle` reads it. */
export interface DriveInput { steer: number; throttle: number; brake: number; drift: boolean }
export const NO_INPUT: Readonly<DriveInput> = Object.freeze({ steer: 0, throttle: 0, brake: 0, drift: false });

export interface RaceEvents {
  /** A countdown beat: 3, 2, 1. */
  countdown: { n: number };
  go: { tick: number };
  checkpoint: { index: number; lap: number; splitTicks: number };
  lap: { lap: number; lapTicks: number; best: boolean };
  finish: { raceTicks: number; bestLapTicks: number };
  /** Barrier contact; power 0 to 1 from the impact speed. */
  hit: { power: number; speed: number; x: number; z: number };
}

export const COUNTDOWN_TICKS = ticks(RACE.countdownMs);
const WRONG_WAY_TICKS = ticks(RACE.wrongWayMs);

export class RaceSim {
  readonly track: Track;
  readonly tuning: VehicleTuning;
  readonly events: EventQueue<RaceEvents>;
  readonly flow: StateMachine<Phase, FlowEvent>;
  car: VehicleState = createVehicleState();
  /** Car pose before the last tick, for render interpolation. */
  prev = { x: 0, z: 0, heading: 0 };
  /** Outputs of the last vehicle step (slip, accelerations) for effects and sound. */
  readonly out: VehicleStep = createVehicleStep();
  /** Last input the vehicle actually received, after phase rules. */
  applied: DriveInput = { ...NO_INPUT };
  tick = 0;
  /** Ticks since GO (frozen at the finish). */
  raceTicks = 0;
  /** Tick at which GO happened. */
  raceStartTick = 0;
  /** Unsigned distance from the centerline at the end of the last tick. */
  distance = 0;
  lap = 1;
  lapStartTick = 0;
  lapTimes: number[] = [];
  bestLapTicks: number | null = null;
  nextCheckpoint = 1;
  /** Distance along the track at the end of the last tick. */
  progress = 0;
  /** Signed distance from the centerline at the end of the last tick. */
  side = 0;
  offroad = false;
  wrongWay = false;
  private wrongWayTicks = 0;
  /** Impact speed of the last barrier contact, 0 when none this tick. */
  impact = 0;
  /** Car position after the vehicle step and before barrier contact, this tick. */
  readonly beforeContact = { x: 0, z: 0 };

  constructor(track: Track, tuning: VehicleTuning = CAR) {
    this.track = track;
    this.tuning = tuning;
    this.events = createEventQueue<RaceEvents>({ allowed: CONTRACTS.events, capacity: 256 });
    this.flow = createStateMachine<Phase, FlowEvent>({
      initial: 'countdown',
      transitions: { countdown: { go: 'racing' }, racing: { finish: 'finished' } },
    });
    this.reset();
  }

  get phase(): Phase { return this.flow.state; }

  /** Rebuilds every field for a fresh race on the same track. */
  reset(): void {
    const { start } = this.track;
    this.car = createVehicleState(start.x, start.z, start.heading);
    this.prev = { x: start.x, z: start.z, heading: start.heading };
    Object.assign(this.out, createVehicleStep());
    this.applied = { ...NO_INPUT };
    this.tick = 0;
    this.raceTicks = 0;
    this.raceStartTick = 0;
    this.lap = 1;
    this.lapStartTick = 0;
    this.lapTimes = [];
    this.bestLapTicks = null;
    this.nextCheckpoint = 1;
    const p = this.track.progress(start.x, start.z);
    this.progress = p.s;
    this.side = p.side;
    this.distance = p.distance;
    this.offroad = false;
    this.wrongWay = false;
    this.wrongWayTicks = 0;
    this.impact = 0;
    this.flow.reset('countdown');
    this.events.clear();
    this.events.tick = 0;
  }

  /** Advances the race by one fixed tick. */
  step(input: DriveInput): void {
    const { car, track } = this;
    this.events.tick = this.tick;
    this.prev.x = car.x;
    this.prev.z = car.z;
    this.prev.heading = car.heading;
    this.impact = 0;

    // input: phase rules decide what reaches the car.
    const phase = this.flow.state;
    if (phase === 'countdown') {
      const t = this.flow.timeInState;
      if (t % 60 === 0 && t < COUNTDOWN_TICKS) this.events.emit('countdown', { n: Math.round((COUNTDOWN_TICKS - t) / 60) });
      this.applied = { ...NO_INPUT };
    } else if (phase === 'racing') {
      this.applied = {
        steer: clamp(Number.isFinite(input.steer) ? input.steer : 0, -1, 1),
        throttle: clamp(Number.isFinite(input.throttle) ? input.throttle : 0, 0, 1),
        brake: clamp(Number.isFinite(input.brake) ? input.brake : 0, 0, 1),
        drift: input.drift === true,
      };
    } else {
      this.applied = { steer: 0, throttle: 0, brake: car.speed > 1 ? RACE.finishBrake : 0, drift: false };
    }

    // vehicle: the car is held on the grid during the countdown.
    if (phase !== 'countdown') {
      const fx = Math.sin(car.heading), fz = Math.cos(car.heading);
      const grade = (track.elevation(car.x + fx * 1.5, car.z + fz * 1.5) - track.elevation(car.x - fx * 1.5, car.z - fz * 1.5)) / 3;
      // A stopped car is held by its tires, so slopes act only once it rolls.
      const pull = -9.81 * RACE.slopeGravity * clamp(grade, -0.3, 0.3) * smoothstep(0.3, 2, Math.abs(car.speed)) * DT;
      car.vx += fx * pull;
      car.vz += fz * pull;
      this.offroad = this.distance > track.roadHalf + track.curb;
      stepVehicle(car, this.applied, this.tuning, DT, this.out, this.offroad ? RACE.offroadLimit : this.tuning.top);
    }

    // barriers: push back inside along the normal toward the centerline.
    this.beforeContact.x = car.x;
    this.beforeContact.z = car.z;
    let p = track.progress(car.x, car.z);
    const limit = track.barrier - CONTRACTS.spatial.scales.carWidth / 2;
    if (p.distance > limit) {
      const sign = p.side >= 0 ? 1 : -1;
      // Unit normal pointing from the barrier back toward the centerline.
      const nx = sign * p.tz, nz = -sign * p.tx;
      this.impact = bounceOffWall(car, nx, nz, p.distance - limit, RACE.wallRestitution, RACE.wallKeep);
      car.speed = car.vx * Math.sin(car.heading) + car.vz * Math.cos(car.heading);
      if (this.impact > RACE.hitMin) {
        const power = clamp((this.impact - RACE.hitMin) / (RACE.hitFull - RACE.hitMin), 0, 1);
        this.events.emit('hit', { power, speed: this.impact, x: car.x, z: car.z });
      }
      p = track.progress(car.x, car.z);
    }

    // race: checkpoints, laps and the flow.
    this.raceRules(p.s);
    this.side = p.side;
    this.distance = p.distance;
    const along = car.vx * p.tx + car.vz * p.tz;
    this.wrongWayTicks = this.flow.state === 'racing' && along < -RACE.wrongWaySpeed ? this.wrongWayTicks + 1 : 0;
    this.wrongWay = this.wrongWayTicks >= WRONG_WAY_TICKS;

    const now = this.tick + 1;
    if (this.flow.state === 'countdown' && this.flow.timeInState + 1 >= COUNTDOWN_TICKS) {
      this.flow.send('go');
      this.raceStartTick = now;
      this.lapStartTick = now;
      this.events.emit('go', { tick: now });
    } else {
      this.flow.tick();
    }
    if (this.flow.state === 'racing') this.raceTicks = now - this.raceStartTick;
    this.tick = now;
  }

  private raceRules(s: number): void {
    const L = this.track.length, prev = this.progress;
    this.progress = s;
    if (this.flow.state !== 'racing') return;
    let ds = s - prev;
    if (ds > L / 2) ds -= L;
    if (ds < -L / 2) ds += L;
    if (!(ds > 0)) return;
    // Forward motion from prev to prev + ds: does it cross the next checkpoint?
    const target = this.track.checkpoints[this.nextCheckpoint] ?? 0;
    let ahead = target - prev;
    if (ahead <= 0) ahead += L;
    if (ahead > ds) return;
    const now = this.tick + 1;
    if (this.nextCheckpoint !== 0) {
      this.events.emit('checkpoint', { index: this.nextCheckpoint, lap: this.lap, splitTicks: now - this.lapStartTick });
      this.nextCheckpoint = (this.nextCheckpoint + 1) % this.track.checkpoints.length;
      return;
    }
    const lapTicks = now - this.lapStartTick;
    const best = this.bestLapTicks === null || lapTicks < this.bestLapTicks;
    this.lapTimes.push(lapTicks);
    if (best) this.bestLapTicks = lapTicks;
    this.events.emit('lap', { lap: this.lap, lapTicks, best });
    this.lapStartTick = now;
    this.nextCheckpoint = 1;
    if (this.lapTimes.length >= this.track.laps) {
      this.raceTicks = now - this.raceStartTick;
      this.flow.send('finish');
      this.events.emit('finish', { raceTicks: this.raceTicks, bestLapTicks: this.bestLapTicks ?? lapTicks });
    } else {
      this.lap++;
    }
  }

  /** Ticks into the current lap (frozen once finished). */
  get lapTicks(): number {
    if (this.flow.state === 'countdown') return 0;
    if (this.flow.state === 'finished') return this.lapTimes.at(-1) ?? 0;
    return this.tick - this.lapStartTick;
  }

  /** Forward speed in km/h, unsigned. */
  get speedKmh(): number { return Math.abs(this.car.speed) * 3.6; }

  /** Ticks left in the countdown, 0 once racing. */
  get countdownTicks(): number {
    return this.flow.state === 'countdown' ? Math.max(0, COUNTDOWN_TICKS - this.flow.timeInState) : 0;
  }

  /** Pending events without dispatching them (tests and recorders). */
  drainEvents() { return this.events.drain(); }

  /** Moves the car to a pose, for test setup only (the dev hook does not expose it). */
  place(x: number, z: number, heading: number, speed = 0): void {
    const fx = Math.sin(heading), fz = Math.cos(heading);
    Object.assign(this.car, { x, z, heading, vx: fx * speed, vz: fz * speed, speed, steer: 0 });
    this.prev = { x, z, heading };
    const p = this.track.progress(x, z);
    this.progress = p.s;
    this.side = p.side;
    this.distance = p.distance;
  }
}
