import { autoDrive } from '../src/autodrive.js';
import { NO_CONTROLS, RaceSim, type Controls } from '../src/sim.js';
import { BARRIER } from '../src/track.js';
import { CAR_HALF_LENGTH, CAR_HALF_WIDTH } from '../src/sim.js';

/** Steps through the countdown with no input. */
export function skipCountdown(sim: RaceSim): void {
  for (let i = 0; i < 400 && sim.phase === 'countdown'; i++) sim.step(NO_CONTROLS);
}

/** Drives with the automatic driver until `until` holds or `maxTicks` pass. Returns ticks stepped. */
export function autoUntil(sim: RaceSim, until: (sim: RaceSim) => boolean, maxTicks = 40_000): number {
  const c: Controls = { ...NO_CONTROLS };
  let t = 0;
  while (!until(sim) && t < maxTicks) { sim.step(autoDrive(sim.track, sim.car, {}, c)); t++; }
  return t;
}

/** How far past the allowed barrier band the car's footprint is, in meters (<= 0 means inside). */
export function barrierOverrun(sim: RaceSim): number {
  const { car, track } = sim, hit = track.index.nearest(car.x, car.z);
  const n = track.points.length, a = track.points[hit.index]!, b = track.points[(hit.index + 1) % n]!;
  const rel = car.heading - Math.atan2(b.x - a.x, b.z - a.z);
  const reach = CAR_HALF_LENGTH * Math.abs(Math.sin(rel)) + CAR_HALF_WIDTH * Math.abs(Math.cos(rel));
  return hit.distance - (BARRIER - reach);
}

export type EventLog = { type: string; payload: unknown; tick: number }[];
export function collect(sim: RaceSim, log: EventLog): void {
  for (const e of sim.drainEvents()) log.push({ type: e.type, payload: e.payload, tick: e.tick });
}
