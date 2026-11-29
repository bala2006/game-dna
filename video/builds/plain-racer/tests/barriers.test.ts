import { describe, expect, it } from 'vitest';
import { BARRIER_LIMIT, createCar, speedOf, stepCar, type CarState } from '../src/core/car';
import { SIM_STEP } from '../src/core/constants';
import { autopilot } from '../src/core/autopilot';
import { Race } from '../src/core/race';
import { racingRace, runFor, track } from './helpers';

/** A car on a fairly straight bit of track, aimed `angle` radians to the right of the road at `speed`. */
function carAimedAtBarrier(angle: number, speed: number): CarState {
  const t = track();
  // Find the straightest stretch for a clean setup.
  let bestS = 0;
  let bestK = Infinity;
  for (let s = 0; s < t.length; s += 8) {
    let k = 0;
    for (let d = 0; d < 60; d += 4) k += t.curvatureAt(s + d);
    if (k < bestK) {
      bestK = k;
      bestS = s;
    }
  }
  const car = createCar(t, bestS);
  car.heading -= angle; // heading decreases to the right
  car.vx = Math.sin(car.heading) * speed;
  car.vz = Math.cos(car.heading) * speed;
  return car;
}

const GAS = { steer: 0, throttle: 1, brake: 0 };

describe('barriers', () => {
  it('keep the car within the barrier limit and push it back onto the road', () => {
    const t = track();
    const car = carAimedAtBarrier(0.6, 35);
    let hits = 0;
    for (let i = 0; i < 240; i++) {
      if (stepCar(car, GAS, SIM_STEP, t)) hits++;
      const p = t.project(car.x, car.z, car.seg);
      expect(p.dist).toBeLessThanOrEqual(BARRIER_LIMIT + 1e-6);
    }
    expect(hits).toBeGreaterThan(0);
  });

  it('cost speed on impact compared with the same car on open road', () => {
    const t = track();
    const hitCar = carAimedAtBarrier(0.6, 35);
    const freeCar = carAimedAtBarrier(0, 35);
    let impact = 0;
    for (let i = 0; i < 120; i++) {
      const hit = stepCar(hitCar, GAS, SIM_STEP, t);
      if (hit) impact = Math.max(impact, hit.impact);
      stepCar(freeCar, GAS, SIM_STEP, t);
    }
    expect(impact).toBeGreaterThan(10);
    expect(speedOf(hitCar)).toBeLessThan(speedOf(freeCar) * 0.8);
  });

  it('reflect the velocity away from the wall', () => {
    const t = track();
    const car = carAimedAtBarrier(0.6, 35);
    let hitAt = -1;
    for (let i = 0; i < 240 && hitAt < 0; i++) {
      const hit = stepCar(car, { steer: 0, throttle: 0, brake: 0 }, SIM_STEP, t);
      if (hit && hit.impact > 0) hitAt = i;
    }
    expect(hitAt).toBeGreaterThanOrEqual(0);
    const p = t.project(car.x, car.z, car.seg);
    const outward = car.vx * p.ox + car.vz * p.oz;
    expect(outward).toBeLessThanOrEqual(0);
  });

  it('emit hit events through the race and hold for every heading', () => {
    for (const side of [1, -1]) {
      const race = racingRace();
      race.car = carAimedAtBarrier(0.7 * side, 30);
      const ev = runFor(race, 2, { steer: side, throttle: 1, brake: 0 });
      expect(ev.some((e) => e.type === 'hit')).toBe(true);
      expect(Math.abs(race.car.lateral)).toBeLessThanOrEqual(BARRIER_LIMIT + 1e-6);
    }
  });
});

describe('automatic driver', () => {
  it.each(['test-seed', 'ridge', '42'])('completes three laps on seed %s', (seed) => {
    const race = new Race(track(seed));
    let steps = 0;
    while (race.phase !== 'finished' && steps < 400 / SIM_STEP) {
      race.step(SIM_STEP, autopilot(race.track, race.car));
      steps++;
    }
    expect(race.phase).toBe('finished');
    expect(race.lapTimes).toHaveLength(3);
  });

  it('is deterministic', () => {
    const run = () => {
      const race = new Race(track('det'));
      for (let i = 0; i < 30 / SIM_STEP; i++) race.step(SIM_STEP, autopilot(race.track, race.car));
      return [race.car.x, race.car.z, race.car.heading];
    };
    expect(run()).toEqual(run());
  });
});
