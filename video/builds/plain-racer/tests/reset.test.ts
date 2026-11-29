import { describe, expect, it } from 'vitest';
import { Race } from '../src/core/race';
import { speedOf } from '../src/core/car';
import { COUNTDOWN_SECONDS } from '../src/core/constants';
import { driveAlong, racingRace, runFor, track } from './helpers';

const GAS = { steer: 0, throttle: 1, brake: 0 };

describe('countdown and reset', () => {
  it('holds the car during the 3 second countdown, then starts racing', () => {
    const race = new Race(track());
    const start = { x: race.car.x, z: race.car.z };
    const ev = runFor(race, COUNTDOWN_SECONDS - 0.1, GAS);
    expect(race.phase).toBe('countdown');
    expect(ev.filter((e) => e.type === 'beep').map((e) => (e as { count: number }).count)).toEqual([3, 2, 1]);
    expect(race.car.x).toBe(start.x);
    expect(race.car.z).toBe(start.z);
    const ev2 = runFor(race, 0.2, GAS);
    expect(ev2.some((e) => e.type === 'go')).toBe(true);
    expect(race.phase).toBe('racing');
    expect(speedOf(race.car)).toBeGreaterThan(0);
  });

  it('reset puts the car on the grid and restarts the countdown', () => {
    const race = racingRace();
    const grid = new Race(track()).car;
    runFor(race, 4, GAS);
    driveAlong(race, race.track.length / 2);
    expect(race.nextCheckpoint).toBe(1);
    race.reset();
    expect(race.phase).toBe('countdown');
    expect(race.countdown).toBe(COUNTDOWN_SECONDS);
    expect(race.lap).toBe(1);
    expect(race.lapTime).toBe(0);
    expect(race.lapTimes).toEqual([]);
    expect(race.nextCheckpoint).toBe(0);
    expect(race.car.x).toBe(grid.x);
    expect(race.car.z).toBe(grid.z);
    expect(race.car.heading).toBe(grid.heading);
    expect(speedOf(race.car)).toBe(0);
  });

  it('reset after finishing allows a full new race', () => {
    const race = racingRace();
    const L = race.track.length;
    driveAlong(race, 12 + 3 * L + 5);
    expect(race.phase).toBe('finished');
    const best = race.bestLap;
    race.reset();
    expect(race.phase).toBe('countdown');
    expect(race.lap).toBe(1);
    expect(race.bestLap).toBe(best); // session best survives a reset
    runFor(race, COUNTDOWN_SECONDS + 0.05);
    expect(race.phase).toBe('racing');
  });

  it('pause freezes the race clock and the car', () => {
    const race = racingRace();
    runFor(race, 1, GAS);
    const t = race.lapTime;
    const x = race.car.x;
    race.togglePause();
    runFor(race, 1, GAS);
    expect(race.lapTime).toBe(t);
    expect(race.car.x).toBe(x);
    race.togglePause();
    runFor(race, 0.5, GAS);
    expect(race.lapTime).toBeGreaterThan(t);
  });
});
