import { describe, expect, it } from 'vitest';
import {
  COUNTDOWN_SECONDS,
  TOTAL_LAPS,
  createRace,
  currentLap,
  currentLapTime,
  updateRace,
  type RaceEvent,
  type RaceState,
} from '../src/core/race';

const DT = 1 / 120;
const L = 1000;

function countdown(r: RaceState, events: RaceEvent[] = []) {
  for (let i = 0; i < COUNTDOWN_SECONDS * 120; i++) updateRace(r, DT, 0, events);
  return events;
}

/** Drives at constant speed (m/s) for `seconds`. */
function cruise(r: RaceState, speed: number, seconds: number, events: RaceEvent[] = []) {
  for (let i = 0; i < Math.round(seconds * 120); i++) updateRace(r, DT, speed * DT, events);
  return events;
}

describe('countdown', () => {
  it('counts 3-2-1 and goes after exactly 3 seconds', () => {
    const r = createRace(L, -4);
    const events: RaceEvent[] = [];
    for (let i = 0; i < 359; i++) updateRace(r, DT, 0, events);
    expect(r.phase).toBe('countdown');
    updateRace(r, DT, 0, events);
    expect(r.phase).toBe('racing');
    expect(events).toEqual([{ type: 'count', value: 2 }, { type: 'count', value: 1 }, { type: 'go' }]);
    expect(r.time).toBe(0);
  });

  it('ignores movement during the countdown', () => {
    const r = createRace(L, -4);
    for (let i = 0; i < 200; i++) updateRace(r, DT, 0.5, []);
    expect(r.progress).toBe(-4);
    expect(currentLap(r)).toBe(1);
    expect(currentLapTime(r)).toBe(0);
  });
});

describe('laps', () => {
  it('times laps precisely, independent of the step size', () => {
    const r = createRace(L, -4);
    countdown(r);
    const events = cruise(r, 50, 21);
    const laps = events.filter((e) => e.type === 'lap');
    expect(laps).toHaveLength(1);
    // First lap includes the 4 m from the grid to the line.
    expect(r.lapTimes[0]).toBeCloseTo(1004 / 50, 9);
    expect(currentLap(r)).toBe(2);
    expect(currentLapTime(r)).toBeCloseTo(21 - 1004 / 50, 6);
  });

  it('tracks the best lap and finishes after three laps', () => {
    const r = createRace(L, 0);
    countdown(r);
    const events: RaceEvent[] = [];
    cruise(r, 40, 25, events); // lap 1: 25.0 s
    cruise(r, 50, 20, events); // lap 2: 20.0 s (best)
    expect(r.phase).toBe('racing');
    cruise(r, 45, 30, events); // lap 3: 22.2 s, then finished
    expect(r.phase).toBe('finished');
    expect(r.lapTimes).toHaveLength(TOTAL_LAPS);
    expect(r.lapTimes[0]).toBeCloseTo(25, 6);
    expect(r.lapTimes[1]).toBeCloseTo(20, 6);
    expect(r.lapTimes[2]).toBeCloseTo(1000 / 45, 6);
    expect(r.bestLap).toBeCloseTo(20, 6);
    expect(r.finishTime).toBeCloseTo(25 + 20 + 1000 / 45, 6);
    expect(currentLap(r)).toBe(TOTAL_LAPS);
    const lapEvents = events.filter((e) => e.type === 'lap');
    expect(lapEvents.map((e) => (e.type === 'lap' ? e.best : null))).toEqual([true, true, false]);
    const finish = events.find((e) => e.type === 'finish');
    expect(finish).toMatchObject({ type: 'finish' });
  });

  it('freezes the clock after the finish', () => {
    const r = createRace(L, 0);
    countdown(r);
    cruise(r, 100, 31);
    expect(r.phase).toBe('finished');
    const t = r.time;
    const times = [...r.lapTimes];
    cruise(r, 100, 20);
    expect(r.time).toBe(t);
    expect(r.lapTimes).toEqual(times);
  });

  it('does not count a lap when reversing over the line and driving forward again', () => {
    const r = createRace(L, -4);
    countdown(r);
    cruise(r, 10, 2); // cross the line forward (progress 16)
    cruise(r, -10, 4); // reverse back over the line (progress -24)
    cruise(r, 10, 4); // forward again (progress 16)
    expect(r.lapsDone).toBe(0);
    // A lap is only counted after the full distance.
    cruise(r, 50, 19.5);
    expect(r.lapsDone).toBe(0);
    cruise(r, 50, 1);
    expect(r.lapsDone).toBe(1);
  });

  it('ignores impossible jumps in progress', () => {
    const r = createRace(L, 0);
    countdown(r);
    updateRace(r, DT, 999, []);
    expect(r.lapsDone).toBe(0);
    expect(r.progress).toBe(0);
  });
});
