/** Device bindings for Trail Walk: the Kit's on-foot set plus reset, Esc for pause and RB as a second sprint. */
import { BINDINGS, TOUCH_LAYOUTS, type Bindings, type TouchLayout } from './kit/input.js';
import { idleInput, type SimInput } from './sim.js';
import type { ActionFrame } from './kit/input.js';

export const CONTROLS = {
  ...BINDINGS.onFoot,
  buttons: {
    ...BINDINGS.onFoot.buttons,
    sprint: { keys: ['ShiftLeft', 'ShiftRight'], pad: [10, 5], touch: 'sprint' },
    pause: { keys: ['KeyP', 'Escape'], pad: [9], touch: 'pause' },
    reset: { keys: ['KeyR'], pad: [8] },
  },
} as const satisfies Bindings;

/** The Kit's on-foot overlay: move stick, look drag, JUMP, RUN, USE, VIEW and pause. */
export const TOUCH: TouchLayout = TOUCH_LAYOUTS.onFoot;

/** Maps one sampled action frame onto the simulation's input. */
export function toSimInput(frame: ActionFrame, cameraYaw: number, extra: Partial<SimInput> = {}): SimInput {
  return {
    ...idleInput(cameraYaw),
    moveX: frame.axes.moveX ?? 0,
    moveY: frame.axes.moveY ?? 0,
    sprint: frame.held.has('sprint'),
    jump: frame.pressed.has('jump'),
    interact: frame.pressed.has('interact'),
    camera: frame.pressed.has('camera'),
    pause: frame.pressed.has('pause'),
    reset: frame.pressed.has('reset'),
    ...extra,
  };
}
