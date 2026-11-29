import { describe, expect, it } from 'vitest';
import { SCALES } from '../src/contracts.js';
import { buildLayout } from '../src/layout.js';
import { TrailSim } from '../src/sim.js';
import { run, SEEDS, walkTo } from './helpers.js';

const start = (sim: TrailSim) => run(sim, 1, () => ({ start: true }));

describe('COLLECT-01: a marker is collected only by pressing interact within 1.2 m', () => {
  it('uses a 1.2 m reach from the contract', () => {
    expect(SCALES.interactReach).toBe(1.2);
  });

  it('collects every marker on a press from 1.1 m, for several seeds', () => {
    for (const seed of SEEDS) {
      const layout = buildLayout(seed);
      for (let i = 0; i < layout.markers.length; i++) {
        const sim = new TrailSim(layout);
        start(sim);
        expect(sim.standAtMarker(i, 1.1)).toBe(true);
        expect(sim.distanceToMarker(i)).toBeCloseTo(1.1, 9);
        run(sim, 1, () => ({ interact: true, cameraYaw: sim.body.facing }));
        expect(sim.count).toBe(1);
        expect(sim.collected[i]).toBe(true);
        const events = sim.drainEvents().filter((e) => e.type === 'collect');
        expect(events).toHaveLength(1);
        expect(events[0]?.payload).toEqual({ index: i, count: 1 });
      }
    }
  });

  it('collects at 1.19 m and not at 1.21 m', () => {
    const layout = buildLayout(7);
    for (const [d, expected] of [[1.19, 1], [1.21, 0]] as const) {
      const sim = new TrailSim(layout);
      start(sim);
      sim.standAtMarker(2, d);
      run(sim, 1, () => ({ interact: true }));
      expect(sim.count).toBe(expected);
    }
  });

  it('does nothing while standing next to a marker without a press', () => {
    for (const seed of SEEDS) {
      const sim = new TrailSim(buildLayout(seed));
      start(sim);
      sim.standAtMarker(0, 0.5);
      expect(sim.nearMarker).toBe(0);
      run(sim, 600, (t) => ({ cameraYaw: sim.body.facing, sprint: t % 2 === 0, jump: t % 120 === 0 }));
      expect(sim.count).toBe(0);
      expect(sim.collected.every((c) => !c)).toBe(true);
    }
  });

  it('does nothing when interact is pressed from further away', () => {
    const layout = buildLayout(42);
    for (const d of [1.25, 1.5, 2, 4]) {
      const sim = new TrailSim(layout);
      start(sim);
      sim.standAtMarker(3, d);
      expect(sim.nearMarker).toBe(-1);
      run(sim, 1, () => ({ interact: true }));
      expect(sim.count).toBe(0);
    }
  });

  it('a press from too far is not remembered when the player then walks up', () => {
    const layout = buildLayout(42);
    const sim = new TrailSim(layout);
    start(sim);
    sim.standAtMarker(1, 2.0);
    run(sim, 1, () => ({ interact: true }));
    const m = layout.markers[1]!;
    walkTo(sim, m, { arrive: 0.4 });
    run(sim, 30);
    expect(sim.distanceToMarker(1)).toBeLessThan(1.2);
    expect(sim.count).toBe(0);
    run(sim, 1, () => ({ interact: true }));
    expect(sim.count).toBe(1);
  });

  it('ignores interact while paused; a first press on the title card starts and counts', () => {
    const sim = new TrailSim(buildLayout(1));
    sim.standAtMarker(0, 0.6);
    run(sim, 1, () => ({ interact: true }));
    // The first press starts the run from the title card and collects in the same tick.
    expect(sim.phase).toBe('playing');
    expect(sim.count).toBe(1);
    sim.standAtMarker(1, 0.6);
    run(sim, 1, () => ({ pause: true }));
    expect(sim.phase).toBe('paused');
    run(sim, 1, () => ({ interact: true }));
    expect(sim.count).toBe(1);
    run(sim, 1, () => ({ pause: true }));
    run(sim, 1, () => ({ interact: true }));
    expect(sim.count).toBe(2);
  });

  it('a marker cannot be collected twice', () => {
    const sim = new TrailSim(buildLayout(2024));
    start(sim);
    sim.standAtMarker(4, 0.7);
    run(sim, 1, () => ({ interact: true }));
    run(sim, 1);
    run(sim, 1, () => ({ interact: true }));
    expect(sim.count).toBe(1);
    expect(sim.drainEvents().filter((e) => e.type === 'collect')).toHaveLength(1);
  });

  it('the prompt target (nearMarker) is set only within reach', () => {
    const sim = new TrailSim(buildLayout(90210));
    start(sim);
    for (const [d, near] of [[0.5, 5], [1.15, 5], [1.3, -1], [3, -1]] as const) {
      sim.standAtMarker(5, d);
      run(sim, 1, () => ({ cameraYaw: sim.body.facing }));
      expect(sim.nearMarker).toBe(near);
    }
  });
});
