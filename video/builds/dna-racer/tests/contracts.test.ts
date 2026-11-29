import { describe, expect, it } from 'vitest';
import { autoDrive } from '../src/autodrive.js';
import { CONTRACTS, COUNTDOWN_TICKS, DT, LAPS } from '../src/contracts.js';
import { stepSeconds } from '../src/kit/contracts.js';
import { CAR_PRESETS } from '../src/kit/vehicle.js';
import { CAR_HALF_LENGTH, CAR_HALF_WIDTH, RaceSim } from '../src/sim.js';
import { BARRIER, buildTrack, ROAD_WIDTH } from '../src/track.js';

describe('contracts', () => {
  it('match the code that uses them', () => {
    expect(DT).toBe(stepSeconds(CONTRACTS));
    expect(DT).toBeCloseTo(1 / 60, 12);
    expect(COUNTDOWN_TICKS).toBe(3 * CONTRACTS.simulation.hz);
    expect(LAPS).toBe(3);
    expect(CONTRACTS.spatial.scales.carLength).toBe(CAR_PRESETS.coupe.length);
    expect(CONTRACTS.spatial.scales.carWidth).toBe(CAR_PRESETS.coupe.width);
    expect(CAR_HALF_LENGTH * 2).toBe(CAR_PRESETS.coupe.length);
    expect(CAR_HALF_WIDTH * 2).toBe(CAR_PRESETS.coupe.width);
    expect(ROAD_WIDTH).toBe(CONTRACTS.spatial.scales.roadWidth);
    expect(BARRIER).toBe(ROAD_WIDTH / 2 + CONTRACTS.spatial.scales.runOff);
  });

  it('declare every event a full race emits', () => {
    const sim = new RaceSim(buildTrack(9)), seen = new Set<string>();
    for (let t = 0; t < 40_000 && sim.phase !== 'finished'; t++) {
      sim.step(autoDrive(sim.track, sim.car));
      for (const e of sim.drainEvents()) seen.add(e.type);
    }
    sim.reset();
    for (const e of sim.drainEvents()) seen.add(e.type);
    expect(sim.events.rejected).toBe(0);
    expect(sim.events.dropped).toBe(0);
    for (const name of seen) expect(CONTRACTS.events).toContain(name);
    for (const name of ['countdown', 'go', 'checkpoint', 'lap', 'finish', 'reset']) expect(seen.has(name)).toBe(true);
  });
});
