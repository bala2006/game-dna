import { describe, expect, it } from 'vitest';
import { auditTouchLayout, createRawState, promptLabel, resolveFrame, touchLayoutRects } from '../src/kit/input.js';
import { CONTRACTS } from '../src/contracts.js';
import { CONTROLS, PHONE_VIEWPORTS, TOUCH } from '../src/controls.js';

describe('controls', () => {
  it('binds every contract action on the devices it promises', () => {
    const actions = CONTRACTS.interaction.actions;
    expect(Object.keys(CONTROLS.axes)).toEqual(['moveX', 'moveY']);
    for (const name of ['jump', 'interact', 'restart', 'pause'] as const) {
      expect(actions[name]).toBeDefined();
      expect(CONTROLS.buttons[name].keys.length).toBeGreaterThan(0);
      expect(CONTROLS.buttons[name].pad.length).toBeGreaterThan(0);
    }
  });

  it('maps WASD, Space, E and R, and keeps a sub-tick tap', () => {
    const raw = createRawState();
    raw.keys.add('KeyW');
    raw.keys.add('KeyD');
    raw.taps.add('Space');
    raw.taps.add('KeyE');
    raw.taps.add('KeyR');
    const f = resolveFrame(CONTROLS, raw);
    expect(f.axes).toEqual({ moveX: 1, moveY: 1 });
    expect([...f.held].sort()).toEqual(['interact', 'jump', 'restart']);
  });

  it('maps the standard gamepad: left stick moves, A jumps, X uses, View restarts', () => {
    const raw = createRawState();
    raw.pad = { axes: [0.5, -1, 0, 0], buttons: Array.from({ length: 17 }, (_, i) => (i === 0 || i === 2 || i === 8 ? 1 : 0)) };
    const f = resolveFrame(CONTROLS, raw);
    expect(f.axes.moveX).toBeCloseTo(0.5);
    expect(f.axes.moveY).toBe(1);
    expect([...f.held].sort()).toEqual(['interact', 'jump', 'restart']);
    expect(promptLabel(CONTROLS, 'interact', 'gamepad')).toBe('X');
    expect(promptLabel(CONTROLS, 'interact', 'keyboard')).toBe('E');
  });

  it('maps the phone overlay: stick moves, JUMP and USE buttons', () => {
    const raw = createRawState();
    raw.touch.stick.x = -1;
    raw.touch.taps.add('jump');
    raw.touch.held.add('use');
    const f = resolveFrame(CONTROLS, raw);
    expect(f.axes.moveX).toBe(-1);
    expect([...f.held].sort()).toEqual(['interact', 'jump']);
    const labels = (TOUCH.buttons ?? []).map((b) => b.label);
    expect(labels).toContain('JUMP');
    expect(labels).toContain('USE');
  });

  it.each(PHONE_VIEWPORTS)('touch buttons fit, are large enough and apart at %o', (viewport) => {
    expect(auditTouchLayout({ controls: touchLayoutRects(TOUCH, viewport), viewport, minSize: CONTRACTS.interaction.minTouchTargetPx })).toEqual([]);
  });
});
