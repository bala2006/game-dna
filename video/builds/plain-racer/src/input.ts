import { clamp } from './core/rng';
import type { DriveInput } from './core/car';
import type { Look } from './render/cameraRig';

export type Action = 'reset' | 'pause' | 'newTrack' | 'camera';

export interface InputFrame {
  drive: DriveInput;
  actions: Action[];
  look: Look;
  /** Which device produced the strongest input this frame (for the HUD hint). */
  source: 'keyboard' | 'mouse' | 'gamepad' | 'touch' | 'none';
}

function capture(el: Element, id: number): void {
  try {
    el.setPointerCapture(id);
  } catch {
    // Synthetic or already-released pointers cannot be captured; the control still works.
  }
}

const KEY_ACTIONS: Record<string, Action> = { KeyR: 'reset', KeyP: 'pause', KeyN: 'newTrack', KeyC: 'camera' };
const GAME_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD']);

/** Keyboard, pointer-lock mouse, gamepad and on-screen touch controls merged into one input. */
export class InputManager {
  private keys = new Set<string>();
  private actions: Action[] = [];
  private mouse = { locked: false, steer: 0, gas: false, brake: false, pitch: 0 };
  private touch = { steer: 0, gas: false, brake: false };
  private padPrev: boolean[] = [];
  private readonly listeners: [EventTarget, string, EventListener][] = [];
  private gestureCallbacks: (() => void)[] = [];

  constructor(private readonly canvas: HTMLCanvasElement, private readonly overlay: HTMLElement, showTouch: boolean) {
    this.on(window, 'keydown', (e) => this.onKey(e as KeyboardEvent, true));
    this.on(window, 'keyup', (e) => this.onKey(e as KeyboardEvent, false));
    this.on(window, 'blur', () => {
      this.keys.clear();
      this.mouse.gas = this.mouse.brake = false;
    });
    this.setupMouse();
    this.setupTouch(showTouch);
  }

  /** Called once on the first user gesture (used to unlock audio). */
  onFirstGesture(cb: () => void): void {
    this.gestureCallbacks.push(cb);
  }

  private gesture(): void {
    const cbs = this.gestureCallbacks;
    this.gestureCallbacks = [];
    cbs.forEach((cb) => cb());
  }

  private on(target: EventTarget, type: string, fn: EventListener, opts?: AddEventListenerOptions): void {
    target.addEventListener(type, fn, opts);
    this.listeners.push([target, type, fn]);
  }

  private onKey(e: KeyboardEvent, down: boolean): void {
    if (GAME_KEYS.has(e.code)) e.preventDefault();
    if (down) {
      this.gesture();
      this.keys.add(e.code);
      const a = KEY_ACTIONS[e.code];
      if (a && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) this.actions.push(a);
    } else {
      this.keys.delete(e.code);
    }
  }

  private setupMouse(): void {
    const c = this.canvas;
    this.on(c, 'contextmenu', (e) => e.preventDefault());
    this.on(c, 'pointerdown', (ev) => {
      const e = ev as PointerEvent;
      this.gesture();
      if (e.pointerType !== 'mouse') return;
      if (!this.mouse.locked) {
        c.requestPointerLock?.();
        return;
      }
      if (e.button === 0) this.mouse.gas = true;
      if (e.button === 2) this.mouse.brake = true;
    });
    this.on(window, 'mouseup', (ev) => {
      const e = ev as MouseEvent;
      if (e.button === 0) this.mouse.gas = false;
      if (e.button === 2) this.mouse.brake = false;
    });
    this.on(document, 'pointerlockchange', () => {
      this.mouse.locked = document.pointerLockElement === c;
      // Start centred whenever pointer lock is gained or lost.
      this.mouse.steer = 0;
      this.mouse.pitch = 0;
      if (!this.mouse.locked) this.mouse.gas = this.mouse.brake = false;
    });
    this.on(document, 'mousemove', (ev) => {
      if (!this.mouse.locked) return;
      const e = ev as MouseEvent;
      // Browsers sometimes report a large jump right after locking; cap per-event motion.
      const mx = clamp(e.movementX, -60, 60);
      const my = clamp(e.movementY, -60, 60);
      this.mouse.steer = clamp(this.mouse.steer + mx * 0.0035, -1, 1);
      this.mouse.pitch = clamp(this.mouse.pitch + my * 0.002, -0.35, 0.5);
    });
  }

  releaseMouse(): void {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  get mouseLocked(): boolean {
    return this.mouse.locked;
  }

  private setupTouch(show: boolean): void {
    const root = document.createElement('div');
    root.className = 'touch' + (show ? ' touch-on' : '');
    root.innerHTML = `
      <div class="stick" data-role="stick"><div class="stick-knob"></div></div>
      <div class="pedals">
        <button class="pedal brake" data-role="brake">BRAKE</button>
        <button class="pedal gas" data-role="gas">GAS</button>
      </div>
      <div class="touch-top">
        <button class="tbtn" data-action="camera">CAM</button>
        <button class="tbtn" data-action="pause">PAUSE</button>
        <button class="tbtn" data-action="reset">RESET</button>
        <button class="tbtn" data-action="newTrack">NEW</button>
      </div>`;
    this.overlay.appendChild(root);
    const stick = root.querySelector('[data-role=stick]') as HTMLElement;
    const knob = root.querySelector('.stick-knob') as HTMLElement;
    let stickPointer = -1;
    const moveStick = (e: PointerEvent) => {
      const r = stick.getBoundingClientRect();
      const dx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
      this.touch.steer = Math.abs(dx) < 0.08 ? 0 : dx;
      knob.style.transform = `translate(${dx * r.width * 0.32}px, 0)`;
    };
    this.on(stick, 'pointerdown', (ev) => {
      const e = ev as PointerEvent;
      e.preventDefault();
      this.gesture();
      stickPointer = e.pointerId;
      capture(stick, e.pointerId);
      moveStick(e);
    });
    this.on(stick, 'pointermove', (ev) => {
      const e = ev as PointerEvent;
      if (e.pointerId === stickPointer) moveStick(e);
    });
    const endStick = (ev: Event) => {
      if ((ev as PointerEvent).pointerId !== stickPointer) return;
      stickPointer = -1;
      this.touch.steer = 0;
      knob.style.transform = '';
    };
    this.on(stick, 'pointerup', endStick);
    this.on(stick, 'pointercancel', endStick);

    for (const role of ['gas', 'brake'] as const) {
      const btn = root.querySelector(`[data-role=${role}]`) as HTMLElement;
      this.on(btn, 'pointerdown', (ev) => {
        const e = ev as PointerEvent;
        e.preventDefault();
        this.gesture();
        capture(btn, e.pointerId);
        this.touch[role] = true;
        btn.classList.add('down');
      });
      const up = () => {
        this.touch[role] = false;
        btn.classList.remove('down');
      };
      this.on(btn, 'pointerup', up);
      this.on(btn, 'pointercancel', up);
      this.on(btn, 'lostpointercapture', up);
    }
    root.querySelectorAll<HTMLElement>('[data-action]').forEach((btn) => {
      this.on(btn, 'pointerdown', (ev) => {
        ev.preventDefault();
        this.gesture();
        this.actions.push(btn.dataset.action as Action);
      });
    });
    // Any touch anywhere reveals the touch controls.
    this.on(window, 'touchstart', () => root.classList.add('touch-on'), { passive: true });
  }

  /** Queue an action from outside (HUD buttons). */
  push(a: Action): void {
    this.actions.push(a);
  }

  poll(dt: number): InputFrame {
    const k = this.keys;
    const kbSteer = (k.has('ArrowRight') || k.has('KeyD') ? 1 : 0) - (k.has('ArrowLeft') || k.has('KeyA') ? 1 : 0);
    const kbGas = k.has('ArrowUp') || k.has('KeyW') ? 1 : 0;
    const kbBrake = k.has('ArrowDown') || k.has('KeyS') || k.has('Space') ? 1 : 0;

    // Mouse steering slowly self-centres.
    if (this.mouse.locked) this.mouse.steer *= Math.exp(-dt * 0.4);
    const ms = this.mouse.locked ? this.mouse.steer : 0;

    let padSteer = 0;
    let padGas = 0;
    let padBrake = 0;
    const pads = typeof navigator !== 'undefined' && navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = Array.from(pads).find((p) => p && p.connected) ?? null;
    if (pad) {
      const ax = pad.axes[0] ?? 0;
      padSteer = Math.abs(ax) > 0.12 ? Math.sign(ax) * ((Math.abs(ax) - 0.12) / 0.88) : 0;
      const btn = (i: number) => pad.buttons[i];
      const val = (i: number) => (btn(i) ? btn(i).value || (btn(i).pressed ? 1 : 0) : 0);
      if (btn(14)?.pressed) padSteer = -1;
      if (btn(15)?.pressed) padSteer = 1;
      padGas = Math.max(val(7), val(0));
      padBrake = Math.max(val(6), val(2));
      const edges: [number, Action][] = [
        [3, 'camera'],
        [9, 'pause'],
        [8, 'reset'],
      ];
      for (const [i, action] of edges) {
        const pressed = !!btn(i)?.pressed;
        if (pressed && !this.padPrev[i]) {
          this.actions.push(action);
          this.gesture();
        }
        this.padPrev[i] = pressed;
      }
      if (padGas > 0.05 || padBrake > 0.05 || padSteer !== 0) this.gesture();
    }

    const steerSources: [number, InputFrame['source']][] = [
      [kbSteer, 'keyboard'],
      [ms, 'mouse'],
      [padSteer, 'gamepad'],
      [this.touch.steer, 'touch'],
    ];
    let steer = 0;
    let source: InputFrame['source'] = 'none';
    for (const [v, s] of steerSources) {
      if (Math.abs(v) > Math.abs(steer)) {
        steer = v;
        source = s;
      }
    }
    const throttle = Math.max(kbGas, this.mouse.gas ? 1 : 0, padGas, this.touch.gas ? 1 : 0);
    const brake = Math.max(kbBrake, this.mouse.brake ? 1 : 0, padBrake, this.touch.brake ? 1 : 0);
    if (source === 'none') {
      if (kbGas || kbBrake) source = 'keyboard';
      else if (this.mouse.gas || this.mouse.brake) source = 'mouse';
      else if (padGas || padBrake) source = 'gamepad';
      else if (this.touch.gas || this.touch.brake) source = 'touch';
    }

    const lookYaw = this.mouse.locked ? this.mouse.steer * 0.25 : 0;
    const actions = this.actions;
    this.actions = [];
    return {
      drive: { steer: clamp(steer, -1, 1), throttle, brake },
      actions,
      look: { yaw: lookYaw, pitch: this.mouse.locked ? this.mouse.pitch : 0 },
      source,
    };
  }

  dispose(): void {
    for (const [t, type, fn] of this.listeners) t.removeEventListener(type, fn);
  }
}
