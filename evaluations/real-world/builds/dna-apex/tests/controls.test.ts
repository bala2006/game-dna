import { describe, expect, it } from 'vitest';
import { DRIVE_BINDINGS, TOUCH_LAYOUT, driveInput } from '../src/controls.js';
import { formatGap, formatSpeed, formatTime } from '../src/format.js';
import { auditTouchLayout, createRawState, promptLabel, resolveFrame, touchLayoutRects } from '../src/kit/input.js';
import { RaceSim } from '../src/sim.js';
import { skipCountdown, track } from './helpers.js';

const frameOf = (setup: (raw: ReturnType<typeof createRawState>) => void) => {
  const raw = createRawState();
  setup(raw);
  return resolveFrame(DRIVE_BINDINGS, raw);
};

describe('keyboard', () => {
  it('drives with arrows or WASD, and right turns the car right', () => {
    for (const [keys, want] of [[['ArrowUp'], { throttle: 1 }], [['KeyW'], { throttle: 1 }], [['ArrowDown'], { brake: 1 }], [['KeyS'], { brake: 1 }]] as const) {
      const input = driveInput(frameOf((r) => keys.forEach((k) => r.keys.add(k))));
      expect(input).toMatchObject(want);
    }
    expect(driveInput(frameOf((r) => r.keys.add('ArrowRight'))).steer).toBe(-1);
    expect(driveInput(frameOf((r) => r.keys.add('KeyD'))).steer).toBe(-1);
    expect(driveInput(frameOf((r) => r.keys.add('ArrowLeft'))).steer).toBe(1);
    expect(driveInput(frameOf((r) => r.keys.add('KeyA'))).steer).toBe(1);

    // In the handling model a right turn lowers the heading.
    const sim = new RaceSim(track(1));
    skipCountdown(sim);
    for (let i = 0; i < 60; i++) sim.step({ ...driveInput(frameOf((r) => r.keys.add('KeyW'))) });
    const h = sim.car.heading;
    for (let i = 0; i < 30; i++) sim.step(driveInput(frameOf((r) => { r.keys.add('KeyW'); r.keys.add('ArrowRight'); })));
    expect(sim.car.heading).toBeLessThan(h);
  });

  it('a C tap shorter than one tick still changes the view; R, N, P and Esc are bound', () => {
    expect(frameOf((r) => r.taps.add('KeyC')).held.has('camera')).toBe(true);
    expect(frameOf((r) => r.taps.add('KeyR')).held.has('restart')).toBe(true);
    expect(frameOf((r) => r.taps.add('KeyN')).held.has('newTrack')).toBe(true);
    expect(frameOf((r) => r.taps.add('KeyP')).held.has('pause')).toBe(true);
    expect(frameOf((r) => r.taps.add('Escape')).held.has('pause')).toBe(true);
  });
});

describe('gamepad', () => {
  it('reads analog triggers as pedals and the left stick as steering', () => {
    const input = driveInput(frameOf((r) => {
      const buttons = Array.from({ length: 17 }, () => 0);
      buttons[7] = 0.6;
      buttons[6] = 0.25;
      r.pad = { axes: [0.5, 0, 0, 0], buttons };
    }));
    expect(input.throttle).toBeCloseTo(0.6);
    expect(input.brake).toBeCloseTo(0.25);
    expect(input.steer).toBeCloseTo(-0.5);
  });

  it('maps Y to the view, A to drift, View to restart and Menu to pause', () => {
    const press = (i: number) => frameOf((r) => { const b = Array.from({ length: 17 }, () => 0); b[i] = 1; r.pad = { axes: [0, 0, 0, 0], buttons: b }; }).held;
    expect(press(3).has('camera')).toBe(true);
    expect(press(0).has('drift')).toBe(true);
    expect(press(8).has('restart')).toBe(true);
    expect(press(9).has('pause')).toBe(true);
    expect(promptLabel(DRIVE_BINDINGS, 'camera', 'gamepad')).toBe('Y');
  });
});

describe('touch', () => {
  it('labels the pedals GAS and BRAKE and maps them and the stick to the car', () => {
    const labels = Object.fromEntries(TOUCH_LAYOUT.buttons.map((b) => [b.id, b.label]));
    expect(labels.gas).toBe('GAS');
    expect(labels.brake).toBe('BRAKE');
    const input = driveInput(frameOf((r) => { r.touch.held.add('gas'); r.touch.stick.x = -0.7; }));
    expect(input).toEqual({ steer: 0.7, throttle: 1, brake: 0, drift: false });
    expect(driveInput(frameOf((r) => r.touch.taps.add('brake'))).brake).toBe(1);
    expect(frameOf((r) => r.touch.taps.add('cam')).held.has('camera')).toBe(true);
  });

  it('fits the overlay on small and notched landscape phones without overlaps', () => {
    for (const viewport of [{ w: 667, h: 375 }, { w: 844, h: 390 }, { w: 932, h: 430 }]) {
      // The HUD blocks the overlay must avoid, as laid out in index.html for touch.
      const avoid = [
        { id: '#hud-left', x: 16, y: 16, w: 150, h: 84 },
        { id: '#hud-right', x: viewport.w - 96 - 140, y: 16, w: 140, h: 50 },
        { id: '#speed', x: viewport.w / 2 - 60, y: viewport.h - 96, w: 120, h: 72 },
      ];
      const problems = auditTouchLayout({ controls: touchLayoutRects(TOUCH_LAYOUT, viewport), avoid, viewport });
      expect(problems).toEqual([]);
    }
  });
});

describe('formats', () => {
  it('formats lap times, gaps and speed for the HUD', () => {
    expect(formatTime(62345)).toBe('1:02.345');
    expect(formatTime(0)).toBe('0:00.000');
    expect(formatTime(null)).toBe('-:--.---');
    expect(formatTime(59999.6)).toBe('1:00.000');
    expect(formatGap(-1204)).toBe('-1.204');
    expect(formatGap(512)).toBe('+0.512');
    expect(formatSpeed(187.4)).toBe('187');
  });
});
