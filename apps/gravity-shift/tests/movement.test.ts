import { describe, expect, it } from 'vitest';
import { GravityShiftSim } from '../src/game/sim.js';
import tuning from '../src/game/tuning.json';

const KEYS = ['left', 'right', 'jump', 'flip', 'restart'] as const;
const shipped = tuning as Record<string, number | boolean>;

/** Seeded key script from a linear congruential generator. Never Math.random. */
function script(seed: number, steps: number): Array<{ key: string; down: boolean; hold: number }> {
  let s = seed >>> 0;
  const next = (): number => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
  return Array.from({ length: steps }, () => ({ key: KEYS[Math.floor(next() * KEYS.length)]!, down: next() < 0.5, hold: Math.floor(next() * 12) }));
}

/** Plays a script and folds every tick's snapshot and events into an FNV-1a digest. */
function play(level: string, seed: number, steps: number, params: Record<string, number | boolean> = {}) {
  const sim = new GravityShiftSim();
  sim.reset(7, { ...shipped, ...params }, { level });
  let h = 0x811c9dc5;
  const fold = (text: string): void => {
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
  };
  let ticks = 0;
  for (const a of script(seed, steps)) {
    sim.setInput(a.key, a.down);
    for (let i = 0; i <= a.hold; i++) {
      sim.step();
      ticks++;
      fold(JSON.stringify(sim.snapshot()));
      fold(JSON.stringify(sim.drainEvents()));
    }
  }
  return { digest: h >>> 0, ticks, final: sim.snapshot() };
}

/** One jump on the flat lab, jump held until landing. Returns the rise and the ticks from apex to landing. */
function hop(params: Record<string, number | boolean>): { height: number; fallTicks: number } {
  const sim = new GravityShiftSim();
  sim.reset(7, { ...shipped, ...params }, { level: 'lab-flat' });
  const start = Number(sim.snapshot()['player.y']);
  sim.setInput('jump', true);
  const log: Array<{ y: number; grounded: boolean }> = [];
  for (let i = 0; i < 240; i++) {
    sim.step();
    const s = sim.snapshot();
    log.push({ y: Number(s['player.y']), grounded: s['player.grounded'] === true });
  }
  const apex = log.reduce((best, s, i) => (s.y < log[best]!.y ? i : best), 0);
  const land = log.findIndex((s, i) => i > apex && s.grounded);
  return { height: start - log[apex]!.y, fallTicks: land - apex };
}

describe('Gravity Shift movement with the shipped tuning', () => {
  it('reproduces the recorded runs digest for digest', () => {
    const level1 = play('level-1', 1, 250);
    expect(level1.ticks).toBe(1616);
    expect(level1.digest).toBe(4135533262);
    expect(level1.final).toEqual({
      tick: 1616, 'player.x': 70, 'player.y': 144.83, 'player.vx': 0, 'player.vy': -720, 'player.grounded': false, 'player.alive': true, 'player.gravitySign': -1,
      'player.jumpsSinceGround': 0, 'player.deadDrift': 0, 'player.atSpawn': false, 'level.id': 'level-1', 'keys.collected': 0, 'keys.total': 1, 'game.won': false, 'game.deaths': 4,
    });

    const level2 = play('level-2', 2, 250);
    expect(level2.ticks).toBe(1708);
    expect(level2.digest).toBe(2967428549);

    const spikes = play('lab-spikes', 3, 250);
    expect(spikes.ticks).toBe(1617);
    expect(spikes.digest).toBe(4195661934);
  });

  it('keeps the same digest when movement.fallGravity is set to the gravity', () => {
    expect(play('level-1', 1, 250, { 'movement.fallGravity': 1500 }).digest).toBe(4135533262);
  });

  it('movement.fallGravity makes the fall faster and leaves the rise alone', () => {
    const base = hop({});
    const quick = hop({ 'movement.fallGravity': 3000 });
    expect(quick.height).toBeCloseTo(base.height, 9);
    expect(quick.fallTicks).toBeLessThan(base.fallTicks);
  });
});
