import { describe, expect, it } from 'vitest';
import { DT, type CarState, type RaceEvent, type RaceState } from '../../src/contracts';
import { createTrack, type Track } from '../../src/track/track';
import { createRace, isRaceOver, raceInputAllowed, startCountdown, stepRace, FINISH_TIMEOUT } from '../../src/race/race';
import { makeCar, placeAt, placeOnGrid } from './helpers';

const track = createTrack();
const L = track.length;
const cpS = (i: number) => track.at(track.checkpoints[i]).s;

/** Creates a race, runs the countdown to green; returns the race and every event emitted. */
function greenRace(cars: CarState[], laps = 3, seed = 1): { race: RaceState; events: RaceEvent[] } {
  cars.forEach((c, i) => placeOnGrid(c, track, i));
  const race = createRace(track, cars, laps, seed);
  startCountdown(race);
  const events: RaceEvent[] = [];
  for (let i = 0; i < 1000 && race.phase === 'countdown'; i++) {
    stepRace(race, track, DT);
    events.push(...race.events);
  }
  return { race, events };
}

/** Moves `car` forward (or back) by `ds` per tick for `ticks` ticks, stepping the race; collects events. */
function drive(race: RaceState, t: Track, car: CarState, ds: number, ticks: number, lat = 0): RaceEvent[] {
  const out: RaceEvent[] = [];
  for (let i = 0; i < ticks; i++) {
    placeAt(car, t, car.trackS + ds, lat, Math.abs(ds) / DT, ds < 0);
    stepRace(race, t, DT);
    out.push(...race.events);
  }
  return out;
}

const laps = (ev: RaceEvent[], id?: number) => ev.filter((e) => e.type === 'lap' && (id === undefined || e.carId === id));

describe('countdown', () => {
  it('menu blocks input; five lights one per second, then go, deterministic for a seed', () => {
    const run = (seed: number) => {
      const car = makeCar(0, true);
      placeOnGrid(car, track, 0);
      const race = createRace(track, [car], 3, seed);
      expect(race.phase).toBe('menu');
      expect(raceInputAllowed(race)).toBe(false);
      stepRace(race, track, DT);
      expect(race.events).toEqual([]);
      startCountdown(race);
      expect(raceInputAllowed(race)).toBe(false);
      const log: { tick: number; e: RaceEvent }[] = [];
      for (let tick = 1; tick <= 600 && race.phase === 'countdown'; tick++) {
        stepRace(race, track, DT);
        for (const e of race.events) log.push({ tick, e });
      }
      return { race, log };
    };
    const a = run(7), b = run(7);
    expect(a.log).toEqual(b.log);
    const lights = a.log.filter((x) => x.e.type === 'light');
    expect(lights.map((x) => (x.e as { count: number }).count)).toEqual([1, 2, 3, 4, 5]);
    for (let k = 1; k < 5; k++) expect(lights[k].tick - lights[k - 1].tick).toBe(60);
    const go = a.log.filter((x) => x.e.type === 'go');
    expect(go).toHaveLength(1);
    const delay = (go[0].tick - lights[4].tick) * DT;
    expect(delay).toBeGreaterThanOrEqual(0.4 - DT);
    expect(delay).toBeLessThanOrEqual(1.2 + DT);
    expect(a.race.phase).toBe('racing');
    expect(a.race.lights).toBe(0);
    expect(raceInputAllowed(a.race)).toBe(true);
    // the delay is randomized across seeds
    const goTicks = new Set([1, 2, 3, 4, 5, 6].map((s) => run(s).log.find((x) => x.e.type === 'go')?.tick));
    expect(goTicks.size).toBeGreaterThan(1);
  });
});

describe('checkpoints and laps', () => {
  it('first line crossing starts lap 1; each full lap in order counts once; finish once', () => {
    const car = makeCar(0, true);
    const { race } = greenRace([car], 3);
    const ev = drive(race, track, car, 10, Math.ceil((L * 3.6) / 10));
    const lapEv = laps(ev);
    expect(lapEv.map((e) => (e as { lap: number }).lap)).toEqual([1, 2, 3]);
    expect(ev.filter((e) => e.type === 'checkpoint')).toHaveLength((track.checkpoints.length - 1) * 3);
    const fin = ev.filter((e) => e.type === 'finish');
    expect(fin).toEqual([{ type: 'finish', carId: 0, position: 1, time: car.finishTime }]);
    expect(car.finished).toBe(true);
    expect(car.lap).toBe(3);
    expect(race.phase).toBe('finished');
    // lap 1 runs from lights out (includes the run to the line); later laps are exactly one lap long
    const lapTime = (L / 10) * DT;
    expect((lapEv[1] as { lapTime: number }).lapTime).toBeCloseTo(lapTime, 3);
    expect((lapEv[0] as { lapTime: number }).lapTime).toBeGreaterThan(lapTime);
    expect(race.fastestLap?.carId).toBe(0);
  });

  it('skipping a checkpoint (teleport) never counts a lap until it is passed in order', () => {
    const car = makeCar(0, true);
    const { race } = greenRace([car], 3);
    drive(race, track, car, 10, 3); // cross the line, lap 1 underway
    expect(car.nextCheckpoint).toBe(1);
    // drive to 30 m before checkpoint 3, then jump 100 m (teleport) past it
    const ev: RaceEvent[] = [];
    ev.push(...drive(race, track, car, 10, Math.floor((cpS(3) - 30 - car.trackS) / 10)));
    ev.push(...drive(race, track, car, 100, 1));
    expect(car.trackS).toBeGreaterThan(cpS(3));
    // continue around to and past the start line
    ev.push(...drive(race, track, car, 10, Math.ceil((L - car.trackS + 50) / 10)));
    expect(laps(ev)).toHaveLength(0);
    expect(car.lap).toBe(0);
    expect(car.nextCheckpoint).toBe(3);
    // a cut across that is just one big step also does not count
    const big = drive(race, track, car, 59, 1);
    expect(laps(big)).toHaveLength(0);
  });

  it('crossing the line backwards, or driving a whole lap backwards, never adds a lap', () => {
    const car = makeCar(0, true);
    const { race } = greenRace([car], 3);
    let ev = drive(race, track, car, 10, 3);
    ev.push(...drive(race, track, car, -10, 6)); // back over the line
    ev.push(...drive(race, track, car, 10, 6)); // forward over it again
    expect(laps(ev)).toHaveLength(0);
    // full lap backwards
    ev = drive(race, track, car, -10, Math.ceil((L + 100) / 10));
    expect(laps(ev)).toHaveLength(0);
    expect(car.lap).toBe(0);
    expect(car.raceDistance).toBeLessThan(L);
  });

  it('ranks by race distance, finished cars first in finish order, with gaps', () => {
    const cars = [makeCar(0, true), makeCar(1), makeCar(2)];
    const { race } = greenRace(cars, 2);
    expect(race.order.map((c) => c.id)).toEqual([0, 1, 2]); // grid order
    // car 2 drives fastest, car 0 slowest
    const speeds = [6, 8, 10];
    const events: RaceEvent[] = [];
    for (let t = 0; t < 200; t++) {
      cars.forEach((c, i) => placeAt(c, track, c.trackS + speeds[i], 0, speeds[i] / DT));
      stepRace(race, track, DT);
      events.push(...race.events);
    }
    expect(race.order.map((c) => c.id)).toEqual([2, 1, 0]);
    expect(cars.map((c) => c.position)).toEqual([3, 2, 1]);
    expect(cars[2].gapToLeader).toBe(0);
    expect(cars[1].gapToLeader).toBeGreaterThan(0);
    expect(cars[0].gapToLeader).toBeGreaterThan(cars[1].gapToLeader);
    // car 2 finishes (1 lap); then car 0 overtakes car 1 on distance but car 2 stays P1
    for (let t = 0; t < 2000 && !cars[2].finished; t++) {
      cars.forEach((c, i) => placeAt(c, track, c.trackS + speeds[i], 0, speeds[i] / DT));
      stepRace(race, track, DT);
      events.push(...race.events);
    }
    expect(cars[2].finished).toBe(true);
    expect(race.phase).toBe('racing'); // player not finished yet
    const sp2 = [14, 2, 10]; // car 0 now passes car 1 on the road
    for (let t = 0; t < 5000 && cars[0].raceDistance <= cars[1].raceDistance + 5; t++) {
      cars.forEach((c, i) => placeAt(c, track, c.trackS + sp2[i], 0, sp2[i] / DT));
      stepRace(race, track, DT);
      events.push(...race.events);
    }
    expect(race.order[0].id).toBe(2);
    expect(race.order.map((c) => c.id)).toEqual([2, 0, 1]);
    expect(events.filter((e) => e.type === 'finish')).toHaveLength(1);
  });

  it('player finish ends the race; others classified when all finish or after the timeout', () => {
    const cars = [makeCar(0, true), makeCar(1), makeCar(2)];
    const { race } = greenRace(cars, 1);
    const events: RaceEvent[] = [];
    const sp = [12, 10, 0];
    for (let t = 0; t < 6000 && !cars[0].finished; t++) {
      cars.forEach((c, i) => placeAt(c, track, c.trackS + sp[i], 0, sp[i] / DT));
      stepRace(race, track, DT);
      events.push(...race.events);
    }
    expect(race.phase).toBe('finished');
    expect(raceInputAllowed(race)).toBe(true);
    // AI keep running; car 1 finishes, car 2 is parked
    for (let t = 0; t < (FINISH_TIMEOUT + 1) / DT && !isRaceOver(race); t++) {
      cars.forEach((c, i) => placeAt(c, track, c.trackS + sp[i], 0, sp[i] / DT));
      stepRace(race, track, DT);
      events.push(...race.events);
    }
    expect(isRaceOver(race)).toBe(true);
    expect(cars.every((c) => c.finished)).toBe(true);
    expect(race.order.map((c) => c.id)).toEqual([0, 1, 2]);
    const fin = events.filter((e) => e.type === 'finish');
    expect(fin.map((e) => (e as { carId: number }).carId)).toEqual([0, 1]); // finish once each, parked car only classified
    // the player kept driving: no extra laps or finishes
    expect(cars[0].lap).toBe(1);
  });

  it('lap event flags personal best and overall best', () => {
    const cars = [makeCar(0, true), makeCar(1)];
    const { race } = greenRace(cars, 3);
    const events: RaceEvent[] = [];
    let tick = 0;
    while (!cars[0].finished && tick++ < 20000) {
      const lap0 = cars[0].lap;
      const sp0 = lap0 === 1 ? 14 : 10; // car 0 fast on lap 2
      placeAt(cars[0], track, cars[0].trackS + sp0, 0, sp0 / DT);
      placeAt(cars[1], track, cars[1].trackS + 11, -2, 11 / DT);
      stepRace(race, track, DT);
      events.push(...race.events);
    }
    const l0 = laps(events, 0) as Array<{ lap: number; best: boolean; personalBest: boolean }>;
    expect(l0.map((e) => e.personalBest)).toEqual([true, true, false]);
    expect(l0[1].best).toBe(true);
    expect(race.fastestLap?.carId).toBe(0);
  });
});

describe('hits and wrong way', () => {
  it('emits hit above 3 m/s with power clamped to 0..1', () => {
    const car = makeCar(0, true);
    const { race } = greenRace([car], 3);
    car.impact = 2; stepRace(race, track, DT);
    expect(race.events.filter((e) => e.type === 'hit')).toHaveLength(0);
    car.impact = 15; stepRace(race, track, DT);
    expect(race.events).toContainEqual({ type: 'hit', carId: 0, power: 0.5 });
    car.impact = 90; stepRace(race, track, DT);
    expect(race.events).toContainEqual({ type: 'hit', carId: 0, power: 1 });
  });

  it('flags the player wrong way after 1 s against the track above 5 m/s', () => {
    const car = makeCar(0, true);
    const { race } = greenRace([car], 3);
    drive(race, track, car, 0.5, 30); // forward
    expect(race.playerWrongWay).toBe(false);
    const ev = drive(race, track, car, -0.2, 50); // 12 m/s backwards, 0.83 s
    expect(race.playerWrongWay).toBe(false);
    ev.push(...drive(race, track, car, -0.2, 15));
    expect(race.playerWrongWay).toBe(true);
    ev.push(...drive(race, track, car, -0.2, 30));
    expect(ev.filter((e) => e.type === 'wrongWay')).toHaveLength(1);
    drive(race, track, car, 0.5, 1);
    expect(race.playerWrongWay).toBe(false);
  });
});
