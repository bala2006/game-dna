import { describe, expect, it } from 'vitest';
import { formatTime, gearAndRpm } from '../src/core/format';
import { FixedStepper } from '../src/core/loop';
import { dampFactor, wrapAngle, wrapLoopDelta } from '../src/core/math';

describe('fixed timestep loop', () => {
  it('runs the same number of steps for 1 second at any refresh rate', () => {
    for (const hz of [30, 60, 75, 120, 144, 165, 240]) {
      const stepper = new FixedStepper(1 / 120);
      let steps = 0;
      for (let f = 0; f < hz; f++) stepper.advance(1 / hz, () => steps++);
      expect(steps).toBeGreaterThanOrEqual(119);
      expect(steps).toBeLessThanOrEqual(120);
    }
  });

  it('returns an interpolation alpha in [0, 1)', () => {
    const stepper = new FixedStepper(1 / 120);
    for (let f = 0; f < 500; f++) {
      const alpha = stepper.advance(1 / 144, () => {});
      expect(alpha).toBeGreaterThanOrEqual(0);
      expect(alpha).toBeLessThan(1);
    }
  });

  it('caps catch-up after a long stall', () => {
    const stepper = new FixedStepper(1 / 120, 0.25);
    let steps = 0;
    stepper.advance(5, () => steps++);
    expect(steps).toBe(30);
    steps = 0;
    stepper.advance(-1, () => steps++);
    expect(steps).toBe(0);
  });
});

describe('frame-rate independent smoothing', () => {
  it('converges the same amount per second at 60 and 144 Hz', () => {
    const at = (hz: number) => {
      let v = 0;
      for (let i = 0; i < hz; i++) v += (1 - v) * dampFactor(4, 1 / hz);
      return v;
    };
    expect(at(60)).toBeCloseTo(at(144), 10);
    expect(at(60)).toBeCloseTo(1 - Math.exp(-4), 10);
  });

  it('wraps angles and loop distances', () => {
    expect(wrapAngle(3 * Math.PI)).toBeCloseTo(Math.PI, 10);
    expect(wrapAngle(-Math.PI)).toBeCloseTo(Math.PI, 10);
    expect(wrapAngle(0.5)).toBe(0.5);
    expect(wrapLoopDelta(990, 1000)).toBe(-10);
    expect(wrapLoopDelta(-995, 1000)).toBe(5);
    expect(wrapLoopDelta(12, 1000)).toBe(12);
  });
});

describe('HUD formatting', () => {
  it('formats lap times as m:ss.mmm', () => {
    expect(formatTime(0)).toBe('0:00.000');
    expect(formatTime(65.0421)).toBe('1:05.042');
    expect(formatTime(59.9996)).toBe('1:00.000');
    expect(formatTime(null)).toBe('-:--.---');
    expect(formatTime(Number.NaN)).toBe('-:--.---');
  });

  it('picks gears that go up with speed', () => {
    let last = 0;
    for (let v = 0; v <= 70; v += 1) {
      const { gear, rpm } = gearAndRpm(v);
      expect(gear).toBeGreaterThanOrEqual(last);
      expect(rpm).toBeGreaterThanOrEqual(1000);
      expect(rpm).toBeLessThanOrEqual(7800);
      last = gear;
    }
    expect(gearAndRpm(0).gear).toBe(1);
    expect(gearAndRpm(70).gear).toBe(6);
    expect(gearAndRpm(-5).gear).toBe(-1);
  });
});
