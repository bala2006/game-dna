import { describe, expect, it } from 'vitest';
import { CAR_DIMS, DT, TOP_SPEED, type CarState, type DriveInput } from '../../src/contracts';
import { createTrack } from '../../src/track/track';
import { computeRacingLine, createAIDriver, driveAI, type AIDriver } from '../../src/race/ai';
import { createRace, raceInputAllowed, startCountdown, stepRace } from '../../src/race/race';
import { kinematicStep, makeCar, placeAt, placeOnGrid } from './helpers';

const track = createTrack();
const BOUND = track.halfWidth + track.kerbWidth + 1;
const IDLE: DriveInput = { steer: 0, throttle: 0, brake: 0 };

interface RunResult { cars: CarState[]; maxLat: number; time: number; minSep: number; overlapTicks: number; trace: number[] }

/** Full race with AI drivers on the kinematic test car: countdown, then race until all finish or maxTime. */
function runRace(skills: number[], laps: number, seed = 42, maxTime = 400, playerIsAI = true): RunResult {
  const cars = skills.map((_, i) => makeCar(i, i === 0 && playerIsAI));
  cars.forEach((c, i) => placeOnGrid(c, track, i));
  const ais: AIDriver[] = cars.map((c, i) => createAIDriver(c, track, skills[i], seed + i));
  const race = createRace(track, cars, laps, seed);
  startCountdown(race);
  let maxLat = 0, minSep = Infinity, overlapTicks = 0;
  const trace: number[] = [];
  for (let tick = 0; tick < maxTime / DT; tick++) {
    const allowed = raceInputAllowed(race);
    const inputs = cars.map((c, i) => (allowed ? driveAI(ais[i], c, cars, track, DT) : IDLE));
    cars.forEach((c, i) => { if (!c.finished) kinematicStep(c, inputs[i], DT, track); });
    stepRace(race, track, DT);
    if (race.phase === 'countdown') continue;
    for (const c of cars) {
      if (c.finished) continue;
      maxLat = Math.max(maxLat, Math.abs(c.trackLat));
      trace.push(c.x, c.z, c.speed);
    }
    for (let a = 0; a < cars.length; a++) for (let b = a + 1; b < cars.length; b++) {
      if (cars[a].finished || cars[b].finished) continue;
      const d = Math.hypot(cars[a].x - cars[b].x, cars[a].z - cars[b].z);
      minSep = Math.min(minSep, d);
      if (d < CAR_DIMS.width) overlapTicks++;
    }
    if (cars.every((c) => c.finished)) break;
  }
  return { cars, maxLat, time: race.time, minSep, overlapTicks, trace };
}

describe('racing line and speed profile', () => {
  it('line stays inside the road and swings outside-inside-outside through corners', () => {
    const line = computeRacingLine(track);
    expect(line.limit).toBeCloseTo(track.halfWidth - 1.3, 6);
    let max = 0;
    for (const o of line.offset) max = Math.max(max, Math.abs(o));
    expect(max).toBeLessThanOrEqual(line.limit + 1e-9);
    // at the tightest centerline corner the line sits on the inside (same sign as the curvature)
    let iMax = 0;
    track.samples.forEach((s, i) => { if (Math.abs(s.curvature) > Math.abs(track.samples[iMax].curvature)) iMax = i; });
    expect(Math.sign(line.offset[iMax])).toBe(Math.sign(track.samples[iMax].curvature));
    expect(Math.abs(line.offset[iMax])).toBeGreaterThan(line.limit * 0.5);
    // the line is straighter than the centerline
    const sumK = (arr: ArrayLike<number>) => { let a = 0; for (let i = 0; i < arr.length; i++) a += arr[i] * arr[i]; return a; };
    expect(sumK(line.curvature)).toBeLessThan(sumK(track.samples.map((s) => s.curvature)) * 0.9);
  });

  it('profile respects grip, top speed and skill', () => {
    const car = makeCar(1);
    const fast = createAIDriver(car, track, 1, 1), slow = createAIDriver(car, track, 0, 1);
    let lower = 0;
    for (let i = 0; i < fast.speedProfile.length; i++) {
      expect(fast.speedProfile[i]).toBeLessThanOrEqual(TOP_SPEED + 1e-9);
      expect(slow.speedProfile[i]).toBeLessThanOrEqual(fast.speedProfile[i] + 1e-9);
      if (slow.speedProfile[i] < fast.speedProfile[i] - 0.5) lower++;
    }
    expect(lower).toBeGreaterThan(100);
  });
});

describe('AI driving on a grip-bounded kinematic car', () => {
  it('completes a lap of createTrack() inside halfWidth + kerbWidth + 1', () => {
    const r = runRace([1], 1);
    const car = r.cars[0];
    expect(car.finished).toBe(true);
    expect(car.lap).toBe(1);
    expect(r.maxLat).toBeLessThanOrEqual(BOUND);
    // plausible race pace on a ~3.25 km lap: average above 40 m/s
    expect(car.finishTime).toBeLessThan(track.length / 40);
    console.log(`AI lap ${car.finishTime.toFixed(2)} s, max |lat| ${r.maxLat.toFixed(2)} m, track ${track.length.toFixed(0)} m`);
  });

  it('is deterministic for a seed and inputs', () => {
    const a = runRace([0.3, 0.7], 1, 9), b = runRace([0.3, 0.7], 1, 9);
    expect(a.trace).toEqual(b.trace);
    expect(a.cars.map((c) => c.finishTime)).toEqual(b.cars.map((c) => c.finishTime));
  });

  it('higher skill laps faster; low skill still stays on track', () => {
    const hi = runRace([1], 1, 5), lo = runRace([0], 1, 5);
    expect(hi.cars[0].finishTime).toBeLessThan(lo.cars[0].finishTime);
    expect(lo.maxLat).toBeLessThanOrEqual(BOUND);
  });

  it('eight cars race three laps from the grid without driving through each other', () => {
    const skills = [0.95, 0.55, 0.9, 0.6, 0.8, 0.7, 0.65, 0.75];
    const r = runRace(skills, 3, 3, 600);
    expect(r.cars.every((c) => c.finished)).toBe(true);
    expect(r.maxLat).toBeLessThanOrEqual(BOUND);
    // the kinematic test car has no car contact, so this measures racecraft alone
    console.log(`8 cars: overlap ticks ${r.overlapTicks}, min separation ${r.minSep.toFixed(2)} m, times ${r.cars.map((c) => c.finishTime.toFixed(1)).join(' ')}`);
    expect(r.overlapTicks).toBeLessThan(60);
  });

  it('a faster car catches and passes a slower one without contact', () => {
    const slow = makeCar(1), fast = makeCar(2);
    placeAt(slow, track, 200, 0, 30);
    placeAt(fast, track, 150, 0, 30);
    const cars = [slow, fast];
    const aiSlow = createAIDriver(slow, track, 0.5, 1), aiFast = createAIDriver(fast, track, 1, 2);
    for (let i = 0; i < aiSlow.speedProfile.length; i++) aiSlow.speedProfile[i] *= 0.75;
    let overlap = 0, passedAt = -1;
    for (let t = 0; t < 60 / DT; t++) {
      const a = driveAI(aiSlow, slow, cars, track, DT), b = driveAI(aiFast, fast, cars, track, DT);
      kinematicStep(slow, a, DT, track);
      kinematicStep(fast, b, DT, track);
      if (Math.hypot(slow.x - fast.x, slow.z - fast.z) < CAR_DIMS.width + 0.2) overlap++;
      const lead = track.ahead(slow.trackS, fast.trackS);
      if (passedAt < 0 && lead > 20 && lead < 500) passedAt = t * DT;
      expect(Math.abs(fast.trackLat)).toBeLessThanOrEqual(BOUND);
    }
    expect(passedAt).toBeGreaterThan(0);
    expect(overlap).toBe(0);
  });

  it('recovers from off track facing the wrong way', () => {
    const car = makeCar(0, true);
    placeAt(car, track, 400, track.halfWidth + 6, 0);
    car.heading += 2.2;
    const ai = createAIDriver(car, track, 0.8, 1);
    const s0 = car.trackS;
    let back = false;
    for (let t = 0; t < 20 / DT; t++) {
      kinematicStep(car, driveAI(ai, car, [car], track, DT), DT, track);
      if (track.ahead(s0, car.trackS) > 150 && track.ahead(s0, car.trackS) < 1000 && Math.abs(car.trackLat) < track.halfWidth) { back = true; break; }
    }
    expect(back).toBe(true);
  });

  it('reverses out when stuck against a barrier for more than 2 s', () => {
    const car = makeCar(0, true);
    placeAt(car, track, 400, track.halfWidth + 2, 0);
    car.heading += 1.4; // nose into the left barrier
    const ai = createAIDriver(car, track, 0.8, 1);
    let firstReverse = -1;
    for (let t = 0; t < 4 / DT; t++) {
      const inp = driveAI(ai, car, [car], track, DT);
      car.impact = inp.throttle > 0 ? 4 : 0; // the wall holds the car still while it pushes
      car.speed = 0; car.vx = 0; car.vz = 0;
      if (inp.brake === 1 && inp.throttle === 0 && firstReverse < 0) firstReverse = t * DT;
    }
    expect(firstReverse).toBeGreaterThan(2);
    expect(firstReverse).toBeLessThan(2.5);
  });
});
