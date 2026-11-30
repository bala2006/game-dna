import { describe, expect, it } from 'vitest';
import { CONTRACTS, DT, ticks } from '../src/contracts.js';
import { TOUCH_LAYOUT } from '../src/controls.js';
import { assertEvent } from '../src/kit/contracts.js';
import { buildCar, CAR_PRESETS, measureCar } from '../src/kit/vehicle.js';
import { COUNTDOWN_TICKS } from '../src/sim.js';
import { MAX_WHEEL_ANGLE, RACE, TRACK } from '../src/tuning.js';
import { autoRace, newSim, skipCountdown } from './helpers.js';

describe('contracts', () => {
  it('fix the timestep and countdown at the contract rate', () => {
    expect(DT).toBe(1 / 60);
    expect(CONTRACTS.simulation.hz).toBe(60);
    expect(COUNTDOWN_TICKS).toBe(ticks(RACE.countdownMs));
    expect(CONTRACTS.simulation.order).toEqual(['input', 'vehicle', 'barriers', 'race']);
  });

  it('match the track tuning for road, curb, barrier and flat band', () => {
    const s = CONTRACTS.spatial.scales;
    expect(s.roadWidth).toBe(TRACK.roadHalf * 2);
    expect(s.curbWidth).toBe(TRACK.curb);
    expect(s.barrierOffset).toBe(TRACK.barrier);
    expect(s.flatBand).toBe(TRACK.flatBand);
    // Racing profile: road 12-15 m, barrier 5-8 m past the edge.
    expect(s.roadWidth).toBeGreaterThanOrEqual(12);
    expect(s.barrierOffset - TRACK.roadHalf).toBeGreaterThanOrEqual(5);
    expect(s.barrierOffset - TRACK.roadHalf).toBeLessThanOrEqual(8);
  });

  it('declare every event a race emits, including barrier hits', () => {
    const sim = newSim(1);
    const types = new Set(autoRace(sim).map((e) => e.type));
    const crash = newSim(1);
    skipCountdown(crash);
    const p = crash.track.frames.at(300);
    crash.place(p.x, p.z, Math.atan2(p.tangent.x, p.tangent.z) + 0.9, 35);
    for (let i = 0; i < 120; i++) {
      crash.step({ steer: 0, throttle: 1, brake: 0, drift: false });
      for (const e of crash.drainEvents()) types.add(e.type);
    }
    expect([...types].sort()).toEqual([...CONTRACTS.events].sort());
    for (const t of types) expect(() => assertEvent(CONTRACTS, t)).not.toThrow();
    expect(sim.events.rejected).toBe(0);
    expect(sim.events.dropped).toBe(0);
  });

  it('size the car body like its preset: the scales the barriers use', () => {
    const car = buildCar({ preset: 'coupe' });
    const size = measureCar(car);
    expect(size.length).toBeCloseTo(CAR_PRESETS.coupe.length, 1);
    expect(Math.abs(size.length - CONTRACTS.spatial.scales.carLength) / CONTRACTS.spatial.scales.carLength).toBeLessThan(0.02);
    expect(Math.abs(size.width - CONTRACTS.spatial.scales.carWidth) / CONTRACTS.spatial.scales.carWidth).toBeLessThan(0.02);
    expect(MAX_WHEEL_ANGLE).toBeLessThan(0.6);
  });

  it('keep every touch target at or above the minimum size', () => {
    for (const b of TOUCH_LAYOUT.buttons) {
      const w = 'width' in b ? b.width : b.size, h = 'height' in b ? b.height : b.size;
      expect(Math.min(w, h)).toBeGreaterThanOrEqual(CONTRACTS.interaction.minTouchTargetPx);
    }
  });
});
