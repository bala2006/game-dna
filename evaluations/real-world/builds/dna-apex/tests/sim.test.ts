import { describe, expect, it } from 'vitest';
import { autopilot } from '../src/autopilot.js';
import { createRng } from '../src/kit/random.js';
import { COUNTDOWN_TICKS, RaceSim } from '../src/sim.js';
import { CAR, RACE } from '../src/tuning.js';
import { autoRace, follow, newSim, skipCountdown, snapshot, track } from './helpers.js';

const FULL = { steer: 0, throttle: 1, brake: 0, drift: false };

describe('countdown (CD-01)', () => {
  it('holds the car on the grid for exactly 3 s whatever the input, then starts the race', () => {
    const sim = newSim(1);
    const { x, z, heading } = sim.car;
    const events: string[] = [];
    for (let i = 0; i < COUNTDOWN_TICKS - 1; i++) {
      sim.step({ steer: 1, throttle: 1, brake: 0, drift: true });
      events.push(...sim.drainEvents().map((e) => e.type === 'countdown' ? `countdown:${e.payload.n}` : e.type));
      expect(sim.phase).toBe('countdown');
    }
    expect([sim.car.x, sim.car.z, sim.car.heading, sim.car.speed]).toEqual([x, z, heading, 0]);
    sim.step(FULL);
    events.push(...sim.drainEvents().map((e) => e.type));
    expect(COUNTDOWN_TICKS).toBe(180);
    expect(sim.phase).toBe('racing');
    expect(events).toEqual(['countdown:3', 'countdown:2', 'countdown:1', 'go']);
    expect(sim.car.speed).toBe(0);
    sim.step(FULL);
    expect(sim.car.speed).toBeGreaterThan(0);
  });
});

describe('a full race with the automatic driver', () => {
  for (const seed of [1, 7, 42]) {
    it(`finishes three laps on seed ${seed} inside the planned time band (LAP-01, TIME-01)`, () => {
      const sim = newSim(seed);
      const events = autoRace(sim);
      expect(sim.phase).toBe('finished');
      expect(sim.lapTimes).toHaveLength(3);
      expect(sim.lap).toBe(3);
      for (const t of sim.lapTimes) {
        expect(t / 60).toBeGreaterThan(30);
        expect(t / 60).toBeLessThan(90);
      }
      expect(sim.lapTimes.reduce((a, b) => a + b, 0)).toBe(sim.raceTicks);
      expect(sim.bestLapTicks).toBe(Math.min(...sim.lapTimes));
      // Every lap is preceded by checkpoints 1..7 in order.
      const order = events.filter((e) => e.type === 'checkpoint' || e.type === 'lap').map((e) => (e.type === 'lap' ? 0 : (e.payload as { index: number }).index));
      expect(order).toEqual([1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7, 0]);
      expect(events.filter((e) => e.type === 'finish')).toHaveLength(1);
    });
  }
});

describe('lap rules (LAP-02)', () => {
  it('never counts a lap or checkpoint when driving the circuit backwards across the line', () => {
    const sim = newSim(3);
    skipCountdown(sim);
    const start = sim.track.frames.at(30);
    sim.place(start.x, start.z, Math.atan2(-start.tangent.x, -start.tangent.z));
    const events: string[] = [];
    let travelled = 0;
    while (travelled < sim.track.length * 1.2 && sim.tick < 60 * 200) {
      const before = { x: sim.car.x, z: sim.car.z };
      sim.step(follow(sim, { dir: -1, throttle: 0.8 }));
      travelled += Math.hypot(sim.car.x - before.x, sim.car.z - before.z);
      events.push(...sim.drainEvents().map((e) => e.type).filter((t) => t !== 'hit'));
    }
    expect(travelled).toBeGreaterThan(sim.track.length);
    expect(events).toEqual([]);
    expect(sim.lapTimes).toEqual([]);
    expect(sim.lap).toBe(1);
    expect(sim.wrongWay).toBe(true);
  });

  it('does not count a lap when checkpoints were skipped, and counts the next full one', () => {
    const sim = newSim(7);
    skipCountdown(sim);
    const cp = sim.track.checkpoints;
    const past = sim.track.frames.at((cp[3] ?? 0) + 5);
    sim.place(past.x, past.z, Math.atan2(past.tangent.x, past.tangent.z), 30);
    const seen: number[] = [];
    while (sim.lapTimes.length === 0 && sim.tick < 60 * 300) {
      sim.step(autopilot(sim));
      for (const e of sim.drainEvents()) {
        if (e.type === 'checkpoint') seen.push(e.payload.index);
        if (e.type === 'lap') seen.push(0);
      }
    }
    // The line passed after the jump did not count: the only lap comes after checkpoints 1..7.
    expect(seen).toEqual([1, 2, 3, 4, 5, 6, 7, 0]);
    expect(sim.lapTimes).toHaveLength(1);
  });
});

describe('barriers (WALL-01)', () => {
  it('property: from 120 random poses and inputs the car never ends a tick past a barrier, and contact never moves it forward', () => {
    const rng = createRng(2024);
    const t = track(42);
    const limit = t.barrier - 0.95;
    let contacts = 0;
    for (let run = 0; run < 120; run++) {
      const sim = new RaceSim(t);
      skipCountdown(sim);
      const s = rng.range(0, t.length), side = rng.range(-6, 6), p = t.frames.at(s, side);
      const heading = Math.atan2(p.tangent.x, p.tangent.z) + rng.range(-1.2, 1.2);
      sim.place(p.x, p.z, heading, rng.range(0, 50));
      const input = { steer: rng.range(-1, 1), throttle: rng.bool(0.8) ? 1 : 0, brake: rng.bool(0.1) ? 1 : 0, drift: rng.bool(0.3) };
      for (let i = 0; i < 180; i++) {
        sim.step(input);
        const now = t.progress(sim.car.x, sim.car.z);
        expect(now.distance).toBeLessThanOrEqual(limit + 0.02);
        if (sim.impact > 0) {
          contacts++;
          const before = t.progress(sim.beforeContact.x, sim.beforeContact.z);
          let gain = now.s - before.s;
          if (gain > t.length / 2) gain -= t.length;
          if (gain < -t.length / 2) gain += t.length;
          expect(gain).toBeLessThan(0.05);
        }
      }
    }
    expect(contacts).toBeGreaterThan(50);
  });

  it('a hard hit emits one hit event with power scaled by impact speed, and the car keeps sliding along the wall', () => {
    const sim = newSim(1);
    skipCountdown(sim);
    const p = sim.track.frames.at(200, 0);
    const heading = Math.atan2(p.tangent.x, p.tangent.z);
    sim.place(p.x, p.z, heading + 0.5, 30);
    let hit: { power: number; speed: number } | null = null;
    for (let i = 0; i < 90 && !hit; i++) {
      sim.step({ steer: 0, throttle: 1, brake: 0, drift: false });
      for (const e of sim.drainEvents()) if (e.type === 'hit') hit = e.payload;
    }
    expect(hit).not.toBeNull();
    expect(hit!.power).toBeGreaterThan(0.3);
    expect(hit!.power).toBeLessThanOrEqual(1);
    expect(Math.hypot(sim.car.vx, sim.car.vz)).toBeGreaterThan(30 * RACE.wallKeep * Math.cos(0.5) * 0.8);
  });
});

describe('surfaces and handling', () => {
  it('grass beyond the curbs bleeds speed down to the off-road limit', () => {
    const sim = newSim(1);
    skipCountdown(sim);
    const p = sim.track.frames.at(100, 10);
    sim.place(p.x, p.z, Math.atan2(p.tangent.x, p.tangent.z), 45);
    for (let i = 0; i < 240; i++) sim.step(follow(sim, { side: 10 }));
    expect(sim.offroad).toBe(true);
    // Full throttle settles where the bleed balances acceleration: under half of top speed.
    expect(sim.car.speed).toBeLessThan(RACE.offroadLimit + CAR.accel / CAR.overspeedBleed + 0.5);
    expect(sim.car.speed).toBeGreaterThan(RACE.offroadLimit);
    expect(sim.car.speed).toBeLessThan(CAR.top * 0.5);
  });

  it('reaches 100 km/h from rest in about 2.3 s', () => {
    const sim = newSim(1);
    skipCountdown(sim);
    let n = 0;
    while (sim.car.speed < 100 / 3.6 && n < 600) { sim.step(follow(sim)); n++; }
    expect(n / 60).toBeGreaterThan(1.9);
    expect(n / 60).toBeLessThan(2.7);
  });

  it('full lock at standstill leaves the heading unchanged, and reverse steers the other way', () => {
    const sim = newSim(1);
    skipCountdown(sim);
    const h0 = sim.car.heading;
    for (let i = 0; i < 60; i++) sim.step({ steer: 1, throttle: 0, brake: 0, drift: false });
    expect(sim.car.heading).toBe(h0);
    for (let i = 0; i < 90; i++) sim.step({ steer: 1, throttle: 0, brake: 1, drift: false });
    expect(sim.car.speed).toBeLessThan(-2);
    expect(sim.car.heading).toBeLessThan(h0);
  });

  it('top speed is the tuned 52 m/s (187 km/h)', () => {
    expect(CAR.top * 3.6).toBeCloseTo(187.2, 1);
  });
});

describe('flow (FIN-01, RST-01)', () => {
  it('after the finish, times freeze and the car rolls to a stop', () => {
    const sim = newSim(42);
    autoRace(sim);
    const frozen = { laps: [...sim.lapTimes], race: sim.raceTicks, best: sim.bestLapTicks };
    for (let i = 0; i < 60 * 20; i++) sim.step(FULL);
    expect(sim.phase).toBe('finished');
    expect({ laps: sim.lapTimes, race: sim.raceTicks, best: sim.bestLapTicks }).toEqual(frozen);
    expect(sim.lap).toBe(3);
    expect(Math.abs(sim.car.speed)).toBeLessThan(1.5);
  });

  it('restart gives exactly the state of a fresh race on the same track', () => {
    const fresh = snapshot(newSim(7));
    const sim = newSim(7);
    for (let i = 0; i < 1500; i++) sim.step(autopilot(sim));
    expect(snapshot(sim)).not.toEqual(fresh);
    sim.reset();
    expect(snapshot(sim)).toEqual(fresh);
    expect(sim.events.size).toBe(0);
  });

  it('same seed and same inputs give identical races', () => {
    const run = () => {
      const sim = newSim(1234), log: string[] = [];
      const rng = createRng(5);
      for (let i = 0; i < 2400; i++) {
        const a = autopilot(sim);
        sim.step({ ...a, steer: a.steer + rng.range(-0.3, 0.3), drift: rng.bool(0.05) });
        for (const e of sim.drainEvents()) log.push(`${e.tick}:${e.type}`);
      }
      return { car: { ...sim.car }, log, lap: sim.lap, progress: sim.progress };
    };
    expect(run()).toEqual(run());
  });

  it('ignores non-finite input values instead of corrupting the car state', () => {
    const sim = newSim(1);
    skipCountdown(sim);
    for (let i = 0; i < 30; i++) sim.step({ steer: Number.NaN, throttle: Number.POSITIVE_INFINITY, brake: Number.NaN, drift: false });
    expect(Number.isFinite(sim.car.x) && Number.isFinite(sim.car.z) && Number.isFinite(sim.car.heading)).toBe(true);
  });
});
