import { describe, expect, it } from 'vitest';
import { DT, MARKER_COUNT } from '../src/contracts.js';
import { buildLayout, type Layout } from '../src/layout.js';
import { TrailSim, type SimEvent } from '../src/sim.js';
import { run, SEEDS, settle, walkTo } from './helpers.js';

/** Teleports next to each marker in turn and presses interact once. */
function collectAll(sim: TrailSim, events: SimEvent[]): void {
  for (let i = 0; i < MARKER_COUNT; i++) {
    sim.standAtMarker(i, 0.8);
    run(sim, 1, () => ({ interact: true, start: true }));
    run(sim, 20);
    events.push(...sim.drainEvents());
  }
}

/** Walks the real route from spawn: along the trail to each marker's trail point, then its approach waypoints. */
function walkRoute(sim: TrailSim, layout: Layout, onTick: () => void): void {
  const { frames } = layout;
  const order = [...layout.markers].sort((a, b) => a.s - b.s);
  let s = 4;
  for (const m of order) {
    for (let d = s + 4; d < m.s; d += 4) {
      expect(walkTo(sim, frames.at(d), { arrive: 1.2, sprint: true, onTick })).toBe(true);
    }
    s = m.s;
    const path = m.approach;
    for (let k = 0; k < path.length; k++) {
      const last = k === path.length - 1;
      expect(walkTo(sim, path[k]!, { arrive: last ? 0.7 : 0.35, sprint: false, onTick })).toBe(true);
    }
    settle(sim, 20);
    expect(sim.distanceToMarker(m.index)).toBeLessThanOrEqual(1.2);
    run(sim, 1, () => ({ interact: true }));
    onTick();
    expect(sim.collected[m.index]).toBe(true);
    if (sim.phase !== 'playing') break; // the eighth marker finished the run
    for (let k = path.length - 2; k >= 0; k--) expect(walkTo(sim, path[k]!, { arrive: 0.35, onTick })).toBe(true);
  }
}

describe('FINISH-01: the run finishes exactly once, on the eighth marker, and the timer stops', () => {
  it('fires finish once, on the tick of the eighth collect', () => {
    for (const seed of SEEDS) {
      const sim = new TrailSim(buildLayout(seed));
      const events: SimEvent[] = [];
      collectAll(sim, events);
      const collects = events.filter((e) => e.type === 'collect');
      const finishes = events.filter((e) => e.type === 'finish');
      expect(collects).toHaveLength(MARKER_COUNT);
      expect(finishes).toHaveLength(1);
      expect(finishes[0]!.tick).toBe(collects[MARKER_COUNT - 1]!.tick);
      expect(sim.phase).toBe('finished');
      expect(sim.state().finished).toBe(true);
      expect(sim.count).toBe(MARKER_COUNT);
    }
  });

  it('never fires before the eighth marker', () => {
    const sim = new TrailSim(buildLayout(7));
    const events: SimEvent[] = [];
    for (let i = 0; i < MARKER_COUNT - 1; i++) {
      sim.standAtMarker(i, 0.8);
      run(sim, 1, () => ({ interact: true, start: true }));
      events.push(...sim.drainEvents());
      expect(sim.phase).toBe('playing');
    }
    expect(events.some((e) => e.type === 'finish')).toBe(false);
    expect(sim.count).toBe(MARKER_COUNT - 1);
  });

  it('stops the timer and ignores further presses after the finish', () => {
    const sim = new TrailSim(buildLayout(42));
    const events: SimEvent[] = [];
    collectAll(sim, events);
    const frozen = sim.ticks;
    // The 20 ticks run after the eighth collect are not counted: the timer stopped on the finish tick.
    expect(sim.finishTick).toBe(frozen);
    expect(sim.state().time).toBeCloseTo(frozen * DT, 9);
    for (let i = 0; i < MARKER_COUNT; i++) {
      sim.standAtMarker(i, 0.5);
      run(sim, 30, (t) => ({ interact: t % 3 === 0, moveY: 1, jump: t % 10 === 0, pause: t === 5 }));
    }
    events.push(...sim.drainEvents());
    expect(sim.ticks).toBe(frozen);
    expect(sim.count).toBe(MARKER_COUNT);
    expect(events.filter((e) => e.type === 'finish')).toHaveLength(1);
    expect(sim.phase).toBe('finished');
  });

  it('times only play: ticks advance while playing and stop while paused', () => {
    const sim = new TrailSim(buildLayout(1));
    run(sim, 30);
    expect(sim.ticks).toBe(0);
    run(sim, 1, () => ({ start: true }));
    run(sim, 59);
    expect(sim.ticks).toBe(60);
    run(sim, 1, () => ({ pause: true }));
    run(sim, 120);
    expect(sim.ticks).toBe(60);
    run(sim, 1, () => ({ resume: true }));
    expect(sim.ticks).toBe(61);
  });

  it('reset starts a fresh run that can finish once again', () => {
    const sim = new TrailSim(buildLayout(2024));
    const events: SimEvent[] = [];
    collectAll(sim, events);
    run(sim, 1, () => ({ reset: true }));
    expect(sim.state()).toMatchObject({ count: 0, ticks: 0, phase: 'ready', finished: false });
    expect(sim.body.x).toBe(sim.layout.spawn.x);
    const again: SimEvent[] = [];
    collectAll(sim, again);
    expect(again.filter((e) => e.type === 'finish')).toHaveLength(1);
  });

  it('a walked route from spawn reaches all eight markers on foot, through the barn doorway, and finishes once', () => {
    for (const seed of [1, 42]) {
      const layout = buildLayout(seed);
      const sim = new TrailSim(layout);
      const events: SimEvent[] = [];
      let worst = 0;
      walkRoute(sim, layout, () => {
        worst = Math.max(worst, sim.collider.penetration(sim.body.x, sim.body.z, 0.3));
        events.push(...sim.drainEvents());
      });
      events.push(...sim.drainEvents());
      expect(sim.count).toBe(MARKER_COUNT);
      expect(events.filter((e) => e.type === 'finish')).toHaveLength(1);
      expect(sim.phase).toBe('finished');
      expect(worst).toBeLessThan(1e-6);
      // At 3-5.5 m/s a full loop takes a few minutes of play.
      expect(sim.ticks * DT).toBeGreaterThan(60);
    }
  });

  it('replays identically: same seed and inputs give the same state', () => {
    const play = () => {
      const sim = new TrailSim(buildLayout(7));
      run(sim, 900, (t) => ({ start: true, moveY: 1, moveX: Math.sin(t / 50), sprint: t % 200 < 100, jump: t % 97 === 0, cameraYaw: t / 300 }));
      return sim.state();
    };
    expect(play()).toEqual(play());
  });
});
