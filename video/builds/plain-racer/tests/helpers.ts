import { Race } from '../src/core/race';
import { Track } from '../src/core/track';
import { NO_INPUT } from '../src/core/car';
import { COUNTDOWN_SECONDS, SIM_STEP } from '../src/core/constants';
import type { RaceEvent } from '../src/core/race';

const trackCache = new Map<string, Track>();

export function track(seed = 'test-seed'): Track {
  let t = trackCache.get(seed);
  if (!t) {
    t = Track.generate(seed);
    trackCache.set(seed, t);
  }
  return t;
}

/** A race whose countdown has already finished. */
export function racingRace(seed = 'test-seed'): Race {
  const race = new Race(track(seed));
  runFor(race, COUNTDOWN_SECONDS + 0.05);
  return race;
}

export function runFor(race: Race, seconds: number, input = NO_INPUT): RaceEvent[] {
  const events: RaceEvent[] = [];
  const steps = Math.round(seconds / SIM_STEP);
  for (let i = 0; i < steps; i++) events.push(...race.step(SIM_STEP, input));
  return events;
}

/**
 * "Drive" the car along the centreline from its current track distance by `distance` metres
 * (negative = backwards) in 2 m moves, spending `secondsPerMove` of race time per move.
 */
export function driveAlong(race: Race, distance: number, secondsPerMove = 0.05): RaceEvent[] {
  const events: RaceEvent[] = [];
  const t = race.track;
  const moves = Math.ceil(Math.abs(distance) / 2);
  const stepLen = distance / moves;
  let s = race.car.s;
  for (let i = 0; i < moves; i++) {
    s += stepLen;
    const p = t.pointAt(s);
    events.push(...race.moveCar(p.x, p.z));
    events.push(...runFor(race, secondsPerMove));
  }
  return events;
}

/** Teleport (no gate checks) to track distance s. */
export function teleport(race: Race, s: number): void {
  const p = race.track.pointAt(s);
  race.moveCar(p.x, p.z, { teleport: true, heading: p.heading });
}
