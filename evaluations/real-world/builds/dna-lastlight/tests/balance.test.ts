import { describe, expect, it } from 'vitest';
import { lanternBot } from './bot.js';
import { SEEDS, newSim } from './helpers.js';

function play(seed: number, zombiePaused: boolean) {
  const sim = newSim(seed, { zombiePaused }), bot = lanternBot(sim);
  let ticks = 0;
  while (sim.phase === 'playing' && ticks < 60 * 300) { sim.step(bot()); ticks++; }
  return { phase: sim.phase, lit: sim.litCount, seconds: ticks / 60 };
}

describe('playthroughs through the real controller', () => {
  it.each(SEEDS)('seed %i: walking (no teleport) reaches and lights all six lanterns when the zombie is held', (seed) => {
    const r = play(seed, true);
    expect(r).toMatchObject({ phase: 'won', lit: 6 });
    expect(r.seconds).toBeLessThan(150);
  });

  it('a careless bot that ignores the zombie sometimes wins and sometimes loses', () => {
    const results = Array.from({ length: 16 }, (_, i) => play(i + 1, false));
    const wins = results.filter((r) => r.phase === 'won').length;
    expect(wins).toBeGreaterThanOrEqual(4);
    expect(wins).toBeLessThanOrEqual(14);
    for (const r of results) expect(r.phase).not.toBe('playing');
  });
});
