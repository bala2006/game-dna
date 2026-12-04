import { describe, expect, it } from 'vitest';
import { DT, LIVERIES, NUM_CARS, TOTAL_LAPS, createCarState, type CarState } from '../../src/contracts';
import { createTrack } from '../../src/track/track';
import { stepCar, resolveCarContacts } from '../../src/sim/physics';
import { createRace, startCountdown, stepRace, raceInputAllowed } from '../../src/race/race';
import { createAIDriver, driveAI } from '../../src/race/ai';

function runRace(seed: number) {
  const track = createTrack();
  const cars: CarState[] = [];
  for (let i = 0; i < NUM_CARS; i++) {
    const g = track.grid[i];
    const c = createCarState(i, LIVERIES[i], i === 0, g.x, g.z, g.heading);
    const p = track.project(c.x, c.z); c.trackIndex = p.index; c.trackS = p.s; c.trackLat = p.lat;
    cars.push(c);
  }
  const ais = cars.map((c, i) => createAIDriver(c, track, [0.96, 0.97, 0.95, 0.94, 0.92, 0.9, 0.88, 0.86][i], seed * 31 + i));
  const race = createRace(track, cars, TOTAL_LAPS, seed);
  startCountdown(race);
  let maxLat = 0, hits = 0, grassTicks = 0, ticks = 0, overtakes = 0;
  let lastOrder = race.order.map((c) => c.id).join();
  while (ticks < 60 * 600 && !cars.every((c) => c.finished)) {
    const allowed = raceInputAllowed(race);
    for (const c of cars) stepCar(c, allowed ? driveAI(ais[c.id], c, cars, track, DT) : { steer: 0, throttle: 0, brake: 0 }, DT, track);
    resolveCarContacts(cars);
    stepRace(race, track, DT);
    for (const e of race.events) if (e.type === 'hit') hits++;
    for (const c of cars) { maxLat = Math.max(maxLat, Math.abs(c.trackLat)); if (c.surface === 'grass') grassTicks++; }
    const o = race.order.map((c) => c.id).join();
    if (o !== lastOrder && race.phase === 'racing') { overtakes++; lastOrder = o; }
    ticks++;
  }
  return { track, cars, race, maxLat, hits, grassTicks, ticks, overtakes };
}

describe('full race with real physics and AI', () => {
  it('all 8 cars finish 3 laps inside the barriers with sensible lap times', () => {
    const r = runRace(1);
    const laps = r.cars.map((c) => c.bestLapTime.toFixed(2));
    console.log('best laps', laps.join(' '), 'maxLat', r.maxLat.toFixed(2), 'hits', r.hits, 'grassTicks', r.grassTicks, 'orderChanges', r.overtakes, 'secs', (r.ticks / 60).toFixed(0));
    for (const c of r.cars) {
      expect(c.finished).toBe(true);
      expect(c.lap).toBe(TOTAL_LAPS);
      expect(c.bestLapTime).toBeGreaterThan(45);
      expect(c.bestLapTime).toBeLessThan(90);
    }
    expect(r.maxLat).toBeLessThan(r.track.barrierOffset);
    const positions = r.race.order.map((c) => c.position);
    expect(positions).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});
