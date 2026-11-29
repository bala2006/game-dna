import { createCar, NO_INPUT, stepCar, forwardSpeed, type CarState, type DriveInput } from './car';
import { wrapDelta, type Track } from './track';
import { COUNTDOWN_SECONDS, TOTAL_LAPS } from './constants';

export type Phase = 'countdown' | 'racing' | 'finished';

export type RaceEvent =
  | { type: 'beep'; count: number }
  | { type: 'go' }
  | { type: 'checkpoint'; index: number }
  | { type: 'lap'; lap: number; time: number; best: boolean }
  | { type: 'finish'; total: number; best: number }
  | { type: 'hit'; impact: number };

/**
 * Race rules, independent of rendering: countdown, timing, checkpoint-gated lap counting,
 * barriers (via the car physics), reset and pause.
 */
export class Race {
  car!: CarState;
  phase: Phase = 'countdown';
  countdown = COUNTDOWN_SECONDS;
  completedLaps = 0;
  lapTime = 0;
  raceTime = 0;
  lapTimes: number[] = [];
  /** Best lap on this track during this session (kept across resets). */
  bestLap: number | null = null;
  /** 0: next is checkpoint 1, 1: next is checkpoint 2, 2: next is the finish line. */
  nextCheckpoint = 0;
  paused = false;
  readonly totalLaps = TOTAL_LAPS;
  private pendingBeep = true;

  constructor(readonly track: Track) {
    this.reset();
  }

  /** Current lap number, 1-based. */
  get lap(): number {
    return Math.min(this.totalLaps, this.completedLaps + 1);
  }

  /** Put the car back on the start grid and restart the countdown. */
  reset(): void {
    this.car = createCar(this.track, this.track.gridS);
    this.phase = 'countdown';
    this.countdown = COUNTDOWN_SECONDS;
    this.completedLaps = 0;
    this.lapTime = 0;
    this.raceTime = 0;
    this.lapTimes = [];
    this.nextCheckpoint = 0;
    this.paused = false;
    this.pendingBeep = true;
  }

  togglePause(): void {
    this.paused = !this.paused;
  }

  step(dt: number, input: DriveInput): RaceEvent[] {
    const events: RaceEvent[] = [];
    if (this.paused) return events;

    if (this.phase === 'countdown') {
      if (this.pendingBeep) {
        events.push({ type: 'beep', count: Math.ceil(this.countdown) });
        this.pendingBeep = false;
      }
      const before = Math.ceil(this.countdown);
      this.countdown -= dt;
      if (this.countdown <= 0) {
        this.countdown = 0;
        this.phase = 'racing';
        events.push({ type: 'go' });
      } else if (Math.ceil(this.countdown) < before) {
        events.push({ type: 'beep', count: Math.ceil(this.countdown) });
      }
      // The car is held on the grid during the countdown.
      this.car.vx = 0;
      this.car.vz = 0;
      return events;
    }

    let drive = input;
    if (this.phase === 'finished') {
      // Coast to a stop after the flag.
      drive = { ...NO_INPUT, brake: forwardSpeed(this.car) > 0.5 ? 0.5 : 0 };
    }
    const prevS = this.car.s;
    const hit = stepCar(this.car, drive, dt, this.track);
    if (hit && hit.impact > 0.5) events.push({ type: 'hit', impact: hit.impact });
    if (this.phase === 'racing') {
      this.lapTime += dt;
      this.raceTime += dt;
      this.checkGates(prevS, wrapDelta(this.car.s - prevS, this.track.length), events);
    }
    return events;
  }

  /**
   * Move the car directly (tests and dev tools). A non-teleport move is treated as driving
   * from the old position to the new one, so gates crossed on the way count.
   */
  moveCar(x: number, z: number, opts: { teleport?: boolean; heading?: number } = {}): RaceEvent[] {
    const events: RaceEvent[] = [];
    const prevS = this.car.s;
    const p = this.track.project(x, z, opts.teleport ? -1 : this.car.seg);
    this.car.x = x;
    this.car.z = z;
    this.car.vx = 0;
    this.car.vz = 0;
    this.car.s = p.s;
    this.car.seg = p.seg;
    this.car.lateral = p.lateral;
    if (opts.heading !== undefined) this.car.heading = opts.heading;
    if (!opts.teleport && this.phase === 'racing') {
      this.checkGates(prevS, wrapDelta(p.s - prevS, this.track.length), events);
    }
    return events;
  }

  private checkGates(prevS: number, ds: number, events: RaceEvent[]): void {
    if (ds <= 0) return;
    const L = this.track.length;
    const gates = [
      { s: this.track.checkpoints[0], kind: 0 },
      { s: this.track.checkpoints[1], kind: 1 },
      { s: 0, kind: 2 },
    ];
    const crossed: { pos: number; kind: number }[] = [];
    for (const g of gates) {
      let pos = g.s;
      while (pos <= prevS) pos += L;
      while (pos - L > prevS) pos -= L;
      if (pos <= prevS + ds) crossed.push({ pos, kind: g.kind });
    }
    crossed.sort((a, b) => a.pos - b.pos);
    for (const c of crossed) {
      if (this.phase !== 'racing') break;
      if (c.kind < 2) {
        if (this.nextCheckpoint === c.kind) {
          this.nextCheckpoint++;
          events.push({ type: 'checkpoint', index: c.kind });
        }
      } else if (this.nextCheckpoint === 2) {
        this.completeLap(events);
      }
    }
  }

  private completeLap(events: RaceEvent[]): void {
    const time = this.lapTime;
    this.lapTimes.push(time);
    const isBest = this.bestLap === null || time < this.bestLap;
    if (isBest) this.bestLap = time;
    this.completedLaps++;
    this.nextCheckpoint = 0;
    events.push({ type: 'lap', lap: this.completedLaps, time, best: isBest });
    if (this.completedLaps >= this.totalLaps) {
      this.phase = 'finished';
      events.push({ type: 'finish', total: this.raceTime, best: Math.min(...this.lapTimes) });
    } else {
      this.lapTime = 0;
    }
  }
}
