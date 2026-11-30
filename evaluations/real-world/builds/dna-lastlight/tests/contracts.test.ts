import { describe, expect, it } from 'vitest';
import { validateContracts } from '../src/kit/contracts.js';
import { CONTRACTS, DT } from '../src/contracts.js';
import { TUNING } from '../src/tuning.js';
import { NAV_CELL } from '../src/layout.js';
import { lanternBot } from './bot.js';
import { newSim } from './helpers.js';

describe('contracts', () => {
  it('validate, and the game reads its sizes and rates from them', () => {
    expect(validateContracts(CONTRACTS)).toEqual([]);
    expect(DT).toBe(1 / CONTRACTS.simulation.hz);
    expect(TUNING.player.radius).toBe(CONTRACTS.spatial.scales.playerRadius);
    expect(TUNING.zombie.radius).toBe(CONTRACTS.spatial.scales.zombieRadius);
    expect(TUNING.world.half).toBe(CONTRACTS.spatial.bounds.max[0]);
    expect(NAV_CELL).toBe(CONTRACTS.spatial.scales.navCell);
  });

  it('every event a full game emits is declared, none is dropped', () => {
    for (const seed of [1, 2, 3]) {
      const sim = newSim(seed), bot = lanternBot(sim), seen = new Set<string>();
      for (let t = 0; t < 60 * 120 && sim.phase === 'playing'; t++) {
        sim.step({ ...bot(), jump: t % 97 === 0 });
        for (const e of sim.events.drain()) seen.add(e.type);
      }
      for (const type of seen) expect(CONTRACTS.events).toContain(type);
      expect(sim.events.rejected).toBe(0);
      expect(sim.events.dropped).toBe(0);
      expect(seen.has('lanternLit')).toBe(true);
    }
  });
});
