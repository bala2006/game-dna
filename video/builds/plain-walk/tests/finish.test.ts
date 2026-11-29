import { describe, expect, it } from 'vitest';
import { BODY_CENTER, Game } from '../src/sim/game';

const spots = Array.from({ length: 8 }, (_, i) => ({ x: i * 10, y: BODY_CENTER, z: 0 }));

describe('finish once', () => {
  it('finishes exactly once, on the eighth marker, and stops the timer', () => {
    const g = new Game(spots);
    let finishCalls = 0;
    let reported = -1;
    g.onFinish = (t) => {
      finishCalls++;
      reported = t;
    };
    g.start();
    for (let i = 0; i < 8; i++) {
      for (let k = 0; k < 60; k++) g.tick(1 / 60);
      expect(g.finished).toBe(false);
      expect(g.interact(i * 10 + 0.5, 0, 0)).toBe(i);
    }
    expect(g.count).toBe(8);
    expect(g.finished).toBe(true);
    expect(finishCalls).toBe(1);
    expect(g.finishEvents).toBe(1);
    expect(reported).toBeCloseTo(8, 5);

    const stopped = g.time;
    for (let k = 0; k < 600; k++) g.tick(1 / 60);
    expect(g.time).toBe(stopped);

    // More presses next to any marker do nothing and never re-finish.
    for (let i = 0; i < 8; i++) expect(g.interact(i * 10, 0, 0)).toBe(-1);
    expect(finishCalls).toBe(1);
    expect(g.finishEvents).toBe(1);
    expect(g.count).toBe(8);
  });

  it('does not finish after seven markers', () => {
    const g = new Game(spots);
    for (let i = 0; i < 7; i++) g.interact(i * 10, 0, 0);
    expect(g.count).toBe(7);
    expect(g.finished).toBe(false);
  });

  it('timer waits for the first action and freezes while paused', () => {
    const g = new Game(spots);
    g.tick(1);
    expect(g.time).toBe(0);
    g.start();
    g.tick(1);
    g.setPaused(true);
    g.tick(5);
    g.setPaused(false);
    g.tick(0.5);
    expect(g.time).toBeCloseTo(1.5, 6);
  });

  it('reset allows exactly one more finish', () => {
    const g = new Game(spots);
    let finishCalls = 0;
    g.onFinish = () => finishCalls++;
    for (let i = 0; i < 8; i++) g.interact(i * 10, 0, 0);
    g.reset();
    expect(g.count).toBe(0);
    expect(g.finished).toBe(false);
    expect(g.time).toBe(0);
    expect(g.markers.every((m) => !m.collected)).toBe(true);
    for (let i = 7; i >= 0; i--) g.interact(i * 10, 0, 0);
    expect(finishCalls).toBe(2);
    expect(g.finishEvents).toBe(1);
  });
});
