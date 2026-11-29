import { describe, expect, it } from 'vitest';
import { controlsFromFrame, DRIVING, paintFor, TOUCH } from '../src/controls.js';
import { auditTouchLayout, createRawState, resolveFrame, touchLayoutRects } from '../src/kit/input.js';
import { createVehicleState, createVehicleStep, stepVehicle } from '../src/kit/handling.js';
import { DT } from '../src/contracts.js';
import { TUNE } from '../src/sim.js';

const frameFor = (setup: (raw: ReturnType<typeof createRawState>) => void) => {
  const raw = createRawState();
  setup(raw);
  return resolveFrame(DRIVING, raw);
};

describe('controls', () => {
  it('drive from the keyboard: A steers left (positive), D right, W gas, S brake', () => {
    expect(controlsFromFrame(frameFor((r) => r.keys.add('KeyA'))).steer).toBe(1);
    expect(controlsFromFrame(frameFor((r) => r.keys.add('ArrowRight'))).steer).toBe(-1);
    expect(controlsFromFrame(frameFor((r) => r.keys.add('KeyW'))).throttle).toBe(1);
    expect(controlsFromFrame(frameFor((r) => r.keys.add('ArrowDown'))).brake).toBe(1);
  });

  it('drive from a gamepad: left stick steers, RT gas, LT brake, Y camera', () => {
    const f = frameFor((r) => { r.pad = { axes: [-0.6, 0, 0, 0], buttons: [0, 0, 0, 1, 0, 0, 0.4, 0.8, 0, 0] }; });
    const c = controlsFromFrame(f);
    expect(c.steer).toBeCloseTo(0.6);
    expect(c.throttle).toBeCloseTo(0.8);
    expect(c.brake).toBeCloseTo(0.4);
    expect(f.held.has('camera')).toBe(true);
  });

  it('drive from touch: the stick steers, GAS and BRAKE pedals, CAM button', () => {
    const f = frameFor((r) => { r.touch.stick.x = 0.5; r.touch.held.add('gas'); r.touch.held.add('cam'); });
    const c = controlsFromFrame(f);
    expect(c.steer).toBeCloseTo(-0.5);
    expect(c.throttle).toBe(1);
    expect(f.held.has('camera')).toBe(true);
    expect(controlsFromFrame(frameFor((r) => r.touch.held.add('brake'))).brake).toBe(1);
  });

  it('drive with the mouse: left button gas, right button brake, the virtual wheel steers', () => {
    expect(controlsFromFrame(frameFor((r) => r.mouse.add(0))).throttle).toBe(1);
    expect(controlsFromFrame(frameFor((r) => r.mouse.add(2))).brake).toBe(1);
    expect(controlsFromFrame(frameFor(() => {}), 0.4).steer).toBeCloseTo(0.4);
  });

  it('keep a tap shorter than one tick: the camera and new-track keys still fire', () => {
    expect(frameFor((r) => r.taps.add('KeyC')).held.has('camera')).toBe(true);
    expect(frameFor((r) => r.touch.taps.add('cam')).held.has('camera')).toBe(true);
    expect(frameFor((r) => r.taps.add('KeyN')).held.has('newTrack')).toBe(true);
    expect(frameFor((r) => r.taps.add('KeyR')).held.has('reset')).toBe(true);
    expect(frameFor((r) => r.taps.add('KeyP')).held.has('pause')).toBe(true);
  });

  it('lay out touch controls without overlaps on small phones', () => {
    for (const viewport of [{ w: 667, h: 375 }, { w: 844, h: 390 }, { w: 932, h: 430 }]) {
      expect(auditTouchLayout({ controls: touchLayoutRects(TOUCH, viewport), viewport })).toEqual([]);
    }
  });

  it('pick a seeded paint away from the greens', () => {
    expect(paintFor(5)).toEqual(paintFor(5));
    for (let s = 0; s < 50; s++) { const { h } = paintFor(s); expect(h >= 60 && h <= 180).toBe(false); }
  });
});

describe('handling', () => {
  it('reaches 100 km/h in about 2.2 s at full throttle', () => {
    const car = createVehicleState(), out = createVehicleStep();
    let t = 0;
    while (car.speed < 100 / 3.6 && t < 10) { stepVehicle(car, { steer: 0, throttle: 1, brake: 0, drift: false }, TUNE, DT, out); t += DT; }
    expect(t).toBeGreaterThan(1.8);
    expect(t).toBeLessThan(2.7);
  });

  it('does not turn at a standstill and steers the other way in reverse', () => {
    const still = createVehicleState(), out = createVehicleStep();
    for (let i = 0; i < 60; i++) stepVehicle(still, { steer: 1, throttle: 0, brake: 0, drift: false }, TUNE, DT, out);
    expect(still.heading).toBe(0);
    const rev = createVehicleState();
    rev.vz = -8;
    for (let i = 0; i < 30; i++) stepVehicle(rev, { steer: 1, throttle: 0, brake: 0, drift: false }, TUNE, DT, out);
    expect(rev.heading).toBeLessThan(0);
  });
});
