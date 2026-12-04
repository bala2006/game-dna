import { describe, expect, it } from 'vitest';
import { DT } from '../../src/contracts';
import { auditTouchLayout, touchLayoutRects } from '../../src/kit/input/input/implementation';
import { GAME_KEYS, TUNING, createInputCore, padSteer, padTrigger, rampAxis, touchLayoutFor } from '../../src/input/core';

const ticks = (core: ReturnType<typeof createInputCore>, n: number) => {
  let d = core.sampleDrive(DT);
  for (let i = 1; i < n; i++) d = core.sampleDrive(DT);
  return d;
};
const pad = (axes: number[] = [0, 0, 0, 0], buttons: number[] = new Array(17).fill(0)) => ({ axes, buttons });

describe('rampAxis', () => {
  it('reaches full steer in 0.12 s, not earlier, and recenters in 0.05 s', () => {
    expect(rampAxis(0, 1, 0.06, TUNING.steerRise, TUNING.steerFall)).toBeCloseTo(0.5, 6);
    expect(rampAxis(0, 1, 0.12, TUNING.steerRise, TUNING.steerFall)).toBe(1);
    expect(rampAxis(1, 0, 0.05, TUNING.steerRise, TUNING.steerFall)).toBe(0);
    // Reversal recenters at the fast rate, then builds: 0.05 s to zero + 0.06 s to -0.5.
    expect(rampAxis(1, -1, 0.11, TUNING.steerRise, TUNING.steerFall)).toBeCloseTo(-0.5, 6);
  });
  it('does not depend on how time is split', () => {
    let a = 0.2;
    for (let i = 0; i < 9; i++) a = rampAxis(a, -1, 0.01, 0.12, 0.05);
    expect(a).toBeCloseTo(rampAxis(0.2, -1, 0.09, 0.12, 0.05), 9);
  });
});

describe('gamepad curves', () => {
  it('applies a 0.12 dead zone, a mild curve and positive-left sign', () => {
    expect(padSteer(0.11)).toBe(0);
    expect(padSteer(-1)).toBe(1);
    expect(padSteer(1)).toBe(-1);
    const half = padSteer(-0.56);
    expect(half).toBeGreaterThan(0.3);
    expect(half).toBeLessThan(0.5); // below linear: finer control near center
    expect(padTrigger(0.02)).toBe(0);
    expect(padTrigger(1)).toBe(1);
  });
});

describe('input core', () => {
  it('keyboard A steers left (+), D right (-), with ramps', () => {
    const core = createInputCore();
    core.raw.keys.add('KeyA');
    expect(core.sampleDrive(DT).steer).toBeCloseTo(DT / 0.12, 6);
    expect(ticks(core, 7).steer).toBe(1);
    core.raw.keys.delete('KeyA');
    core.raw.keys.add('ArrowRight');
    expect(ticks(core, 12).steer).toBe(-1);
    core.raw.keys.clear();
    core.raw.keys.add('KeyW');
    core.raw.keys.add('ArrowDown');
    const d = ticks(core, 5);
    expect(d.throttle).toBe(1);
    expect(d.brake).toBe(1);
    expect(d.steer).toBe(0);
  });

  it('a tap shorter than a frame fires a button once', () => {
    const core = createInputCore();
    core.raw.taps.add('KeyC'); // keydown and keyup both happened before the sample
    expect(core.sampleButtons().cameraNext).toBe(true);
    expect(core.sampleButtons().cameraNext).toBe(false);
  });

  it('a held key fires once; look back stays true while held', () => {
    const core = createInputCore();
    core.raw.keys.add('Escape'); core.raw.taps.add('Escape');
    core.raw.keys.add('KeyQ'); core.raw.taps.add('KeyQ');
    const first = core.sampleButtons();
    expect(first.pause).toBe(true);
    expect(first.lookBack).toBe(true);
    const second = core.sampleButtons();
    expect(second.pause).toBe(false);
    expect(second.lookBack).toBe(true);
    for (const [code, name] of [['KeyR', 'reset'], ['Space', 'start'], ['Enter', 'start'], ['KeyM', 'mute'], ['KeyP', 'pause']] as const) {
      core.raw.taps.add(code);
      expect(core.sampleButtons()[name]).toBe(true);
    }
  });

  it('gamepad buttons and analog axes map per the standard layout', () => {
    const core = createInputCore();
    const b = new Array(17).fill(0);
    b[3] = 1; b[1] = 1; b[9] = 1; b[0] = 1; b[2] = 1; b[7] = 0.6; b[6] = 0.3;
    core.raw.pad = pad([-1, 0, 0, 0], b);
    expect(core.sampleButtons()).toEqual({ cameraNext: true, reset: true, pause: true, start: true, lookBack: true, mute: false });
    expect(core.sampleButtons().cameraNext).toBe(false); // edge only
    const d = core.sampleDrive(DT);
    expect(d.steer).toBe(1);
    expect(d.throttle).toBeCloseTo(padTrigger(0.6), 6);
    expect(d.brake).toBeCloseTo(padTrigger(0.3), 6);
  });

  it('merges devices by largest magnitude', () => {
    const core = createInputCore();
    core.raw.keys.add('KeyA'); // ramps to ~0.14 this tick
    core.raw.pad = pad([0.6, 0, 0, 0]); // right, about -0.4
    const d = core.sampleDrive(DT);
    expect(d.steer).toBeCloseTo(padSteer(0.6), 6);
    expect(ticks(core, 10).steer).toBe(1); // keyboard at full now wins
  });

  it('touch: steer pad and gas together (multi-touch), cam and pause buttons', () => {
    const core = createInputCore();
    core.raw.touch.held.add('steerL');
    core.raw.touch.held.add('gas');
    const d = ticks(core, 10);
    expect(d.steer).toBe(1);
    expect(d.throttle).toBe(1);
    core.raw.touch.held.clear();
    core.raw.touch.held.add('steerR');
    core.raw.touch.held.add('brake');
    const e = ticks(core, 12);
    expect(e.steer).toBe(-1);
    expect(e.brake).toBe(1);
    expect(e.throttle).toBe(0);
    core.raw.touch.taps.add('cam');
    core.raw.touch.taps.add('pause');
    const btn = core.sampleButtons();
    expect(btn.cameraNext && btn.pause).toBe(true);
    core.raw.touch.taps.add('start');
    expect(core.sampleButtons().start).toBe(true);
  });

  it('releaseAll drops held input', () => {
    const core = createInputCore();
    core.raw.keys.add('KeyW');
    core.raw.touch.held.add('steerL');
    ticks(core, 10);
    core.releaseAll();
    const d = ticks(core, 10);
    expect(d).toEqual({ steer: 0, throttle: 0, brake: 0 });
  });

  it('owns every game key', () => {
    for (const k of ['KeyW', 'ArrowUp', 'KeyS', 'ArrowDown', 'KeyA', 'ArrowLeft', 'KeyD', 'ArrowRight', 'KeyC', 'KeyR', 'Escape', 'KeyP', 'Enter', 'Space', 'KeyQ', 'KeyM']) {
      expect(GAME_KEYS.has(k)).toBe(true);
    }
  });
});

describe('touch layout', () => {
  it.each([[667, 375], [844, 390], [932, 430], [375, 667], [390, 844]])('passes the kit audit at %ix%i (48 px, 10 px gap)', (w, h) => {
    const vp = { w, h };
    expect(auditTouchLayout({ controls: touchLayoutRects(touchLayoutFor(vp), vp), viewport: vp, minSize: 48, minGap: 10 })).toEqual([]);
  });
});
