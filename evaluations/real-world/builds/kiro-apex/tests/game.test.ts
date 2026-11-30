import { describe, expect, it } from 'vitest';
import { BARRIER_LIMIT, GRID_OFFSET, Game, SIM_DT } from '../src/core/game';
import { FixedStepper } from '../src/core/loop';
import { TOTAL_LAPS } from '../src/core/race';
import { BARRIER_OFFSET, pointAt, projectLocal } from '../src/core/track';
import { GAS, IDLE, autopilot, run } from './helpers';

describe('game flow', () => {
  it('starts in the countdown on the grid, behind the start line, facing the track', () => {
    const g = new Game('100');
    const s = g.devState();
    expect(s.phase).toBe('countdown');
    expect(s.lap).toBe(1);
    expect(s.speed).toBe(0);
    const grid = pointAt(g.track, -GRID_OFFSET);
    expect(s.car[0]).toBeCloseTo(grid.x, 6);
    expect(s.car[1]).toBeCloseTo(grid.z, 6);
    expect(s.heading).toBeCloseTo(grid.heading, 6);
  });

  it('holds the car still during the 3 second countdown, even on full gas', () => {
    const g = new Game('100');
    const start = g.devState().car;
    run(g, 2.9, GAS);
    expect(g.phase).toBe('countdown');
    expect(g.devState().car).toEqual(start);
    expect(g.devState().speed).toBe(0);
    run(g, 0.1, GAS);
    expect(g.phase).toBe('racing');
    run(g, 2, GAS);
    expect(g.devState().speed).toBeGreaterThan(40);
  });

  it('exposes the dev state in the agreed shape', () => {
    const g = new Game('7');
    run(g, 3, IDLE);
    run(g, 3, GAS);
    const s = g.devState();
    expect(Object.keys(s).sort()).toEqual(['car', 'heading', 'lap', 'phase', 'speed']);
    expect(s.car).toHaveLength(2);
    expect(s.heading).toBeGreaterThan(-Math.PI - 1e-9);
    expect(s.heading).toBeLessThanOrEqual(Math.PI);
    expect(s.speed).toBeCloseTo(Math.hypot(g.car.vx, g.car.vz) * 3.6, 9);
    // The car moves along its heading.
    const before = [...s.car];
    g.step(GAS);
    const after = g.devState();
    const dx = after.car[0] - before[0];
    const dz = after.car[1] - before[1];
    const dirErr = Math.atan2(dz, dx) - after.heading;
    expect(Math.abs(Math.atan2(Math.sin(dirErr), Math.cos(dirErr)))).toBeLessThan(0.05);
  });

  it.each(['1', '2', 'monza', '424242', '31337'])('a driver can finish 3 laps on seed %s', (seed) => {
    const g = new Game(seed);
    let maxLateral = 0;
    let steps = 0;
    while (g.phase !== 'finished' && steps < 120 * 360) {
      g.step(autopilot(g));
      steps++;
      const p = projectLocal(g.track, g.car.x, g.car.z, g.car.hint);
      maxLateral = Math.max(maxLateral, Math.abs(p.lateral));
    }
    expect(g.phase).toBe('finished');
    expect(g.devState().lap).toBe(TOTAL_LAPS);
    expect(g.race.lapTimes).toHaveLength(TOTAL_LAPS);
    expect(g.race.bestLap).toBe(Math.min(...g.race.lapTimes));
    const total = g.race.lapTimes.reduce((a, b) => a + b, 0);
    expect(g.race.finishTime).toBeCloseTo(total, 6);
    // A clean lap stays on the asphalt and takes a sensible time.
    expect(maxLateral).toBeLessThan(4);
    for (const t of g.race.lapTimes) {
      expect(t).toBeGreaterThan(15);
      expect(t).toBeLessThan(90);
    }
    // After the finish the car brakes to a stop by itself.
    run(g, 15, GAS);
    expect(g.devState().speed).toBeLessThan(1);
  });

  it('keeps the car inside the crash barriers', () => {
    const g = new Game('55');
    run(g, 3, IDLE);
    let hits = 0;
    for (let i = 0; i < 120 * 25; i++) {
      g.step({ steer: i % 1200 < 600 ? 0.35 : -0.6, throttle: 1, brake: 0 });
      hits += g.takeEvents().filter((e) => e.type === 'hit').length;
      const p = projectLocal(g.track, g.car.x, g.car.z, g.car.hint);
      expect(Math.abs(p.lateral)).toBeLessThanOrEqual(BARRIER_LIMIT + 1e-6);
    }
    expect(BARRIER_LIMIT).toBeLessThan(BARRIER_OFFSET);
    expect(hits).toBeGreaterThan(0);
  });

  it('glances off the barrier instead of sticking to it', () => {
    const g = new Game('100');
    run(g, 3, IDLE);
    // On the start straight, 10 m right of centre, nose 0.35 rad into the right-hand barrier.
    const p = pointAt(g.track, -70);
    const rx = -Math.sin(p.heading);
    const rz = Math.cos(p.heading);
    g.car.x = p.x + rx * 10;
    g.car.z = p.z + rz * 10;
    g.car.hint = projectLocal(g.track, g.car.x, g.car.z, 0).index;
    g.car.heading = p.heading + 0.35;
    g.car.vx = Math.cos(g.car.heading) * 30;
    g.car.vz = Math.sin(g.car.heading) * 30;
    let hits = 0;
    for (let i = 0; i < 180; i++) {
      g.step(GAS);
      hits += g.takeEvents().filter((e) => e.type === 'hit').length;
    }
    expect(hits).toBeGreaterThan(0);
    // Still rolling at grass speed (about 15+ m/s) rather than pinned to the wall.
    expect(g.devState().speed / 3.6).toBeGreaterThan(15);
    // Nose now parallel to the barrier.
    const q = projectLocal(g.track, g.car.x, g.car.z, g.car.hint);
    expect(Math.abs(g.car.heading - Math.atan2(q.tz, q.tx))).toBeLessThan(0.05);
  });

  it('cannot gain laps by driving backwards', () => {
    const g = new Game('9');
    run(g, 3, IDLE);
    run(g, 30, { steer: 0, throttle: 0, brake: 1 });
    expect(g.race.lapsDone).toBe(0);
    expect(g.race.progress).toBeLessThan(0);
  });

  it('warns when driving the wrong way', () => {
    const g = new Game('9');
    run(g, 3, IDLE);
    run(g, 1, GAS);
    expect(g.wrongWay).toBe(0);
    // Spin the car round on the spot and drive off.
    g.car.heading += Math.PI;
    g.car.vx = 0;
    g.car.vz = 0;
    run(g, 1.5, GAS);
    expect(g.wrongWay).toBeGreaterThan(0.5);
    // Turning back the right way clears the warning.
    g.car.heading -= Math.PI;
    g.car.vx = 0;
    g.car.vz = 0;
    run(g, 1.5, GAS);
    expect(g.wrongWay).toBe(0);
  });

  it('restart() resets the race on the same circuit; setSeed() makes a new circuit', () => {
    const g = new Game('100');
    run(g, 10, GAS);
    expect(g.phase).toBe('racing');
    const length = g.track.length;
    g.restart();
    expect(g.phase).toBe('countdown');
    expect(g.track.length).toBe(length);
    expect(g.devState().speed).toBe(0);
    expect(g.race.lapTimes).toEqual([]);
    g.setSeed('200');
    expect(g.seed).toBe('200');
    expect(g.track.length).not.toBe(length);
    expect(g.phase).toBe('countdown');
  });

  it('plays the same at 60 Hz, 120 Hz and 144 Hz', () => {
    const results = [60, 120, 144].map((hz) => {
      const g = new Game('321');
      const stepper = new FixedStepper(SIM_DT);
      const frames = Math.round(12 * hz);
      for (let f = 0; f < frames; f++) {
        stepper.advance(1 / hz, () => g.step(autopilot(g)));
      }
      return { steps: g.steps, x: g.car.x, z: g.car.z, laps: g.race.lapsDone };
    });
    expect(results[0].steps).toBe(12 * 120);
    for (const r of results) {
      expect(Math.abs(r.steps - results[0].steps)).toBeLessThanOrEqual(1);
    }
    // Same step count gives bit-identical positions.
    const same = results.filter((r) => r.steps === results[0].steps);
    for (const r of same) {
      expect(r.x).toBe(results[0].x);
      expect(r.z).toBe(results[0].z);
    }
  });

  it('emits countdown, go, lap and finish events in order', () => {
    const g = new Game('2');
    const types: string[] = [];
    let steps = 0;
    while (g.phase !== 'finished' && steps < 120 * 360) {
      g.step(autopilot(g));
      steps++;
      for (const e of g.takeEvents()) if (e.type !== 'hit') types.push(e.type);
    }
    expect(types).toEqual(['reset', 'count', 'count', 'count', 'go', 'lap', 'lap', 'lap', 'finish']);
  });
});
