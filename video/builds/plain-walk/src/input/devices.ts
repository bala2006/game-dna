// Keyboard + mouse, gamepad and touch, merged into one InputFrame per frame.

import { Device, emptyFrame, InputFrame } from '../sim/input';

export type Action = 'jump' | 'interact' | 'view' | 'pause' | 'reset';

const MOUSE_SENS = 0.0024; // rad per pixel
const TOUCH_SENS = 0.0055; // rad per pixel
const PAD_LOOK = 2.8; // rad per second at full deflection
const DEADZONE = 0.18;
const STICK_RADIUS = 56; // px

const KEY_ACTIONS: Record<string, Action> = {
  KeyE: 'interact',
  Space: 'jump',
  KeyV: 'view',
  KeyP: 'pause',
  Escape: 'pause',
  KeyR: 'reset',
};

// Standard gamepad mapping.
const PAD_ACTIONS: [number, Action][] = [
  [0, 'jump'], // A / Cross
  [2, 'interact'], // X / Square
  [3, 'view'], // Y / Triangle
  [9, 'pause'], // Start / Options
  [8, 'reset'], // Back / Share
];
const PAD_RUN = [4, 5, 10]; // bumpers, left stick click
const PAD_TRIGGERS = [6, 7];

function dead(v: number): number {
  const a = Math.abs(v);
  if (a < DEADZONE) return 0;
  return Math.sign(v) * ((a - DEADZONE) / (1 - DEADZONE));
}

export interface TouchElements {
  root: HTMLElement;
  stickBase: HTMLElement;
  stickKnob: HTMLElement;
  buttons: { jump: HTMLElement; run: HTMLElement; use: HTMLElement; view: HTMLElement };
}

export class InputManager {
  device: Device = 'keyboard';
  touchRun = false;
  touchActive = false;
  onPointerLockLost: (() => void) | null = null;
  /** Called on any key/button/touch so the game can react (e.g. hide the intro hint). */
  onAnyInput: (() => void) | null = null;

  private keys = new Set<string>();
  private edges = new Set<Action>();
  private mouseX = 0;
  private mouseY = 0;
  private dragging = false;
  private lockLostAt = -1e9;
  private padPrev: boolean[] = [];
  private stick = { id: -1, ox: 0, oy: 0, x: 0, y: 0 };
  private look = { id: -1, lx: 0, ly: 0 };
  private touchLookX = 0;
  private touchLookY = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private touch: TouchElements,
  ) {
    this.bindKeyboard();
    this.bindMouse();
    this.bindTouch();
    if (window.matchMedia?.('(pointer: coarse)').matches) this.showTouch();
  }

  /** Queue an action as if its button were pressed (used by on-screen buttons and ?dev). */
  inject(a: Action): void {
    this.edges.add(a);
  }

  get pointerLocked(): boolean {
    return document.pointerLockElement === this.canvas;
  }

  requestLock(): void {
    if (this.device === 'touch' || this.pointerLocked) return;
    try {
      const r = this.canvas.requestPointerLock() as unknown;
      if (r && typeof (r as Promise<void>).catch === 'function') (r as Promise<void>).catch(() => {});
    } catch {
      /* drag-to-look still works */
    }
  }

  private bindKeyboard(): void {
    window.addEventListener('keydown', (e) => {
      if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
      this.device = 'keyboard';
      this.onAnyInput?.();
      this.keys.add(e.code);
      if (e.repeat) return;
      const a = KEY_ACTIONS[e.code];
      if (!a) return;
      // Esc that just released pointer lock already paused the game.
      if (e.code === 'Escape' && performance.now() - this.lockLostAt < 250) return;
      this.edges.add(a);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());
  }

  private bindMouse(): void {
    this.canvas.addEventListener('mousedown', (e) => {
      if (this.touchActive) return;
      this.device = 'keyboard';
      this.onAnyInput?.();
      if (e.button === 0) {
        this.dragging = true;
        this.requestLock();
      }
    });
    window.addEventListener('mouseup', () => (this.dragging = false));
    window.addEventListener('mousemove', (e) => {
      if (this.pointerLocked || this.dragging) {
        this.mouseX += e.movementX;
        this.mouseY += e.movementY;
      }
    });
    document.addEventListener('pointerlockchange', () => {
      if (!this.pointerLocked) {
        this.lockLostAt = performance.now();
        this.onPointerLockLost?.();
      }
    });
  }

  private showTouch(): void {
    if (this.touchActive) return;
    this.touchActive = true;
    this.touch.root.classList.add('active');
    document.body.classList.add('touch');
  }

  private bindTouch(): void {
    const { root, buttons } = this.touch;
    window.addEventListener(
      'touchstart',
      () => {
        this.showTouch();
        this.device = 'touch';
      },
      { passive: true },
    );
    const press = (el: HTMLElement, fn: () => void) => {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.device = 'touch';
        this.onAnyInput?.();
        el.classList.add('down');
        fn();
      });
      const up = () => el.classList.remove('down');
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('pointerleave', up);
    };
    press(buttons.jump, () => this.edges.add('jump'));
    press(buttons.use, () => this.edges.add('interact'));
    press(buttons.view, () => this.edges.add('view'));
    press(buttons.run, () => {
      this.touchRun = !this.touchRun;
      buttons.run.classList.toggle('on', this.touchRun);
    });

    root.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') {
        // Hybrid devices: a mouse over the touch layer still looks around.
        this.device = 'keyboard';
        this.dragging = true;
        this.requestLock();
        return;
      }
      this.device = 'touch';
      this.onAnyInput?.();
      e.preventDefault();
      if (e.clientX < window.innerWidth * 0.42 && this.stick.id < 0) {
        this.stick = { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, y: 0 };
        this.placeStick(e.clientX, e.clientY, 0, 0);
        this.touch.stickBase.classList.add('shown');
      } else if (this.look.id < 0) {
        this.look = { id: e.pointerId, lx: e.clientX, ly: e.clientY };
      }
      root.setPointerCapture?.(e.pointerId);
    });
    root.addEventListener('pointermove', (e) => {
      if (e.pointerId === this.stick.id) {
        let dx = e.clientX - this.stick.ox;
        let dy = e.clientY - this.stick.oy;
        const l = Math.hypot(dx, dy);
        if (l > STICK_RADIUS) {
          dx = (dx / l) * STICK_RADIUS;
          dy = (dy / l) * STICK_RADIUS;
        }
        this.stick.x = dx / STICK_RADIUS;
        this.stick.y = dy / STICK_RADIUS;
        this.placeStick(this.stick.ox, this.stick.oy, dx, dy);
      } else if (e.pointerId === this.look.id) {
        this.touchLookX += e.clientX - this.look.lx;
        this.touchLookY += e.clientY - this.look.ly;
        this.look.lx = e.clientX;
        this.look.ly = e.clientY;
      }
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId === this.stick.id) {
        this.stick = { id: -1, ox: 0, oy: 0, x: 0, y: 0 };
        this.touch.stickBase.classList.remove('shown');
      }
      if (e.pointerId === this.look.id) this.look.id = -1;
    };
    root.addEventListener('pointerup', end);
    root.addEventListener('pointercancel', end);
  }

  private placeStick(ox: number, oy: number, dx: number, dy: number): void {
    const b = this.touch.stickBase;
    b.style.left = `${ox}px`;
    b.style.top = `${oy}px`;
    this.touch.stickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  }

  poll(dt: number): InputFrame {
    const f = emptyFrame(this.device);
    const k = this.keys;
    // Keyboard
    let kx = 0;
    let ky = 0;
    if (k.has('KeyW') || k.has('ArrowUp')) ky += 1;
    if (k.has('KeyS') || k.has('ArrowDown')) ky -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) kx += 1;
    if (k.has('KeyA') || k.has('ArrowLeft')) kx -= 1;
    f.moveX += kx;
    f.moveY += ky;
    f.run = k.has('ShiftLeft') || k.has('ShiftRight');
    f.lookX += this.mouseX * MOUSE_SENS;
    f.lookY += this.mouseY * MOUSE_SENS;
    this.mouseX = this.mouseY = 0;

    // Gamepad
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = Array.from(pads).find((p): p is Gamepad => !!p && p.connected);
    if (pad) {
      const pressed = pad.buttons.map((b) => b.pressed || b.value > 0.5);
      const lx = dead(pad.axes[0] ?? 0);
      const ly = dead(pad.axes[1] ?? 0);
      const rx = dead(pad.axes[2] ?? 0);
      const ry = dead(pad.axes[3] ?? 0);
      let px = lx;
      let py = -ly;
      if (pressed[12]) py += 1;
      if (pressed[13]) py -= 1;
      if (pressed[14]) px -= 1;
      if (pressed[15]) px += 1;
      const any = px !== 0 || py !== 0 || rx !== 0 || ry !== 0 || pressed.some((b) => b);
      if (any) {
        this.device = 'gamepad';
        f.device = 'gamepad';
        this.onAnyInput?.();
      }
      f.moveX += px;
      f.moveY += py;
      f.lookX += Math.sign(rx) * rx * rx * PAD_LOOK * dt;
      f.lookY += Math.sign(ry) * ry * ry * PAD_LOOK * 0.7 * dt;
      if (PAD_RUN.some((i) => pressed[i]) || PAD_TRIGGERS.some((i) => (pad.buttons[i]?.value ?? 0) > 0.5)) f.run = true;
      for (const [i, a] of PAD_ACTIONS) if (pressed[i] && !this.padPrev[i]) this.edges.add(a);
      this.padPrev = pressed;
    }

    // Touch
    if (this.touchActive) {
      f.moveX += this.stick.x;
      f.moveY += -this.stick.y;
      f.lookX += this.touchLookX * TOUCH_SENS;
      f.lookY += this.touchLookY * TOUCH_SENS;
      if (this.touchRun) f.run = true;
    }
    this.touchLookX = this.touchLookY = 0;

    const l = Math.hypot(f.moveX, f.moveY);
    if (l > 1) {
      f.moveX /= l;
      f.moveY /= l;
    }
    for (const a of this.edges) f[a] = true;
    this.edges.clear();
    return f;
  }
}
