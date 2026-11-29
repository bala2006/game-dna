import { describe, expect, it } from 'vitest';
import { driveAlong, racingRace, teleport, track } from './helpers';

describe('lap counting with checkpoints', () => {
  it('starts on lap 1 with no checkpoints passed', () => {
    const race = racingRace();
    expect(race.phase).toBe('racing');
    expect(race.lap).toBe(1);
    expect(race.nextCheckpoint).toBe(0);
  });

  it('counts a lap after both checkpoints and the finish line, in order', () => {
    const race = racingRace();
    const L = race.track.length;
    // From the grid (12 m behind the line) to just past checkpoint 1.
    let ev = driveAlong(race, 12 + L / 3 + 5);
    expect(ev.filter((e) => e.type === 'checkpoint').map((e) => (e as { index: number }).index)).toEqual([0]);
    expect(race.lap).toBe(1);
    ev = driveAlong(race, L / 3);
    expect(ev.some((e) => e.type === 'checkpoint' && e.index === 1)).toBe(true);
    expect(race.lap).toBe(1);
    ev = driveAlong(race, L / 3);
    const lapEvents = ev.filter((e) => e.type === 'lap');
    expect(lapEvents).toHaveLength(1);
    expect(race.lap).toBe(2);
    expect(race.lapTimes).toHaveLength(1);
    expect(race.lapTimes[0]).toBeGreaterThan(0);
    expect(race.bestLap).toBe(race.lapTimes[0]);
    expect(race.nextCheckpoint).toBe(0);
  });

  it('does not count crossing the line from the grid without checkpoints', () => {
    const race = racingRace();
    driveAlong(race, 40);
    expect(race.lap).toBe(1);
    expect(race.lapTimes).toHaveLength(0);
  });

  it('does not count a lap when checkpoint 1 is skipped', () => {
    const race = racingRace();
    const [, cp2] = race.track.checkpoints;
    // Jump past checkpoint 1 without crossing it, then drive through checkpoint 2 and the line.
    teleport(race, cp2 - 30);
    const ev = driveAlong(race, race.track.length - cp2 + 60);
    expect(ev.some((e) => e.type === 'checkpoint')).toBe(false);
    expect(ev.some((e) => e.type === 'lap')).toBe(false);
    expect(race.lap).toBe(1);
  });

  it('does not count a lap when the car shuttles back and forth over the line', () => {
    const race = racingRace();
    driveAlong(race, 30); // over the line
    driveAlong(race, -30); // back behind it
    driveAlong(race, 30); // over it again
    expect(race.lap).toBe(1);
  });

  it('does not count a lap when the circuit is driven backwards', () => {
    const race = racingRace();
    const ev = driveAlong(race, -(race.track.length + 20));
    expect(ev.some((e) => e.type === 'lap')).toBe(false);
    expect(ev.some((e) => e.type === 'checkpoint')).toBe(false);
    expect(race.lap).toBe(1);
  });

  it('requires the checkpoints again on every lap', () => {
    const race = racingRace();
    const L = race.track.length;
    driveAlong(race, 12 + L + 5); // lap 1 done
    expect(race.lap).toBe(2);
    // Teleport back behind the line (skipping both checkpoints) and cross it again.
    teleport(race, L - 20);
    driveAlong(race, 40);
    expect(race.lap).toBe(2);
    expect(race.lapTimes).toHaveLength(1);
  });

  it('finishes after three valid laps and records the best lap', () => {
    const race = racingRace();
    const L = race.track.length;
    driveAlong(race, 12 + L + 5, 0.05);
    driveAlong(race, L, 0.03); // faster second lap
    expect(race.phase).toBe('racing');
    const ev = driveAlong(race, L, 0.04);
    expect(ev.some((e) => e.type === 'finish')).toBe(true);
    expect(race.phase).toBe('finished');
    expect(race.lap).toBe(3);
    expect(race.lapTimes).toHaveLength(3);
    expect(race.bestLap).toBe(Math.min(...race.lapTimes));
    expect(race.bestLap).toBe(race.lapTimes[1]);
    // Nothing more is counted after the flag.
    driveAlong(race, L);
    expect(race.lapTimes).toHaveLength(3);
  });

  it('is deterministic for a given seed', () => {
    const a = track('same');
    const b = track('same');
    expect(a.length).toBe(b.length);
    const c = track('other');
    expect(c.length).not.toBe(a.length);
  });
});
