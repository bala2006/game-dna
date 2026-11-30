/** Device bindings onto the contract's actions, and the phone overlay. Pure data. */
import { BINDINGS, type Bindings, type TouchLayout } from './kit/input.js';

export const CONTROLS = {
  axes: BINDINGS.onFoot.axes,
  buttons: {
    jump: { keys: ['Space'], pad: [0], touch: 'jump' },
    interact: { keys: ['KeyE'], pad: [2], touch: 'use' },
    restart: { keys: ['KeyR'], pad: [8] },
    pause: { keys: ['KeyP'], pad: [9], touch: 'pause' },
    mute: { keys: ['KeyM'] },
  },
  look: BINDINGS.onFoot.look,
} as const satisfies Bindings;

/** Floating move stick on the left, drag to look on the free area, USE (the main verb) and JUMP under the right thumb. */
export const TOUCH: TouchLayout = {
  stick: true,
  look: true,
  stickRadius: 60,
  buttons: [
    { id: 'use', label: 'USE', size: 84, right: 28, bottom: 34 },
    { id: 'jump', label: 'JUMP', size: 68, right: 128, bottom: 40 },
    { id: 'pause', label: 'II', size: 48, right: 22, top: 20 },
  ],
};

/** Viewports every touch layout check runs at: small, notched and large landscape phones. */
export const PHONE_VIEWPORTS = [{ w: 667, h: 375 }, { w: 844, h: 390 }, { w: 932, h: 430 }] as const;
