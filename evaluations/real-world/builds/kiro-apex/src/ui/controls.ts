/** Browser input devices: keyboard, gamepads and the on-screen touch controls. */
import type { DriveInput } from '../core/car';
import { DRIVE_CODES, PAD, combineDrive, gamepadToDrive, keysToDrive, padSteer } from '../core/input';

/** `confirm` (Enter, or A on a gamepad) restarts from the finish screen. */
export type Action = 'camera' | 'restart' | 'newTrack' | 'mute' | 'confirm';

const ACTION_KEYS: Record<string, Action> = {
  KeyC: 'camera',
  KeyR: 'restart',
  KeyN: 'newTrack',
  KeyM: 'mute',
};

/** Maps `event.key` to a physical code for events that come without `code`. */
function codeFromKey(key: string): string {
  if (key.startsWith('Arrow')) return key;
  if (key === ' ' || key === 'Spacebar') return 'Space';
  if (key.length === 1 && /[a-z]/i.test(key)) return `Key${key.toUpperCase()}`;
  return key;
}

export function isTouchDevice(): boolean {
  return (
    'ontouchstart' in window ||
    (navigator.maxTouchPoints ?? 0) > 0 ||
    (typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches)
  );
}

/** A button that is "down" while any finger, pen or mouse holds it. Short taps still register. */
class HoldButton {
  private readonly pointers = new Set<number>();
  private touches = 0;
  private latched = false;

  constructor(private readonly el: HTMLElement, onGesture: () => void) {
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.pointers.add(e.pointerId);
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        /* synthetic events may not support capture */
      }
      this.latched = true;
      onGesture();
      this.sync();
    });
    const release = (e: PointerEvent) => {
      this.pointers.delete(e.pointerId);
      this.sync();
    };
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
    el.addEventListener('lostpointercapture', release);
    el.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        this.touches = e.targetTouches.length;
        this.latched = true;
        onGesture();
        this.sync();
      },
      { passive: false },
    );
    const touchEnd = (e: TouchEvent) => {
      this.touches = e.targetTouches.length;
      this.sync();
    };
    el.addEventListener('touchend', touchEnd);
    el.addEventListener('touchcancel', touchEnd);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  get down(): boolean {
    return this.pointers.size > 0 || this.touches > 0;
  }

  /** True if held now, or tapped since the last read. */
  read(): boolean {
    const v = this.down || this.latched;
    this.latched = false;
    return v;
  }

  reset(): void {
    this.pointers.clear();
    this.touches = 0;
    this.latched = false;
    this.sync();
  }

  private sync(): void {
    this.el.classList.toggle('active', this.down);
  }
}

/** On-screen steering pad plus GAS and BRAKE buttons. */
export class TouchControls {
  private readonly gas: HoldButton;
  private readonly brake: HoldButton;
  private steer = 0;
  private steerPointer: number | null = null;
  private steerTouch = false;

  constructor(
    private readonly root: HTMLElement,
    private readonly pad: HTMLElement,
    private readonly knob: HTMLElement,
    gasEl: HTMLElement,
    brakeEl: HTMLElement,
    onGesture: () => void,
  ) {
    this.gas = new HoldButton(gasEl, onGesture);
    this.brake = new HoldButton(brakeEl, onGesture);

    const setFromX = (clientX: number) => {
      const r = pad.getBoundingClientRect();
      this.steer = padSteer(clientX, r.left, r.width);
      this.drawKnob();
    };
    pad.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.steerPointer = e.pointerId;
      try {
        pad.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      onGesture();
      setFromX(e.clientX);
    });
    pad.addEventListener('pointermove', (e) => {
      if (e.pointerId === this.steerPointer) setFromX(e.clientX);
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== this.steerPointer) return;
      this.steerPointer = null;
      if (!this.steerTouch) this.centre();
    };
    pad.addEventListener('pointerup', end);
    pad.addEventListener('pointercancel', end);
    pad.addEventListener('lostpointercapture', end);
    pad.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        this.steerTouch = true;
        onGesture();
        const t = e.targetTouches[e.targetTouches.length - 1];
        if (t) setFromX(t.clientX);
      },
      { passive: false },
    );
    pad.addEventListener(
      'touchmove',
      (e) => {
        e.preventDefault();
        const t = e.targetTouches[e.targetTouches.length - 1];
        if (t) setFromX(t.clientX);
      },
      { passive: false },
    );
    const touchEnd = (e: TouchEvent) => {
      if (e.targetTouches.length === 0) {
        this.steerTouch = false;
        if (this.steerPointer === null) this.centre();
      }
    };
    pad.addEventListener('touchend', touchEnd);
    pad.addEventListener('touchcancel', touchEnd);
    pad.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  get visible(): boolean {
    return !this.root.classList.contains('hidden');
  }

  setVisible(v: boolean): void {
    this.root.classList.toggle('hidden', !v);
    document.body.classList.toggle('touch-ui', v);
  }

  read(): DriveInput {
    return { steer: this.steer, throttle: this.gas.read() ? 1 : 0, brake: this.brake.read() ? 1 : 0 };
  }

  reset(): void {
    this.gas.reset();
    this.brake.reset();
    this.steerPointer = null;
    this.steerTouch = false;
    this.centre();
  }

  private centre(): void {
    this.steer = 0;
    this.drawKnob();
  }

  private drawKnob(): void {
    const w = this.pad.clientWidth || 200;
    this.knob.style.transform = `translate(-50%, -50%) translateX(${(this.steer * w * 0.38).toFixed(1)}px)`;
  }
}

/** Keyboard + gamepads + touch, merged into one DriveInput per frame. */
export class Controls {
  private readonly held = new Set<string>();
  private readonly tapped = new Set<string>();
  private readonly padPrev = new Map<number, boolean[]>();
  onAction: (a: Action) => void = () => {};
  onGamepad: (name: string, connected: boolean) => void = () => {};
  gamepadActive = false;

  constructor(
    readonly touch: TouchControls,
    private readonly onGesture: () => void,
  ) {
    window.addEventListener('keydown', (e) => this.keyDown(e));
    window.addEventListener('keyup', (e) => {
      const code = e.code || codeFromKey(e.key);
      this.held.delete(code);
    });
    window.addEventListener('blur', () => this.releaseAll());
    window.addEventListener('gamepadconnected', (e) => this.onGamepad((e as GamepadEvent).gamepad.id, true));
    window.addEventListener('gamepaddisconnected', (e) => this.onGamepad((e as GamepadEvent).gamepad.id, false));
  }

  private keyDown(e: KeyboardEvent): void {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const code = e.code || codeFromKey(e.key);
    if (DRIVE_CODES.has(code)) {
      e.preventDefault();
      this.held.add(code);
      this.tapped.add(code);
    }
    this.onGesture();
    if (e.repeat) return;
    const action = ACTION_KEYS[code];
    if (action) {
      e.preventDefault();
      this.onAction(action);
    } else if (code === 'Enter' || code === 'NumpadEnter') {
      this.onAction('confirm');
    }
  }

  releaseAll(): void {
    this.held.clear();
    this.tapped.clear();
    this.touch.reset();
  }

  /** Reads every device. Call once per rendered frame. */
  poll(): DriveInput {
    const keys = new Set(this.held);
    for (const k of this.tapped) keys.add(k);
    this.tapped.clear();
    const inputs: DriveInput[] = [keysToDrive(keys), this.touch.read()];

    const pads = typeof navigator.getGamepads === 'function' ? navigator.getGamepads() : [];
    let any = false;
    for (const pad of pads) {
      if (!pad || !pad.connected) continue;
      any = true;
      const buttons = Array.from(pad.buttons, (b) => ({ pressed: b.pressed, value: b.value }));
      inputs.push(gamepadToDrive(pad.axes, buttons));
      const prev = this.padPrev.get(pad.index) ?? [];
      const now = buttons.map((b) => b.pressed);
      const edge = (i: number) => now[i] && !prev[i];
      if (edge(PAD.y)) this.onAction('camera');
      if (edge(PAD.a)) this.onAction('confirm');
      if (edge(PAD.start)) this.onAction('restart');
      if (edge(PAD.back)) this.onAction('newTrack');
      this.padPrev.set(pad.index, now);
    }
    this.gamepadActive = any;
    return combineDrive(inputs);
  }
}
