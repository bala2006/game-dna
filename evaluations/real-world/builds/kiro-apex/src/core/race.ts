/** Race rules: countdown, lap counting, lap times, best lap, finish. Pure and deterministic. */

export const TOTAL_LAPS = 3;
export const COUNTDOWN_SECONDS = 3;
/** Ignore impossible progress jumps (more than this many metres in one step). */
export const MAX_STEP_PROGRESS = 5;

export type Phase = 'countdown' | 'racing' | 'finished';

export type RaceEvent =
  | { type: 'count'; value: number }
  | { type: 'go' }
  | { type: 'lap'; lap: number; time: number; best: boolean }
  | { type: 'finish'; total: number; bestLap: number };

export interface RaceState {
  phase: Phase;
  /** Seconds left in the countdown. */
  countdown: number;
  /** Race clock since GO, seconds. Stops at the finish. */
  time: number;
  lapStart: number;
  lapsDone: number;
  lapTimes: number[];
  bestLap: number | null;
  /**
   * Distance driven along the circuit since the start line, in metres. Going backwards
   * reduces it, so reversing over the line and driving forward again never counts a lap.
   */
  progress: number;
  trackLength: number;
  finishTime: number | null;
}

export function createRace(trackLength: number, startProgress: number): RaceState {
  return {
    phase: 'countdown',
    countdown: COUNTDOWN_SECONDS,
    time: 0,
    lapStart: 0,
    lapsDone: 0,
    lapTimes: [],
    bestLap: null,
    progress: startProgress,
    trackLength,
    finishTime: null,
  };
}

/** Lap shown to the player: 1-based, capped at TOTAL_LAPS. */
export function currentLap(r: RaceState): number {
  return Math.min(TOTAL_LAPS, r.lapsDone + 1);
}

/** Time on the lap in progress (or the last lap once finished). */
export function currentLapTime(r: RaceState): number {
  if (r.phase === 'countdown') return 0;
  if (r.phase === 'finished') return r.lapTimes[r.lapTimes.length - 1] ?? 0;
  return r.time - r.lapStart;
}

const EPS = 1e-9;

/**
 * Advances the race by `dt` seconds during which the car moved `ds` metres along the track.
 * Lap crossings are interpolated inside the step, so lap times do not depend on the step size.
 */
export function updateRace(r: RaceState, dt: number, ds: number, events: { push(e: RaceEvent): unknown }): void {
  if (r.phase === 'countdown') {
    const before = Math.ceil(r.countdown - EPS);
    r.countdown = Math.max(0, r.countdown - dt);
    const after = Math.ceil(r.countdown - EPS);
    if (r.countdown <= EPS) {
      r.countdown = 0;
      r.phase = 'racing';
      r.time = 0;
      r.lapStart = 0;
      events.push({ type: 'go' });
    } else if (after !== before) {
      events.push({ type: 'count', value: after });
    }
    return;
  }
  if (r.phase !== 'racing') return;

  const step = Math.abs(ds) > MAX_STEP_PROGRESS ? 0 : ds;
  const t0 = r.time;
  const p0 = r.progress;
  r.time += dt;
  r.progress += step;

  while (r.lapsDone < TOTAL_LAPS) {
    const line = (r.lapsDone + 1) * r.trackLength;
    if (r.progress < line || step <= 0) break;
    const frac = Math.min(1, Math.max(0, (line - p0) / step));
    const crossTime = t0 + frac * dt;
    const lapTime = crossTime - r.lapStart;
    const best = r.bestLap === null || lapTime < r.bestLap;
    if (best) r.bestLap = lapTime;
    r.lapTimes.push(lapTime);
    r.lapStart = crossTime;
    r.lapsDone++;
    events.push({ type: 'lap', lap: r.lapsDone, time: lapTime, best });
    if (r.lapsDone >= TOTAL_LAPS) {
      r.phase = 'finished';
      r.finishTime = crossTime;
      r.time = crossTime;
      events.push({ type: 'finish', total: crossTime, bestLap: r.bestLap ?? lapTime });
    }
  }
}
