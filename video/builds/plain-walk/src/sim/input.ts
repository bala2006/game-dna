// Device-independent input for one frame. Keyboard/mouse, gamepad and touch
// all produce this same shape, so the simulation never sees raw devices.

export type Device = 'keyboard' | 'gamepad' | 'touch';

export interface InputFrame {
  /** Strafe, -1 (left) .. 1 (right). */
  moveX: number;
  /** Forward, -1 (back) .. 1 (forward). */
  moveY: number;
  /** Look change in radians this frame (positive = turn right / look down). */
  lookX: number;
  lookY: number;
  run: boolean;
  // Edge-triggered actions (true only on the frame the button went down).
  jump: boolean;
  interact: boolean;
  view: boolean;
  pause: boolean;
  reset: boolean;
  device: Device;
}

export function emptyFrame(device: Device = 'keyboard'): InputFrame {
  return {
    moveX: 0,
    moveY: 0,
    lookX: 0,
    lookY: 0,
    run: false,
    jump: false,
    interact: false,
    view: false,
    pause: false,
    reset: false,
    device,
  };
}
