/**
 * Actions, device bindings and the phone overlay for Apex Sprint. Built by spreading the Kit's
 * tested `driving` set: arrows or WASD, RT and LT pedals, left stick steering, a horizontal
 * floating stick plus GAS and BRAKE pedals on touch. Pure data and mapping, testable in Node.
 */
import { BINDINGS, type ActionFrame, type Bindings, type TouchLayout } from './kit/input.js';
import type { DriveInput } from './sim.js';

const D = BINDINGS.driving;

export const DRIVE_BINDINGS = {
  axes: {
    steer: D.axes.steer,
    throttle: D.axes.throttle,
    brake: D.axes.brake,
  },
  buttons: {
    drift: D.buttons.drift,
    camera: D.buttons.camera,
    restart: { keys: ['KeyR'], pad: [8], touch: 'restart' },
    newTrack: { keys: ['KeyN'], pad: [2], touch: 'newTrack' },
    pause: { keys: ['KeyP', 'Escape'], pad: [9], touch: 'pause' },
    confirm: { keys: ['Enter'], pad: [0] },
    mute: { keys: ['KeyM'] },
  },
  look: { pad: D.look.pad, invertY: false },
} as const satisfies Bindings;

/** GAS and BRAKE pedals under the right thumb, steering under the left, view and pause up top. */
export const TOUCH_LAYOUT = {
  stick: 'x',
  look: false,
  stickRadius: 60,
  buttons: [
    { id: 'gas', label: 'GAS', shape: 'pedal', width: 86, height: 116, right: 22, bottom: 34 },
    { id: 'brake', label: 'BRAKE', shape: 'pedal', width: 78, height: 92, right: 122, bottom: 34 },
    { id: 'drift', label: 'DRIFT', size: 62, right: 34, bottom: 162 },
    { id: 'cam', label: 'CAM', size: 54, right: 22, top: 76 },
    { id: 'pause', label: 'II', size: 48, left: 22, top: 112 },
  ],
} as const satisfies TouchLayout;

/**
 * Device actions to the simulation's input. The bindings read steer positive to the right
 * (D, right arrow, stick right); the handling model turns left for positive steer, so it flips.
 */
export function driveInput(frame: Pick<ActionFrame, 'axes' | 'held'>): DriveInput {
  return {
    steer: -(frame.axes.steer ?? 0),
    throttle: Math.max(0, frame.axes.throttle ?? 0),
    brake: Math.max(0, frame.axes.brake ?? 0),
    drift: frame.held.has('drift'),
  };
}
