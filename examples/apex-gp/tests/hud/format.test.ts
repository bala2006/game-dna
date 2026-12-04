import { describe, expect, it } from 'vitest';
import {
  EMPTY_TIME, SHIFT_LED_BLINK_HZ, SHIFT_LED_COUNT, SHIFT_LED_FLASH, cssColor, formatClassification, formatDelta,
  formatGap, formatGear, formatLapCounter, formatLapTime, formatSpeed, lapsDown, ledColor, shiftLights,
} from '../../src/hud/format';

describe('formatLapTime', () => {
  it('formats m:ss.mmm', () => {
    expect(formatLapTime(83.456)).toBe('1:23.456');
    expect(formatLapTime(5.2)).toBe('0:05.200');
    expect(formatLapTime(600)).toBe('10:00.000');
  });
  it('rounds to the millisecond and carries into seconds and minutes', () => {
    expect(formatLapTime(59.9996)).toBe('1:00.000');
    expect(formatLapTime(1.0004)).toBe('0:01.000');
  });
  it('shows zero for the running clock and a placeholder for missing laps', () => {
    expect(formatLapTime(0)).toBe('0:00.000');
    expect(formatLapTime(-3)).toBe('0:00.000');
    expect(formatLapTime(0, true)).toBe(EMPTY_TIME);
    expect(formatLapTime(Number.NaN)).toBe(EMPTY_TIME);
  });
});

describe('formatGap and lapsDown', () => {
  it('labels the leader and formats seconds to 3 decimals', () => {
    expect(formatGap(0, true)).toBe('LEADER');
    expect(formatGap(1.2345, false)).toBe('+1.234');
    expect(formatGap(12, false)).toBe('+12.000');
    expect(formatGap(-0.2, false)).toBe('+0.000');
  });
  it('shows laps for lapped cars', () => {
    expect(formatGap(80, false, 1)).toBe('+1 LAP');
    expect(formatGap(160, false, 2)).toBe('+2 LAPS');
  });
  it('counts whole laps behind only', () => {
    expect(lapsDown(5000, 2000, 3250)).toBe(0);
    expect(lapsDown(6500, 3250, 3250)).toBe(1);
    expect(lapsDown(9800, 3000, 3250)).toBe(2);
    expect(lapsDown(1000, 2000, 3250)).toBe(0);
  });
});

describe('formatDelta', () => {
  it('signs faster negative and slower positive', () => {
    expect(formatDelta(-0.1234)).toBe('-0.123');
    expect(formatDelta(0.4567)).toBe('+0.457');
    expect(formatDelta(0)).toBe('+0.000');
    expect(formatDelta(-0.0001)).toBe('+0.000');
  });
});

describe('formatGear', () => {
  it('shows N, R and 1..8', () => {
    expect(formatGear(0, 0)).toBe('N');
    expect(formatGear(0, -3)).toBe('R');
    expect(formatGear(1, -2)).toBe('R');
    expect(formatGear(1, 5)).toBe('1');
    expect(formatGear(8, 90)).toBe('8');
    expect(formatGear(9, 90)).toBe('8');
  });
});

describe('other readouts', () => {
  it('converts m/s to whole km/h', () => {
    expect(formatSpeed(0)).toBe('0');
    expect(formatSpeed(92)).toBe('331');
    expect(formatSpeed(-5)).toBe('18');
  });
  it('caps the lap counter at the total', () => {
    expect(formatLapCounter(0, 3, false)).toBe('1/3');
    expect(formatLapCounter(2, 3, false)).toBe('3/3');
    expect(formatLapCounter(3, 3, true)).toBe('3/3');
  });
  it('converts liveries to css colors', () => {
    expect(cssColor(0xd81e2a)).toBe('#d81e2a');
    expect(cssColor(0x00694a)).toBe('#00694a');
  });
  it('classifies finishers, lapped cars and non-finishers', () => {
    const win = { finished: true, finishTime: 250.1234, lap: 3 };
    expect(formatClassification(win, win)).toBe('4:10.123');
    expect(formatClassification({ finished: true, finishTime: 252.5, lap: 3 }, win)).toBe('+2.377');
    expect(formatClassification({ finished: true, finishTime: 260, lap: 2 }, win)).toBe('+1 LAP');
    expect(formatClassification({ finished: false, finishTime: 0, lap: 2 }, win)).toBe('DNF');
  });
});

describe('shiftLights', () => {
  it('lights none at low rpm and fills toward the shift point', () => {
    expect(shiftLights(4000, 0, false).lit).toBe(0);
    const mid = shiftLights(10600, 0, false);
    expect(mid.lit).toBeGreaterThan(5);
    expect(mid.lit).toBeLessThan(SHIFT_LED_COUNT);
    expect(shiftLights(SHIFT_LED_FLASH, 0, false)).toEqual({ lit: SHIFT_LED_COUNT, flash: false, on: true });
  });
  it('blinks above the shift point at no more than 3 Hz', () => {
    expect(SHIFT_LED_BLINK_HZ).toBeLessThanOrEqual(3);
    const half = 1 / (2 * SHIFT_LED_BLINK_HZ);
    const a = shiftLights(12500, 0.01, false);
    const b = shiftLights(12500, 0.01 + half, false);
    expect(a.flash).toBe(true);
    expect(a.on).not.toBe(b.on);
  });
  it('stays steady with reduced motion', () => {
    for (let t = 0; t < 2; t += 0.05) expect(shiftLights(12900, t, true).on).toBe(true);
  });
  it('uses green, red, blue bands', () => {
    expect([0, 4, 5, 9, 10, 14].map(ledColor)).toEqual(['green', 'green', 'red', 'red', 'blue', 'blue']);
  });
});
