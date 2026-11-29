import { describe, expect, it } from 'vitest';
import { autoDrive } from '../src/autodrive.js';
import { COUNTDOWN_TICKS, DT, LAPS } from '../src/contracts.js';
import { createRng } from '../src/kit/random.js';
import {
  BARRIER_KEEP, CAR_HALF_WIDTH, HIT_FULL, NO_CONTROLS, OFFROAD_LIMIT, RaceSim, resolveBarrier, TUNE,
} from '../src/sim.js';
import { arcDelta, BARRIER, buildTrack } from '../src/track.js';
import { autoUntil, barrierOverrun, collect, skipCountdown, type EventLog } from './helpers.js';

const SEED = 1;
const FULL = { steer: 0, throttle: 1, brake: 0, drift: false };

describe('countdown', () => {
  it('holds the car for 3 s (180 ticks) whatever the input, then starts the race', () => {
    const sim = new RaceSim(buildTrack(SEED)), log: EventLog = [];
    const start = { x: sim.car.x, z: sim.car.z };
    for (let i = 0; i < COUNTDOWN_TICKS - 1; i++) {
      sim.step({ steer: 1, throttle: 1, brake: 0, drift: true });
      expect(sim.phase).toBe('countdown');
    }
    sim.step(FULL);
    expect(COUNTDOWN_TICKS).toBe(180);
    expect(sim.phase).toBe('racing');
    expect(sim.car.x).toBe(start.x);
    expect(sim.car.z).toBe(start.z);
    sim.step(FULL);
    expect(sim.car.speed).toBeGreaterThan(0);
    collect(sim, log);
    expect(log.filter((e) => e.type === 'countdown').map((e) => (e.payload as { value: number }).value)).toEqual([3, 2, 1]);
    expect(log.filter((e) => e.type === 'go')).toHaveLength(1);
  });
});

describe('laps and checkpoints', () => {
  it('finishes three laps with the auto driver, each lap only after checkpoint 1 then 2', () => {
    const sim = new RaceSim(buildTrack(SEED)), log: EventLog = [];
    let ticks = 0;
    while (sim.phase !== 'finished' && ticks < 40_000) {
      sim.step(autoDrive(sim.track, sim.car));
      collect(sim, log);
      ticks++;
    }
    expect(sim.phase).toBe('finished');
    expect(sim.race.lapsCompleted).toBe(LAPS);
    expect(sim.lap).toBe(LAPS);
    let seen: number[] = [];
    for (const e of log) {
      if (e.type === 'checkpoint') seen.push((e.payload as { index: number }).index);
      if (e.type === 'lap') { expect(seen).toEqual([0, 1]); seen = []; }
    }
    expect(log.filter((e) => e.type === 'lap')).toHaveLength(3);
    expect(log.filter((e) => e.type === 'finish')).toHaveLength(1);
    // A planned time band for this seed: each lap 40-75 s.
    for (const t of sim.race.lapTimes) { expect(t * DT).toBeGreaterThan(40); expect(t * DT).toBeLessThan(75); }
  });

  it('lets the auto driver finish the race on other seeds too', () => {
    for (const seed of [2, 77, 4096, 123456]) {
      const sim = new RaceSim(buildTrack(seed));
      autoUntil(sim, (s) => s.phase === 'finished', 40_000);
      expect(sim.phase).toBe('finished');
      expect(sim.race.lapTimes).toHaveLength(LAPS);
    }
  });

  it('counts no lap when checkpoint 1 is skipped, and counts the next complete lap', () => {
    const sim = new RaceSim(buildTrack(SEED));
    skipCountdown(sim);
    const [c0] = sim.track.checkpoints;
    sim.place(c0 + 30, 0, 30); // setup helper: start the lap past checkpoint 1
    autoUntil(sim, (s) => s.car.s < 50 && s.car.s > 20, 10_000); // drive over checkpoint 2 and the line
    expect(sim.race.lapsCompleted).toBe(0);
    expect(sim.race.nextCheckpoint).toBe(0);
    autoUntil(sim, (s) => s.race.lapsCompleted === 1, 10_000);
    expect(sim.race.lapsCompleted).toBe(1);
  });

  it('counts no lap when checkpoint 2 is skipped', () => {
    const sim = new RaceSim(buildTrack(SEED));
    skipCountdown(sim);
    const [c0, c1] = sim.track.checkpoints;
    autoUntil(sim, (s) => s.race.nextCheckpoint === 1, 10_000);
    expect(sim.car.s).toBeGreaterThan(c0);
    sim.place(c1 + 30, 0, 30); // setup helper: jump over checkpoint 2
    autoUntil(sim, (s) => s.car.s < 60 && s.car.s > 30, 10_000);
    expect(sim.race.lapsCompleted).toBe(0);
    expect(sim.race.nextCheckpoint).toBe(1);
  });

  it('never advances the lap when the line is crossed backwards or checkpoint 2 is undone', () => {
    const sim = new RaceSim(buildTrack(SEED)), L = sim.track.length, [, c1] = sim.track.checkpoints;
    skipCountdown(sim);
    autoUntil(sim, (s) => s.race.nextCheckpoint === 2, 20_000);
    // Setup helper: just past the line, rolling backwards over it.
    sim.place(6, 0, -10);
    for (let i = 0; i < 90; i++) sim.step(NO_CONTROLS);
    expect(arcDelta(sim.track, 0, sim.car.s)).toBeLessThan(0);
    expect(sim.race.lapsCompleted).toBe(0);
    // Reverse back over checkpoint 2: the finish line is disarmed again.
    sim.place(c1 + 3, 0, -8);
    for (let i = 0; i < 90; i++) sim.step(NO_CONTROLS);
    expect(arcDelta(sim.track, c1, sim.car.s)).toBeLessThan(0);
    expect(sim.race.nextCheckpoint).toBe(1);
    // Now crossing the line forwards counts nothing.
    sim.place(L - 6, 0, 12);
    for (let i = 0; i < 90; i++) sim.step(NO_CONTROLS);
    expect(sim.car.s).toBeLessThan(L / 2);
    expect(sim.race.lapsCompleted).toBe(0);
  });
});

describe('reset', () => {
  it('returns to the start grid with a fresh race and a new countdown', () => {
    const track = buildTrack(SEED), sim = new RaceSim(track), fresh = new RaceSim(track);
    skipCountdown(sim);
    autoUntil(sim, (s) => s.race.lapsCompleted === 1 && s.race.lapTicks > 300, 20_000);
    expect(sim.race.lapsCompleted).toBe(1);
    const best = sim.sessionBest;
    sim.reset();
    expect(sim.phase).toBe('countdown');
    expect(sim.countdownTicks).toBe(COUNTDOWN_TICKS);
    expect(sim.lap).toBe(1);
    expect(sim.race).toEqual(fresh.race);
    expect(sim.car).toEqual(fresh.car);
    expect(sim.sessionBest).toBe(best);
    const grid = { x: sim.car.x, z: sim.car.z };
    for (let i = 0; i < COUNTDOWN_TICKS - 1; i++) sim.step(FULL);
    expect(sim.car.x).toBe(grid.x);
    expect(sim.car.z).toBe(grid.z);
    sim.step(FULL);
    expect(sim.phase).toBe('racing');
  });

  it('restarts identically: same track and inputs give the same race', () => {
    const run = () => {
      const sim = new RaceSim(buildTrack(SEED));
      autoUntil(sim, (s) => s.race.lapsCompleted === 1, 20_000);
      return { car: { ...sim.car }, race: structuredClone(sim.race) };
    };
    expect(run()).toEqual(run());
  });
});

describe('barriers', () => {
  it('push the car back toward the road, never forward along it, and cost speed', () => {
    const sim = new RaceSim(buildTrack(SEED));
    skipCountdown(sim);
    const s0 = 40;
    sim.place(s0, BARRIER + 0.8, 40, 0); // setup helper: overlapping the left barrier at 40 m/s
    sim.car.vx += Math.cos(sim.car.heading) * 6; // and moving into it (left is (cos h, -sin h))
    sim.car.vz -= Math.sin(sim.car.heading) * 6;
    const before = sim.track.progress(sim.track.index.nearest(sim.car.x, sim.car.z));
    const speedBefore = Math.hypot(sim.car.vx, sim.car.vz);
    const contact = resolveBarrier(sim.track, sim.car);
    const after = sim.track.progress(sim.track.index.nearest(sim.car.x, sim.car.z));
    expect(contact.pushed).toBe(true);
    expect(contact.side).toBe(1);
    expect(contact.impact).toBeCloseTo(6, 0);
    expect(arcDelta(sim.track, before, after)).toBeLessThanOrEqual(1e-6);
    expect(Math.abs(contact.lateral)).toBeLessThanOrEqual(BARRIER - CAR_HALF_WIDTH + 1e-9);
    expect(barrierOverrun(sim)).toBeLessThan(1e-6);
    expect(Math.hypot(sim.car.vx, sim.car.vz)).toBeLessThan(speedBefore * BARRIER_KEEP + 1e-9);
  });

  it('stop a car driven into them at speed, with a hit event and lost speed', () => {
    const sim = new RaceSim(buildTrack(SEED)), log: EventLog = [];
    skipCountdown(sim);
    collect(sim, log);
    sim.place(60, 0, 45, -0.5); // setup helper: aimed 29 degrees to the right at 45 m/s
    let maxOver = -Infinity, sMax = -Infinity;
    for (let i = 0; i < 90; i++) {
      sim.step({ steer: 0, throttle: 1, brake: 0, drift: false });
      maxOver = Math.max(maxOver, barrierOverrun(sim));
      sMax = Math.max(sMax, sim.car.s);
    }
    collect(sim, log);
    const hits = log.filter((e) => e.type === 'hit').map((e) => e.payload as { power: number; speed: number; side: number });
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0]!.side).toBe(-1);
    expect(hits[0]!.power).toBeGreaterThan(0.5);
    expect(hits[0]!.power).toBeLessThanOrEqual(1);
    expect(hits[0]!.speed).toBeLessThan(HIT_FULL * 2);
    expect(maxOver).toBeLessThan(0.05);
    expect(sim.race.hits).toBe(hits.length);
    expect(sim.car.speed).toBeLessThan(45);
  });

  it('hold for random positions, headings, speeds and inputs (150 seeded runs)', () => {
    const track = buildTrack(SEED), rng = createRng(2024);
    for (let run = 0; run < 150; run++) {
      const sim = new RaceSim(track);
      skipCountdown(sim);
      sim.place(rng.range(0, track.length), rng.range(-BARRIER + 2, BARRIER - 2), rng.range(-10, TUNE.top), rng.range(-1.6, 1.6));
      let controls = { steer: 0, throttle: 0, brake: 0, drift: false };
      for (let i = 0; i < 240; i++) {
        if (i % 12 === 0) controls = { steer: rng.range(-1, 1), throttle: rng.next(), brake: rng.bool(0.2) ? rng.next() : 0, drift: rng.bool(0.2) };
        const sBefore = sim.car.s;
        sim.step(controls);
        expect(barrierOverrun(sim)).toBeLessThan(0.05);
        if (sim.contact?.pushed) {
          // The push itself never moves the car forward: progress gained is at most this tick's own motion.
          expect(Math.abs(arcDelta(track, sBefore, sim.car.s))).toBeLessThan(TUNE.top * DT + 0.1);
        }
      }
    }
  });

  it('slow the car to the grass limit between the road edge and the barrier', () => {
    const sim = new RaceSim(buildTrack(3));
    skipCountdown(sim);
    sim.place(-60, 9.5, 45, 0); // setup helper: on the grass beside the start straight
    for (let i = 0; i < 120; i++) sim.step({ steer: 0, throttle: 1, brake: 0, drift: false });
    expect(sim.car.offroad).toBe(true);
    expect(sim.car.speed).toBeLessThan(OFFROAD_LIMIT + 6);
    expect(sim.car.speed).toBeLessThan(0.45 * TUNE.top);
  });
});
