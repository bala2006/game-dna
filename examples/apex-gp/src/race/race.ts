/**
 * Race rules: start lights, checkpoints, laps, positions, gaps and the finish. No three.js.
 * Reads car physics and track projection (written by src/sim); writes only the race fields of CarState
 * and RaceState. Fixed-step: call stepRace once per 60 Hz tick after the sim. No wall clock, no unseeded
 * randomness: the lights-out delay comes from a seeded stream.
 *
 * Events emitted (all declared in src/contracts.ts RaceEvent):
 *  light {count}          a red light comes on (1..5), countdown phase
 *  go                     lights out, phase -> racing
 *  checkpoint {carId, index, split}   an intermediate checkpoint (index >= 1) crossed in order; split = lap time so far
 *  lap {carId, lap, lapTime, best, personalBest}   lap completed; best = new overall fastest lap
 *  finish {carId, position, time}     car completed race.laps laps (once per car)
 *  hit {carId, power}     car.impact > 3 m/s this tick, power = clamp(impact / 30, 0, 1)
 *  wrongWay {carId}       player became wrong-way (rising edge of race.playerWrongWay)
 */
import type { CarState, RaceEvent, RaceState } from '../contracts';
import { COUNTDOWN_SECONDS, TOTAL_LAPS } from '../contracts';
import type { Track } from '../track/track';
import { createRng, deriveSeed } from '../kit/math/random/implementation';

/** Seconds between red lights. */
export const LIGHT_INTERVAL = 1;
export const LIGHT_COUNT = 5;
/** Lights-out delay range after the fifth light (s). */
export const LIGHTS_OUT_MIN = 0.4;
export const LIGHTS_OUT_MAX = 1.2;
/** Per-tick trackS jumps larger than this (m) are teleports/resets and never cross checkpoints. */
export const TELEPORT_LIMIT = 60;
export const HIT_THRESHOLD = 3;
export const HIT_FULL_POWER = 30;
export const WRONG_WAY_ANGLE = (110 * Math.PI) / 180;
export const WRONG_WAY_SPEED = 5;
export const WRONG_WAY_TIME = 1;
/** After the player finishes, the race is classified when everyone finished or this many seconds passed. */
export const FINISH_TIMEOUT = 60;
export const DEFAULT_RACE_SEED = 1;
/** Tolerance for accumulated fixed-step time comparisons. */
const TIME_EPS = 1e-6;

interface CarRuntime {
  prevS: number;
  /** Crossed the start line after go (lap 1 underway). */
  started: boolean;
  /** Index in the finish order, -1 while racing. */
  finishIndex: number;
  /** Latest timing point (global checkpoint count) and when it was crossed. */
  lastPoint: number;
  lastPointTime: number;
  wrongWayTime: number;
}

interface RaceRuntime {
  lightsOutAt: number;
  cars: Map<number, CarRuntime>;
  finishCount: number;
  /** First (leader) crossing time per timing point. */
  firstCross: number[];
  playerFinishedAt: number;
  concluded: boolean;
}

const runtimes = new WeakMap<RaceState, RaceRuntime>();

function newCarRuntime(prevS: number): CarRuntime {
  return { prevS, started: false, finishIndex: -1, lastPoint: -1, lastPointTime: 0, wrongWayTime: 0 };
}

function runtimeOf(race: RaceState, track: Track): RaceRuntime {
  let rt = runtimes.get(race);
  if (!rt) {
    rt = makeRuntime(race, track, DEFAULT_RACE_SEED);
    runtimes.set(race, rt);
  }
  for (const car of race.cars) if (!rt.cars.has(car.id)) rt.cars.set(car.id, newCarRuntime(car.trackS));
  return rt;
}

function makeRuntime(race: RaceState, track: Track, seed: number): RaceRuntime {
  const rng = createRng(deriveSeed(seed, 'race.lightsOut'));
  const lightsOutAt = (LIGHT_COUNT - 1) * LIGHT_INTERVAL + rng.range(LIGHTS_OUT_MIN, LIGHTS_OUT_MAX);
  const cars = new Map<number, CarRuntime>();
  for (const car of race.cars) cars.set(car.id, newCarRuntime(projectedS(car, track)));
  return { lightsOutAt, cars, finishCount: 0, firstCross: [], playerFinishedAt: -1, concluded: false };
}

/** The sim may not have projected a freshly created car yet; fall back to our own projection. */
function projectedS(car: CarState, track: Track): number {
  if (car.trackS !== 0 || car.trackIndex !== 0) return car.trackS;
  return track.project(car.x, car.z).s;
}

const cpS = (track: Track, i: number): number => track.at(track.checkpoints[i]).s;

/**
 * Creates the race in phase 'menu'. `order` is the grid order (car furthest ahead first).
 * `seed` drives the lights-out delay (deterministic per seed).
 */
export function createRace(track: Track, cars: CarState[], laps: number = TOTAL_LAPS, seed: number = DEFAULT_RACE_SEED): RaceState {
  const race: RaceState = {
    phase: 'menu', time: 0, countdownTime: 0, lights: 0, laps: Math.max(1, Math.floor(laps)),
    cars, order: cars.slice(), fastestLap: null, events: [], playerWrongWay: false,
  };
  const rt = makeRuntime(race, track, seed);
  runtimes.set(race, rt);
  for (const car of cars) {
    car.lap = 0; car.nextCheckpoint = 0; car.lapStartTime = 0; car.lastLapTime = 0; car.bestLapTime = 0;
    car.finished = false; car.finishTime = 0; car.gapToLeader = 0;
    car.raceDistance = preStartDistance(track, (rt.cars.get(car.id) as CarRuntime).prevS);
  }
  const idx = new Map(cars.map((c, i) => [c.id, i] as const));
  race.order.sort((a, b) => b.raceDistance - a.raceDistance || (idx.get(a.id) as number) - (idx.get(b.id) as number));
  race.order.forEach((c, i) => { c.position = i + 1; });
  return race;
}

/** menu -> countdown. Lights start coming on with the next stepRace. */
export function startCountdown(race: RaceState): void {
  race.phase = 'countdown';
  race.countdownTime = 0;
  race.lights = 0;
  race.time = 0;
}

/** Player controls (and AI input) apply only once the lights are out. */
export function raceInputAllowed(race: RaceState): boolean {
  return race.phase === 'racing' || race.phase === 'finished';
}

/** True once every car is classified (all finished, or the post-finish timeout ran out). */
export function isRaceOver(race: RaceState): boolean {
  return runtimes.get(race)?.concluded ?? false;
}

function preStartDistance(track: Track, s: number): number {
  const behind = track.ahead(s, 0);
  return behind <= track.length / 2 ? -behind : 0;
}

export function stepRace(race: RaceState, track: Track, dt: number): void {
  race.events.length = 0;
  const rt = runtimeOf(race, track);
  const ev = race.events;

  if (race.phase === 'menu' || race.phase === 'countdown') {
    if (race.phase === 'countdown') stepCountdown(race, rt, dt, ev);
    for (const car of race.cars) {
      const cr = rt.cars.get(car.id) as CarRuntime;
      cr.prevS = car.trackS;
      car.raceDistance = preStartDistance(track, car.trackS);
    }
    return;
  }

  race.time += dt;
  const half = track.length / 2;

  for (const car of race.cars) {
    const cr = rt.cars.get(car.id) as CarRuntime;
    if (car.impact > HIT_THRESHOLD) ev.push({ type: 'hit', carId: car.id, power: Math.min(1, car.impact / HIT_FULL_POWER) });

    let d = car.trackS - cr.prevS;
    if (d > half) d -= track.length; else if (d < -half) d += track.length;
    if (!rt.concluded && !car.finished && d > 0 && d <= TELEPORT_LIMIT) crossCheckpoints(race, track, rt, car, cr, d, dt, ev);
    cr.prevS = car.trackS;
    if (!car.finished) car.raceDistance = distanceOf(track, car, cr);

    if (car.isPlayer) updateWrongWay(race, track, car, cr, dt, ev);
  }

  rank(race, rt);
  updateGaps(race, rt);
  checkEnd(race, rt);
}

function stepCountdown(race: RaceState, rt: RaceRuntime, dt: number, ev: RaceEvent[]): void {
  // the first countdown step is t = 0 (light 1); time advances after the checks
  while (race.lights < LIGHT_COUNT && race.countdownTime >= race.lights * LIGHT_INTERVAL - TIME_EPS) {
    race.lights++;
    ev.push({ type: 'light', count: race.lights });
  }
  if (race.lights === LIGHT_COUNT && race.countdownTime >= rt.lightsOutAt - TIME_EPS) {
    race.phase = 'racing';
    race.lights = 0;
    race.time = 0;
    for (const car of race.cars) car.lapStartTime = 0;
    ev.push({ type: 'go' });
  }
  race.countdownTime += dt;
}

function crossCheckpoints(race: RaceState, track: Track, rt: RaceRuntime, car: CarState, cr: CarRuntime, d: number, dt: number, ev: RaceEvent[]): void {
  const n = track.checkpoints.length;
  for (let guard = 0; guard < n && !car.finished; guard++) {
    const idx = car.nextCheckpoint;
    const a = track.ahead(cr.prevS, cpS(track, idx));
    if (!(a > 0 && a <= d)) return;
    const t = race.time - dt + dt * (a / d); // sub-tick crossing time
    if (!cr.started) {
      // first crossing of the line after go: lap 1 is underway, timed from lights out
      cr.started = true;
      car.nextCheckpoint = 1 % n;
      timingPoint(rt, cr, 0, t);
    } else if (idx === 0) {
      completeLap(race, track, rt, car, cr, t, ev);
      timingPoint(rt, cr, car.lap * n, t);
    } else {
      ev.push({ type: 'checkpoint', carId: car.id, index: idx, split: t - car.lapStartTime });
      car.nextCheckpoint = (idx + 1) % n;
      timingPoint(rt, cr, car.lap * n + idx, t);
    }
  }
}

function timingPoint(rt: RaceRuntime, cr: CarRuntime, point: number, t: number): void {
  cr.lastPoint = point;
  cr.lastPointTime = t;
  if (rt.firstCross[point] === undefined) rt.firstCross[point] = t;
}

function completeLap(race: RaceState, track: Track, rt: RaceRuntime, car: CarState, cr: CarRuntime, t: number, ev: RaceEvent[]): void {
  const lapTime = t - car.lapStartTime;
  car.lap += 1;
  car.lastLapTime = lapTime;
  const personalBest = car.bestLapTime === 0 || lapTime < car.bestLapTime;
  if (personalBest) car.bestLapTime = lapTime;
  const best = race.fastestLap === null || lapTime < race.fastestLap.time;
  if (best) race.fastestLap = { carId: car.id, time: lapTime };
  car.lapStartTime = t;
  car.nextCheckpoint = 1 % track.checkpoints.length;
  ev.push({ type: 'lap', carId: car.id, lap: car.lap, lapTime, best, personalBest });
  if (car.lap >= race.laps) {
    car.finished = true;
    car.finishTime = t;
    cr.finishIndex = rt.finishCount++;
    car.raceDistance = race.laps * track.length;
    ev.push({ type: 'finish', carId: car.id, position: cr.finishIndex + 1, time: t });
    if (car.isPlayer && rt.playerFinishedAt < 0) {
      rt.playerFinishedAt = race.time;
      race.phase = 'finished';
    }
  }
}

/** lap * length + progress into the current lap, bounded by the checkpoints the car has really passed. */
function distanceOf(track: Track, car: CarState, cr: CarRuntime): number {
  const L = track.length;
  if (!cr.started) return preStartDistance(track, car.trackS);
  const n = track.checkpoints.length;
  const lastIdx = (car.nextCheckpoint - 1 + n) % n;
  const lastS = lastIdx === 0 ? 0 : cpS(track, lastIdx);
  const segLen = track.ahead(cpS(track, lastIdx), cpS(track, car.nextCheckpoint)) || L;
  const forward = track.ahead(cpS(track, lastIdx), car.trackS);
  const back = L - forward;
  let progress: number;
  if (forward <= segLen) progress = lastS + forward;
  else if (back < forward - segLen) progress = lastS - back; // reversed behind the last checkpoint
  else progress = lastS + segLen; // past the next checkpoint without crossing it: no credit
  return car.lap * L + progress;
}

function rank(race: RaceState, rt: RaceRuntime): void {
  race.order.sort((a, b) => {
    const fa = (rt.cars.get(a.id) as CarRuntime).finishIndex, fb = (rt.cars.get(b.id) as CarRuntime).finishIndex;
    if (fa >= 0 || fb >= 0) {
      if (fa < 0) return 1;
      if (fb < 0) return -1;
      return fa - fb;
    }
    return b.raceDistance - a.raceDistance || a.position - b.position;
  });
  race.order.forEach((c, i) => { c.position = i + 1; });
}

function updateGaps(race: RaceState, rt: RaceRuntime): void {
  const leader = race.order[0];
  if (!leader) return;
  for (const car of race.order) {
    if (car === leader) { car.gapToLeader = 0; continue; }
    const cr = rt.cars.get(car.id) as CarRuntime;
    let gap = 0;
    if (car.finished && leader.finished) gap = car.finishTime - leader.finishTime;
    else if (cr.lastPoint >= 0 && rt.firstCross[cr.lastPoint] !== undefined) {
      gap = cr.lastPointTime - (rt.firstCross[cr.lastPoint] as number);
      const next = rt.firstCross[cr.lastPoint + 1];
      if (next !== undefined) gap = Math.max(gap, race.time - next); // leader already past our next point
    } else {
      gap = (leader.raceDistance - car.raceDistance) / Math.max(10, Math.abs(car.speed));
    }
    car.gapToLeader = Math.max(0, gap);
  }
}

function updateWrongWay(race: RaceState, track: Track, car: CarState, cr: CarRuntime, dt: number, ev: RaceEvent[]): void {
  const tangent = track.at(car.trackIndex).heading;
  const diff = Math.abs(Math.atan2(Math.sin(car.heading - tangent), Math.cos(car.heading - tangent)));
  const moving = Math.hypot(car.vx, car.vz) > WRONG_WAY_SPEED;
  cr.wrongWayTime = diff > WRONG_WAY_ANGLE && moving ? cr.wrongWayTime + dt : 0;
  const wrong = cr.wrongWayTime >= WRONG_WAY_TIME - 1e-9;
  if (wrong && !race.playerWrongWay) ev.push({ type: 'wrongWay', carId: car.id });
  race.playerWrongWay = wrong;
}

function checkEnd(race: RaceState, rt: RaceRuntime): void {
  if (rt.concluded) return;
  const allFinished = race.cars.every((c) => c.finished);
  const hasPlayer = race.cars.some((c) => c.isPlayer);
  if (!hasPlayer && allFinished) race.phase = 'finished';
  const timedOut = rt.playerFinishedAt >= 0 && race.time - rt.playerFinishedAt >= FINISH_TIMEOUT;
  if (!(allFinished || timedOut) || race.phase !== 'finished') return;
  // classify the rest in their current running order
  for (const car of race.order) {
    if (car.finished) continue;
    const cr = rt.cars.get(car.id) as CarRuntime;
    car.finished = true;
    car.finishTime = race.time;
    cr.finishIndex = rt.finishCount++;
  }
  rt.concluded = true;
  rank(race, rt);
  updateGaps(race, rt);
}
