import { describe, expect, it } from 'vitest';
import { PAD, combineDrive, deadzone, gamepadToDrive, keysToDrive, padSteer, type PadButton } from '../src/core/input';

const keys = (...codes: string[]) => new Set(codes);

function buttons(pressed: Partial<Record<number, number>>): PadButton[] {
  return Array.from({ length: 17 }, (_, i) => ({ pressed: (pressed[i] ?? 0) > 0.5, value: pressed[i] ?? 0 }));
}

describe('keyboard', () => {
  it('drives with the arrow keys', () => {
    expect(keysToDrive(keys('ArrowUp'))).toEqual({ steer: 0, throttle: 1, brake: 0 });
    expect(keysToDrive(keys('ArrowDown'))).toEqual({ steer: 0, throttle: 0, brake: 1 });
    expect(keysToDrive(keys('ArrowLeft')).steer).toBe(-1);
    expect(keysToDrive(keys('ArrowRight')).steer).toBe(1);
  });

  it('drives with WASD (physical keys, so it also works on AZERTY)', () => {
    expect(keysToDrive(keys('KeyW', 'KeyD'))).toEqual({ steer: 1, throttle: 1, brake: 0 });
    expect(keysToDrive(keys('KeyS', 'KeyA'))).toEqual({ steer: -1, throttle: 0, brake: 1 });
  });

  it('cancels opposite steering and does nothing with no keys', () => {
    expect(keysToDrive(keys('ArrowLeft', 'ArrowRight')).steer).toBe(0);
    expect(keysToDrive(keys())).toEqual({ steer: 0, throttle: 0, brake: 0 });
  });
});

describe('gamepad', () => {
  it('ignores stick drift inside the dead zone', () => {
    expect(deadzone(0.1)).toBe(0);
    expect(deadzone(-0.14)).toBe(0);
    expect(deadzone(1)).toBe(1);
    expect(deadzone(-1)).toBe(-1);
    expect(deadzone(0.5)).toBeGreaterThan(0);
    expect(gamepadToDrive([0.08, 0], buttons({}))).toEqual({ steer: 0, throttle: 0, brake: 0 });
  });

  it('uses the left stick to steer and the triggers as analog pedals', () => {
    const d = gamepadToDrive([-1, 0], buttons({ [PAD.rt]: 0.6, [PAD.lt]: 0.3 }));
    expect(d.steer).toBe(-1);
    expect(d.throttle).toBeGreaterThan(0.5);
    expect(d.throttle).toBeLessThan(0.7);
    expect(d.brake).toBeGreaterThan(0.2);
    expect(d.brake).toBeLessThan(0.4);
  });

  it('also accepts A for gas, B for brake and the d-pad for steering', () => {
    const d = gamepadToDrive([0, 0], buttons({ [PAD.a]: 1, [PAD.dpadRight]: 1 }));
    expect(d).toEqual({ steer: 1, throttle: 1, brake: 0 });
    expect(gamepadToDrive([], buttons({ [PAD.b]: 1 })).brake).toBe(1);
  });

  it('copes with missing axes and buttons', () => {
    expect(gamepadToDrive([], [])).toEqual({ steer: 0, throttle: 0, brake: 0 });
  });
});

describe('touch steering pad', () => {
  it('is centred at 0 and reaches full lock near the edges', () => {
    expect(padSteer(150, 0, 300)).toBe(0);
    expect(padSteer(5, 0, 300)).toBe(-1);
    expect(padSteer(295, 0, 300)).toBe(1);
    expect(padSteer(200, 0, 300)).toBeGreaterThan(0.3);
    expect(padSteer(100, 0, 0)).toBe(0);
  });
});

describe('combining devices', () => {
  it('takes the strongest steering and the highest pedal values', () => {
    const d = combineDrive([
      { steer: 0.2, throttle: 0, brake: 0.5 },
      { steer: -0.8, throttle: 1, brake: 0 },
    ]);
    expect(d).toEqual({ steer: -0.8, throttle: 1, brake: 0.5 });
    expect(combineDrive([])).toEqual({ steer: 0, throttle: 0, brake: 0 });
  });
});
