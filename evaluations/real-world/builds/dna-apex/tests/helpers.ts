import { autopilot } from '../src/autopilot.js';
import { clamp, wrapAngle } from '../src/kit/random.js';
import { RaceSim, type DriveInput } from '../src/sim.js';
import { buildTrack, type Track } from '../src/track.js';

const cache = new Map<number, Track>();
/** Tracks are pure data, so tests share one build per seed. */
export function track(seed: number): Track {
  let t = cache.get(seed);
  if (!t) { t = buildTrack(seed); cache.set(seed, t); }
  return t;
}

export const newSim = (seed: number) => new RaceSim(track(seed));

/** Steps until the countdown ends. */
export function skipCountdown(sim: RaceSim): void {
  while (sim.phase === 'countdown') sim.step({ steer: 0, throttle: 0, brake: 0, drift: false });
  sim.drainEvents();
}

/** Steers toward a point `side` meters off the centerline, `dir` +1 with the track or -1 against it. */
export function follow(sim: RaceSim, { side = 0, dir = 1, throttle = 1 }: { side?: number; dir?: 1 | -1; throttle?: number } = {}): DriveInput {
  const { car, track: t } = sim;
  const aim = t.frames.at(sim.progress + dir * (8 + Math.abs(car.speed) * 0.4), side);
  const err = wrapAngle(Math.atan2(aim.x - car.x, aim.z - car.z) - car.heading);
  return { steer: clamp(err * 2.6, -1, 1), throttle, brake: 0, drift: false };
}

/** Runs the automatic driver until the race finishes or `maxTicks` pass. Returns every event. */
export function autoRace(sim: RaceSim, maxTicks = 60 * 60 * 8) {
  const events: ReturnType<RaceSim['drainEvents']> = [];
  while (sim.phase !== 'finished' && sim.tick < maxTicks) {
    sim.step(autopilot(sim));
    events.push(...sim.drainEvents());
  }
  return events;
}

/** A plain snapshot of everything a restart must rebuild. */
export function snapshot(sim: RaceSim) {
  return {
    phase: sim.phase, tick: sim.tick, lap: sim.lap, raceTicks: sim.raceTicks, lapStartTick: sim.lapStartTick,
    lapTimes: [...sim.lapTimes], best: sim.bestLapTicks, next: sim.nextCheckpoint, progress: sim.progress,
    car: { ...sim.car }, prev: { ...sim.prev }, offroad: sim.offroad, wrongWay: sim.wrongWay, timeInState: sim.flow.timeInState,
  };
}
