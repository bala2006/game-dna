/** The whole simulation: track + car + race rules, stepped at a fixed rate. No rendering here. */
import { createCar, forwardSpeed, speedKmh, stepCar, type CarState, type DriveInput } from './car';
import { lerpAngle, wrapAngle, wrapLoopDelta } from './math';
import {
  createRace,
  currentLap,
  updateRace,
  type Phase,
  type RaceEvent,
  type RaceState,
} from './race';
import {
  BARRIER_OFFSET,
  CURB_WIDTH,
  ROAD_HALF_WIDTH,
  generateTrack,
  pointAt,
  projectGlobal,
  projectLocal,
  surfaceHeight,
  type Track,
} from './track';

/** Physics rate. Rendering interpolates between steps, so 60 Hz and 144 Hz screens play the same. */
export const SIM_HZ = 120;
export const SIM_DT = 1 / SIM_HZ;
/** The car starts with its centre this far behind the start line. */
export const GRID_OFFSET = 4;
/** Half the car's width: the body touches the barrier at BARRIER_OFFSET. */
export const CAR_HALF_WIDTH = 0.95;
export const BARRIER_LIMIT = BARRIER_OFFSET - CAR_HALF_WIDTH;

export type GameEvent = RaceEvent | { type: 'hit'; strength: number } | { type: 'reset' };

export interface DevState {
  phase: Phase;
  lap: number;
  speed: number;
  car: [number, number];
  heading: number;
}

export interface Pose {
  x: number;
  y: number;
  z: number;
  heading: number;
}

export const NO_INPUT: DriveInput = { steer: 0, throttle: 0, brake: 0 };

export class Game {
  track!: Track;
  car!: CarState;
  race!: RaceState;
  /** Pose before the latest step, for render interpolation. */
  prev: Pose = { x: 0, y: 0, z: 0, heading: 0 };
  events: GameEvent[] = [];
  /** Seconds the car has been driving the wrong way. */
  wrongWay = 0;
  /** Last input, exposed for engine sound during the countdown. */
  lastInput: DriveInput = NO_INPUT;
  steps = 0;

  constructor(seed: string) {
    this.setSeed(seed);
  }

  get seed(): string {
    return this.track.seed;
  }

  setSeed(seed: string): void {
    this.track = generateTrack(seed);
    this.restart();
  }

  restart(): void {
    const start = pointAt(this.track, -GRID_OFFSET);
    const proj = projectGlobal(this.track, start.x, start.z);
    this.car = createCar(start.x, start.z, proj.height, start.heading, proj.index);
    this.race = createRace(this.track.length, -GRID_OFFSET);
    this.prev = { x: start.x, y: proj.height, z: start.z, heading: start.heading };
    this.wrongWay = 0;
    this.steps = 0;
    this.lastInput = NO_INPUT;
    this.events.push({ type: 'reset' }, { type: 'count', value: 3 });
  }

  get phase(): Phase {
    return this.race.phase;
  }

  /** One fixed physics step. */
  step(input: DriveInput, dt = SIM_DT): void {
    const car = this.car;
    const track = this.track;
    this.prev.x = car.x;
    this.prev.y = car.y;
    this.prev.z = car.z;
    this.prev.heading = car.heading;
    this.lastInput = input;
    this.steps++;

    const before = projectLocal(track, car.x, car.z, car.hint);
    const phase = this.race.phase;
    if (phase !== 'countdown') {
      const onRoad = Math.abs(before.lateral) <= ROAD_HALF_WIDTH + CURB_WIDTH;
      const alignment = Math.cos(car.heading) * before.tx + Math.sin(car.heading) * before.tz;
      const drive = phase === 'finished' ? { steer: input.steer * 0.3, throttle: 0, brake: 0.35 } : input;
      stepCar(car, drive, dt, { onRoad, grade: before.grade, alignment }, phase !== 'finished');
    }

    let after = projectLocal(track, car.x, car.z, before.index);
    // Crash barriers: keep the car inside, bounce it off softly and scrub some speed.
    if (Math.abs(after.lateral) > BARRIER_LIMIT) {
      const side = Math.sign(after.lateral);
      const nx = -after.tz * side;
      const nz = after.tx * side;
      const excess = Math.abs(after.lateral) - BARRIER_LIMIT;
      car.x -= nx * excess;
      car.z -= nz * excess;
      const vn = car.vx * nx + car.vz * nz;
      if (vn > 0) {
        car.vx -= nx * vn * 1.3;
        car.vz -= nz * vn * 1.3;
        // Speed loss grows with the impact; scraping along costs a little friction.
        const keep = Math.max(0.6, 1 - vn * 0.015) * Math.exp(-0.3 * dt);
        car.vx *= keep;
        car.vz *= keep;
        if (vn > 1.5) this.events.push({ type: 'hit', strength: Math.min(1, vn / 20) });
      }
      // Glance off: if the nose points into the wall, swing it parallel to the wall so the
      // car scrapes along instead of sticking to it.
      const noseIn = Math.cos(car.heading) * nx + Math.sin(car.heading) * nz;
      if (noseIn > 0) {
        const vt = car.vx * after.tx + car.vz * after.tz;
        const along = Math.atan2(after.tz, after.tx) + (vt < 0 ? Math.PI : 0);
        car.heading = wrapAngle(lerpAngle(car.heading, along, 1 - Math.exp(-12 * dt)));
      }
      after = projectLocal(track, car.x, car.z, after.index);
    }
    car.hint = after.index;
    car.y = surfaceHeight(after);

    const ds = wrapLoopDelta(after.s - before.s, track.length);
    // Wrong way: nose pointing backwards along the circuit while moving.
    const alongTrack = Math.cos(car.heading) * after.tx + Math.sin(car.heading) * after.tz;
    const moving = Math.abs(forwardSpeed(car)) > 1;
    if (this.race.phase === 'racing' && moving && alongTrack < -0.3 && ds < 0) {
      this.wrongWay += dt;
    } else {
      this.wrongWay = Math.max(0, this.wrongWay - dt * 2);
    }
    updateRace(this.race, dt, ds, this.events);
  }

  /** Speed for the HUD and the test hook, km/h. */
  get speedKmh(): number {
    return speedKmh(this.car);
  }

  devState(): DevState {
    return {
      phase: this.race.phase,
      lap: currentLap(this.race),
      speed: this.speedKmh,
      car: [this.car.x, this.car.z],
      heading: this.car.heading,
    };
  }

  /** Drains events produced since the last call. */
  takeEvents(): GameEvent[] {
    const out = this.events;
    this.events = [];
    return out;
  }
}
