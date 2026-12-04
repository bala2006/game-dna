/**
 * Browser input for the racer: keyboard, standard-mapping gamepad and a touch overlay, merged into
 * DriveInput per tick and edge-triggered UiButtons per frame. Rules read these, never raw keys.
 *
 * Keyboard: W/Up throttle, S/Down brake, A/Left steer left, D/Right steer right, C camera, R reset,
 *           Esc/P pause, Enter/Space start, Q look back (held), M mute.
 * Gamepad:  LS X steer, RT throttle, LT brake, Y camera, B reset, Start pause, A start, X look back.
 * Touch:    steer pads bottom-left, brake/gas bottom-right, CAM and II top-right; a tap elsewhere is `start`.
 */
import type { DriveInput, UiButtons } from '../contracts';
import { createInputCore, GAME_KEYS } from './core';
import { createTouchOverlay } from './touch';

export interface InputSystem {
  sampleDrive(dt: number): DriveInput;
  sampleButtons(): UiButtons;
  /** Forces the touch overlay on or off. Before the first call it shows on coarse-pointer devices and after the first touch. */
  setTouchVisible(on: boolean): void;
  dispose(): void;
}

const isEditable = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT');

export function createInput(root: HTMLElement): InputSystem {
  const core = createInputCore();
  const raw = core.raw;
  const overlay = createTouchOverlay(root, raw);

  let forced: boolean | null = null;
  let touchSeen = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  const applyVisibility = () => overlay.show(forced ?? touchSeen);
  applyVisibility();

  const onKey = (down: boolean) => (e: KeyboardEvent) => {
    if (!GAME_KEYS.has(e.code) || isEditable(e.target)) return;
    if (down && (e.ctrlKey || e.metaKey || e.altKey)) return; // leave browser shortcuts alone (Ctrl+R etc.)
    e.preventDefault();
    if (down) {
      if (e.repeat) return;
      raw.keys.add(e.code);
      raw.taps.add(e.code);
    } else {
      raw.keys.delete(e.code);
    }
  };
  const keyDown = onKey(true);
  const keyUp = onKey(false);
  const releaseAll = () => { core.releaseAll(); overlay.release(); };
  const onVisibility = () => { if (document.hidden) releaseAll(); };
  // A touch outside the overlay buttons is a "start" tap (start screen) and reveals the overlay.
  const onRootPointer = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' || overlay.owns(e.target)) return;
    raw.touch.taps.add('start');
    if (!touchSeen) { touchSeen = true; applyVisibility(); }
  };

  addEventListener('keydown', keyDown);
  addEventListener('keyup', keyUp);
  addEventListener('blur', releaseAll);
  document.addEventListener('visibilitychange', onVisibility);
  root.addEventListener('pointerdown', onRootPointer);

  const pollPad = () => {
    const pads = typeof navigator !== 'undefined' && navigator.getGamepads ? [...navigator.getGamepads()] : [];
    const live = pads.filter((p): p is Gamepad => !!p && p.connected);
    const pad = live.find((p) => p.mapping === 'standard') ?? live[0];
    raw.pad = pad
      ? { axes: [...pad.axes], buttons: pad.buttons.map((b) => Math.max(b.value, b.pressed ? 1 : 0)) }
      : null;
  };

  return {
    sampleDrive(dt) {
      pollPad();
      return core.sampleDrive(dt);
    },
    sampleButtons() {
      pollPad();
      return core.sampleButtons();
    },
    setTouchVisible(on) {
      forced = on;
      applyVisibility();
    },
    dispose() {
      removeEventListener('keydown', keyDown);
      removeEventListener('keyup', keyUp);
      removeEventListener('blur', releaseAll);
      document.removeEventListener('visibilitychange', onVisibility);
      root.removeEventListener('pointerdown', onRootPointer);
      overlay.remove();
      releaseAll();
    },
  };
}
