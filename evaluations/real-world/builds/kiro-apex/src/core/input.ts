/** Pure input mapping: keyboard codes, gamepad state and touch pad position to a DriveInput. */
import type { DriveInput } from './car';
import { clamp } from './math';

export const KEYS = {
  left: ['ArrowLeft', 'KeyA'],
  right: ['ArrowRight', 'KeyD'],
  gas: ['ArrowUp', 'KeyW'],
  brake: ['ArrowDown', 'KeyS', 'Space'],
  camera: ['KeyC'],
  restart: ['KeyR'],
  newTrack: ['KeyN'],
  mute: ['KeyM'],
} as const;

/** Keys whose default browser action (scrolling) must be suppressed. */
export const DRIVE_CODES: ReadonlySet<string> = new Set<string>([
  ...KEYS.left,
  ...KEYS.right,
  ...KEYS.gas,
  ...KEYS.brake,
]);

const anyHeld = (held: ReadonlySet<string>, codes: readonly string[]) => codes.some((c) => held.has(c));

export function keysToDrive(held: ReadonlySet<string>): DriveInput {
  const left = anyHeld(held, KEYS.left);
  const right = anyHeld(held, KEYS.right);
  return {
    steer: (right ? 1 : 0) - (left ? 1 : 0),
    throttle: anyHeld(held, KEYS.gas) ? 1 : 0,
    brake: anyHeld(held, KEYS.brake) ? 1 : 0,
  };
}

/** Removes stick drift and rescales so the response starts at 0 just outside the dead zone. */
export function deadzone(v: number, dz = 0.15): number {
  const a = Math.abs(v);
  if (a <= dz) return 0;
  return Math.sign(v) * Math.min(1, (a - dz) / (1 - dz));
}

export interface PadButton {
  pressed: boolean;
  value: number;
}

/** Standard-mapping gamepad buttons. */
export const PAD = {
  a: 0,
  b: 1,
  x: 2,
  y: 3,
  lt: 6,
  rt: 7,
  back: 8,
  start: 9,
  dpadLeft: 14,
  dpadRight: 15,
} as const;

/** Analog value of a button (triggers report 0..1; `pressed` is only a fallback). */
const analog = (buttons: readonly PadButton[], i: number): number => {
  const b = buttons[i];
  if (!b) return 0;
  const v = Number.isFinite(b.value) ? b.value : 0;
  return v > 0 ? Math.min(1, v) : b.pressed ? 1 : 0;
};

/** Digital state of a button as 0 or 1. */
const digital = (buttons: readonly PadButton[], i: number): number => {
  const b = buttons[i];
  return b && (b.pressed || b.value > 0.5) ? 1 : 0;
};

/**
 * Left stick (or d-pad) steers, right trigger or A accelerates, left trigger or B brakes.
 * A slight curve on the stick gives finer control around the centre.
 */
export function gamepadToDrive(axes: readonly number[], buttons: readonly PadButton[]): DriveInput {
  const stick = deadzone(axes[0] ?? 0, 0.12);
  const curved = Math.sign(stick) * Math.pow(Math.abs(stick), 1.4);
  const dpad = digital(buttons, PAD.dpadRight) - digital(buttons, PAD.dpadLeft);
  const steer = Math.abs(dpad) > Math.abs(curved) ? dpad : curved;
  const throttle = Math.max(deadzone(analog(buttons, PAD.rt), 0.05), digital(buttons, PAD.a));
  const brake = Math.max(deadzone(analog(buttons, PAD.lt), 0.05), digital(buttons, PAD.b));
  return { steer: clamp(steer, -1, 1), throttle: clamp(throttle, 0, 1), brake: clamp(brake, 0, 1) };
}

/** Touch steering pad: finger position across the pad maps to -1..1 with a small centre dead zone. */
export function padSteer(clientX: number, padLeft: number, padWidth: number): number {
  if (padWidth <= 0) return 0;
  const centre = padLeft + padWidth / 2;
  const v = (clientX - centre) / (padWidth * 0.38);
  return deadzone(clamp(v, -1, 1), 0.08);
}

/** Combines devices: strongest steering wins, pedals take the maximum. */
export function combineDrive(inputs: readonly DriveInput[]): DriveInput {
  let steer = 0;
  let throttle = 0;
  let brake = 0;
  for (const i of inputs) {
    if (Math.abs(i.steer) > Math.abs(steer)) steer = i.steer;
    throttle = Math.max(throttle, i.throttle);
    brake = Math.max(brake, i.brake);
  }
  return { steer: clamp(steer, -1, 1), throttle: clamp(throttle, 0, 1), brake: clamp(brake, 0, 1) };
}
