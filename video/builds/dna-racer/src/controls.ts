/**
 * Device bindings for Ridgeline Racer and the mapping from a sampled action frame to car controls.
 * Extends the Kit's tested driving set: mouse buttons work the pedals, N makes a new track.
 * Pure (no DOM), so the mapping is unit tested.
 */
import { BINDINGS, TOUCH_LAYOUTS, type ActionFrame, type Bindings } from './kit/input.js';
import { clamp, createRng, deriveSeed } from './kit/random.js';
import type { Controls } from './sim.js';

export const DRIVING = {
  ...BINDINGS.driving,
  axes: {
    ...BINDINGS.driving.axes,
    // Mouse: left button is gas, right button is brake (index -1 never fires, so only the positive side is bound).
    throttle: { ...BINDINGS.driving.axes.throttle, mouse: [-1, 0] },
    brake: { ...BINDINGS.driving.axes.brake, mouse: [-1, 2] },
  },
  buttons: { ...BINDINGS.driving.buttons, newTrack: { keys: ['KeyN'] } },
} as const satisfies Bindings;

export const TOUCH = TOUCH_LAYOUTS.driving;

/** Radians of mouse movement that turn the virtual wheel from center to full lock. */
export const MOUSE_STEER_PER_PX = 0.0045;

/**
 * Car controls from one action frame. The Kit's steer axis is positive to the right; the handling
 * model turns left for positive steer, so it is negated. `mouseSteer` is the virtual wheel from
 * mouse driving, already positive to the left.
 */
export function controlsFromFrame(frame: Pick<ActionFrame, 'axes' | 'held'>, mouseSteer = 0, out: Controls = { steer: 0, throttle: 0, brake: 0, drift: false }): Controls {
  out.steer = clamp(-(frame.axes.steer ?? 0) + mouseSteer, -1, 1);
  out.throttle = clamp(frame.axes.throttle ?? 0, 0, 1);
  out.brake = clamp(frame.axes.brake ?? 0, 0, 1);
  out.drift = frame.held.has('drift');
  return out;
}

/** Seeded car paint as hue (degrees), saturation and value, kept away from the greens of the land. */
export function paintFor(seed: number): { h: number; s: number; v: number } {
  const rng = createRng(deriveSeed(seed, 'paint'));
  const families: readonly [number, number][] = [[352, 372], [14, 34], [40, 50], [196, 222], [226, 250], [282, 322]];
  const [lo, hi] = rng.pick(families);
  return { h: rng.range(lo, hi) % 360, s: rng.range(0.7, 0.9), v: rng.range(0.62, 0.86) };
}
