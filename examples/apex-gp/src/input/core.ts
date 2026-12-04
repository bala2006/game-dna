/**
 * Pure input logic for the racer: bindings, keyboard/touch ramps, gamepad curves, device merge and
 * edge-triggered buttons. No DOM access, so tests drive it with a fake RawState.
 * Sign convention (src/contracts.ts): steer positive = LEFT.
 */
import type { DriveInput, UiButtons } from '../contracts';
import {
  type Bindings, type RawState, type TouchLayout,
  createRawState, resolveFrame,
} from '../kit/input/input/implementation';

/** Keyboard and gamepad-button bindings in the kit format. Axes are keyboard only; pad and touch axes are read below. */
export const DRIVE_BINDINGS = {
  axes: {
    // [negative keys, positive keys]; positive steer is LEFT.
    steer: { keys: [['KeyD', 'ArrowRight'], ['KeyA', 'ArrowLeft']] },
    throttle: { keys: [[], ['KeyW', 'ArrowUp']] },
    brake: { keys: [[], ['KeyS', 'ArrowDown']] },
  },
  buttons: {
    // Standard mapping: A 0, B 1, X 2, Y 3, Start/Menu 9.
    cameraNext: { keys: ['KeyC'], pad: [3], touch: 'cam' },
    reset: { keys: ['KeyR'], pad: [1] },
    pause: { keys: ['Escape', 'KeyP'], pad: [9], touch: 'pause' },
    start: { keys: ['Enter', 'NumpadEnter', 'Space'], pad: [0], touch: 'start' },
    lookBack: { keys: ['KeyQ'], pad: [2] },
    mute: { keys: ['KeyM'] },
  },
} as const satisfies Bindings;

export type ButtonName = keyof typeof DRIVE_BINDINGS.buttons;
const BUTTON_NAMES = Object.keys(DRIVE_BINDINGS.buttons) as ButtonName[];

/** Every key code the game owns; the adapter calls preventDefault only for these. */
export const GAME_KEYS: ReadonlySet<string> = new Set<string>([
  ...Object.values(DRIVE_BINDINGS.axes).flatMap((a) => a.keys.flat()),
  ...Object.values(DRIVE_BINDINGS.buttons).flatMap((b) => b.keys),
]);

/** Pad indices for analog axes (standard mapping). */
export const PAD = { steerAxis: 0, throttleButton: 7, brakeButton: 6 } as const;

/** Tuning. Times are seconds from 0 to full (rise) or full to 0 (fall). */
export const TUNING = {
  steerRise: 0.12,
  steerFall: 0.05,
  pedalRise: 0.08,
  pedalFall: 0.05,
  stickDeadzone: 0.12,
  /** Stick response exponent; 1 is linear. */
  stickExponent: 1.5,
  triggerDeadzone: 0.04,
} as const;

/**
 * Moves `cur` toward `target` at constant rates: away from zero takes `rise` seconds per unit,
 * toward zero takes `fall` seconds per unit. Crossing zero recenters first at the fall rate.
 * Exact for any dt split, so the result does not depend on frame rate.
 */
export function rampAxis(cur: number, target: number, dt: number, rise: number, fall: number): number {
  if (!(dt > 0) || cur === target) return dt > 0 ? target : cur;
  let budget = dt;
  const sameSide = Math.sign(cur) === Math.sign(target) || target === 0 || cur === 0;
  // Phase 1: shrink toward zero (or down to a smaller target on the same side).
  if (cur !== 0 && (!sameSide || Math.abs(target) < Math.abs(cur))) {
    const end = sameSide ? target : 0;
    const need = Math.abs(cur - end) * fall;
    if (fall > 0 && need > budget) return cur + Math.sign(end - cur) * (budget / fall);
    budget -= need;
    cur = end;
    if (cur === target) return cur;
  }
  // Phase 2: grow away from zero toward target.
  const need = Math.abs(target - cur) * rise;
  if (rise > 0 && need > budget) return cur + Math.sign(target - cur) * (budget / rise);
  return target;
}

/** Gamepad stick X (-1 left .. 1 right) to steer (positive LEFT), with a rescaled dead zone and a mild curve. */
export function padSteer(x: number, deadzone: number = TUNING.stickDeadzone, exponent: number = TUNING.stickExponent): number {
  if (!Number.isFinite(x)) return 0;
  const m = Math.abs(x);
  if (m <= deadzone) return 0;
  const n = Math.min(1, (m - deadzone) / (1 - deadzone));
  return -Math.sign(x) * n ** exponent;
}

/** Analog trigger 0..1 with a small rescaled dead zone. */
export function padTrigger(v: number, deadzone: number = TUNING.triggerDeadzone): number {
  if (!Number.isFinite(v) || v <= deadzone) return 0;
  return Math.min(1, (v - deadzone) / (1 - deadzone));
}

/** The value with the larger magnitude (first wins ties). */
export function maxMagnitude(a: number, b: number): number {
  return Math.abs(b) > Math.abs(a) ? b : a;
}

export interface InputCore {
  readonly raw: RawState;
  /** Call once per sim tick with the tick length. Merges keyboard, touch and gamepad. */
  sampleDrive(dt: number): DriveInput;
  /** Call once per frame. Reports presses since the last call (sub-frame taps count once) and clears taps. */
  sampleButtons(): UiButtons;
  /** Drops every held key and touch (blur, tab hidden, overlay hidden). */
  releaseAll(): void;
}

/**
 * The device-independent core. The DOM adapter writes `raw` (keys, taps, touch.held, touch.taps, pad)
 * and calls the samplers. `raw.pad` holds unprocessed axes and button values.
 */
export function createInputCore(raw: RawState = createRawState()): InputCore {
  const digital = { steer: 0, throttle: 0, brake: 0 };
  let prevHeld = new Set<string>();
  const touchOn = (id: string) => raw.touch.held.has(id) || raw.touch.taps.has(id);

  return {
    raw,
    sampleDrive(dt) {
      const step = Number.isFinite(dt) && dt > 0 ? Math.min(dt, 0.25) : 0;
      const keys = resolveFrame(DRIVE_BINDINGS, raw).axes;
      const touchSteer = (touchOn('steerL') ? 1 : 0) - (touchOn('steerR') ? 1 : 0);
      const tSteer = maxMagnitude(keys.steer ?? 0, touchSteer);
      const tThrottle = Math.max(keys.throttle ?? 0, touchOn('gas') ? 1 : 0);
      const tBrake = Math.max(keys.brake ?? 0, touchOn('brake') ? 1 : 0);
      digital.steer = rampAxis(digital.steer, tSteer, step, TUNING.steerRise, TUNING.steerFall);
      digital.throttle = rampAxis(digital.throttle, tThrottle, step, TUNING.pedalRise, TUNING.pedalFall);
      digital.brake = rampAxis(digital.brake, tBrake, step, TUNING.pedalRise, TUNING.pedalFall);

      const pad = raw.pad;
      const pSteer = pad ? padSteer(pad.axes[PAD.steerAxis] ?? 0) : 0;
      const pThrottle = pad ? padTrigger(pad.buttons[PAD.throttleButton] ?? 0) : 0;
      const pBrake = pad ? padTrigger(pad.buttons[PAD.brakeButton] ?? 0) : 0;

      const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
      return {
        steer: clamp(maxMagnitude(digital.steer, pSteer), -1, 1),
        throttle: clamp(Math.max(digital.throttle, pThrottle), 0, 1),
        brake: clamp(Math.max(digital.brake, pBrake), 0, 1),
      };
    },
    sampleButtons() {
      const { held } = resolveFrame(DRIVE_BINDINGS, raw);
      const out: UiButtons = { cameraNext: false, reset: false, pause: false, start: false, lookBack: false, mute: false };
      for (const name of BUTTON_NAMES) {
        const b: { keys: readonly string[]; touch?: string } = DRIVE_BINDINGS.buttons[name];
        // A fresh keydown or touch-down since the last sample is a new press even if the action stayed held.
        const tapped = b.keys.some((k) => raw.taps.has(k)) || (b.touch !== undefined && raw.touch.taps.has(b.touch));
        const isHeld = held.has(name);
        out[name] = name === 'lookBack' ? isHeld : (isHeld && !prevHeld.has(name)) || tapped;
      }
      prevHeld = held;
      raw.taps.clear();
      raw.mouseTaps.clear();
      raw.touch.taps.clear();
      return out;
    },
    releaseAll() {
      raw.keys.clear();
      raw.mouse.clear();
      raw.touch.held.clear();
      raw.touch.stick.x = raw.touch.stick.y = 0;
    },
  };
}

/**
 * Touch layout in the kit format for a viewport in CSS px. Steer pads bottom-left, brake and gas
 * bottom-right, camera and pause small at the top-right. Portrait screens get narrower pads.
 */
export function touchLayoutFor(viewport: { w: number; h: number }): TouchLayout {
  const portrait = viewport.h > viewport.w;
  const pad = portrait ? { w: 76, h: 110, gap: 10, edge: 12 } : { w: 104, h: 120, gap: 16, edge: 16 };
  const bottom = portrait ? 28 : 20;
  return {
    stick: false,
    look: false,
    buttons: [
      { id: 'steerL', label: '\u25C0', shape: 'pedal', width: pad.w, height: pad.h, left: pad.edge, bottom },
      { id: 'steerR', label: '\u25B6', shape: 'pedal', width: pad.w, height: pad.h, left: pad.edge + pad.w + pad.gap, bottom },
      { id: 'gas', label: 'GAS', shape: 'pedal', width: pad.w, height: pad.h + 20, right: pad.edge, bottom },
      { id: 'brake', label: 'BRAKE', shape: 'pedal', width: pad.w, height: pad.h, right: pad.edge + pad.w + pad.gap, bottom },
      { id: 'cam', label: 'CAM', size: 52, right: 16, top: 16 },
      { id: 'pause', label: 'II', size: 52, right: 80, top: 16 },
    ],
  };
}

/** Buttons a finger may slide onto while held (steer pads and pedals). */
export const SLIDE_BUTTONS: ReadonlySet<string> = new Set(['steerL', 'steerR', 'gas', 'brake']);
