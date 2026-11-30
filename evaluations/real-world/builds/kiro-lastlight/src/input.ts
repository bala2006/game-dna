// Unified input: keyboard + mouse (desktop), gamepad, and on-screen touch
// controls (phones). Everything is folded into a single per-frame snapshot
// the main loop feeds to the game simulation.

export interface FrameInput {
  forward: number;
  right: number;
  yawDelta: number;
  pitchDelta: number;
  jump: boolean;
  use: boolean;
  restart: boolean;
}

function isTouchDevice(): boolean {
  return (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    window.matchMedia('(pointer: coarse)').matches
  );
}

export class Input {
  readonly isTouch: boolean;
  private keys = new Set<string>();
  private mouseDX = 0;
  private mouseDY = 0;
  private pointerLocked = false;
  private jumpEdge = false;
  private useEdge = false;
  private restartEdge = false;
  private prevPad: boolean[] = [];
  private readonly lookSens = 0.0024;
  private audioHooked = false;

  // Touch state.
  private moveVec = { x: 0, y: 0 };
  private touchLookDX = 0;
  private touchLookDY = 0;
  private moveId: number | null = null;
  private lookId: number | null = null;
  private moveBase = { x: 0, y: 0 };

  private readonly onResumeAudio: () => void;
  private readonly canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement, onResumeAudio: () => void) {
    this.canvas = canvas;
    this.onResumeAudio = onResumeAudio;
    this.isTouch = isTouchDevice();

    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);

    if (!this.isTouch) {
      canvas.addEventListener('click', this.requestLock);
      document.addEventListener('pointerlockchange', this.onLockChange);
      window.addEventListener('mousemove', this.onMouseMove);
    } else {
      this.buildTouchUI();
    }
  }

  private resumeAudioOnce(): void {
    if (!this.audioHooked) {
      this.audioHooked = true;
      this.onResumeAudio();
    }
  }

  // ---- keyboard / mouse -------------------------------------------------

  private onKeyDown = (e: KeyboardEvent): void => {
    this.resumeAudioOnce();
    const k = e.key.toLowerCase();
    this.keys.add(k);
    if (k === ' ') {
      e.preventDefault();
      this.jumpEdge = true;
    }
    if (k === 'e') this.useEdge = true;
    if (k === 'r') this.restartEdge = true;
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.key.toLowerCase());
  };

  private requestLock = (): void => {
    this.resumeAudioOnce();
    if (!this.pointerLocked) this.canvas.requestPointerLock();
  };

  private onLockChange = (): void => {
    this.pointerLocked = document.pointerLockElement === this.canvas;
  };

  private onMouseMove = (e: MouseEvent): void => {
    if (!this.pointerLocked) return;
    this.mouseDX += e.movementX;
    this.mouseDY += e.movementY;
  };

  // ---- gamepad ----------------------------------------------------------

  private pollGamepad(out: FrameInput): void {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && (pads[0] || pads[1] || pads[2] || pads[3]);
    if (!pad) return;
    const dz = (v: number) => (Math.abs(v) < 0.18 ? 0 : v);
    const ax = pad.axes;
    out.right += dz(ax[0] ?? 0);
    out.forward += -dz(ax[1] ?? 0);
    out.yawDelta += dz(ax[2] ?? 0) * 0.05;
    out.pitchDelta += dz(ax[3] ?? 0) * 0.04;

    const btn = (i: number) => !!pad.buttons[i]?.pressed;
    const now = [btn(0), btn(2), btn(9), btn(8), btn(3)];
    if (now[0] && !this.prevPad[0]) out.jump = true;
    if (now[1] && !this.prevPad[1]) out.use = true;
    if ((now[2] && !this.prevPad[2]) || (now[3] && !this.prevPad[3]) || (now[4] && !this.prevPad[4]))
      out.restart = true;
    this.prevPad = now;
  }

  // ---- touch UI ---------------------------------------------------------

  private buildTouchUI(): void {
    const style = document.createElement('style');
    style.textContent = TOUCH_CSS;
    document.head.appendChild(style);

    const layer = document.createElement('div');
    layer.id = 'touch-layer';

    const moveZone = document.createElement('div');
    moveZone.id = 'move-zone';
    const stick = document.createElement('div');
    stick.id = 'move-stick';
    const nub = document.createElement('div');
    nub.id = 'move-nub';
    stick.appendChild(nub);
    moveZone.appendChild(stick);

    const lookZone = document.createElement('div');
    lookZone.id = 'look-zone';

    const btns = document.createElement('div');
    btns.id = 'touch-buttons';
    const jumpBtn = document.createElement('button');
    jumpBtn.className = 'touch-btn';
    jumpBtn.textContent = 'JUMP';
    const useBtn = document.createElement('button');
    useBtn.className = 'touch-btn';
    useBtn.textContent = 'USE';
    btns.appendChild(useBtn);
    btns.appendChild(jumpBtn);

    layer.appendChild(moveZone);
    layer.appendChild(lookZone);
    layer.appendChild(btns);
    document.body.appendChild(layer);

    const press = (el: HTMLElement, set: () => void) => {
      el.addEventListener(
        'pointerdown',
        (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.resumeAudioOnce();
          set();
        },
        { passive: false },
      );
    };
    press(jumpBtn, () => (this.jumpEdge = true));
    press(useBtn, () => (this.useEdge = true));

    moveZone.addEventListener('pointerdown', (e) => this.onMoveStart(e, stick, nub), { passive: false });
    moveZone.addEventListener('pointermove', (e) => this.onMoveMove(e, nub), { passive: false });
    const endMove = (e: PointerEvent) => this.onMoveEnd(e, stick);
    moveZone.addEventListener('pointerup', endMove);
    moveZone.addEventListener('pointercancel', endMove);

    lookZone.addEventListener('pointerdown', (e) => this.onLookStart(e), { passive: false });
    lookZone.addEventListener('pointermove', (e) => this.onLookMove(e), { passive: false });
    const endLook = (e: PointerEvent) => this.onLookEnd(e);
    lookZone.addEventListener('pointerup', endLook);
    lookZone.addEventListener('pointercancel', endLook);
  }

  private onMoveStart(e: PointerEvent, stick: HTMLElement, nub: HTMLElement): void {
    e.preventDefault();
    this.resumeAudioOnce();
    this.moveId = e.pointerId;
    this.moveBase = { x: e.clientX, y: e.clientY };
    stick.style.left = `${e.clientX - 60}px`;
    stick.style.top = `${e.clientY - 60}px`;
    stick.style.opacity = '1';
    nub.style.transform = 'translate(0px, 0px)';
  }

  private onMoveMove(e: PointerEvent, nub: HTMLElement): void {
    if (e.pointerId !== this.moveId) return;
    e.preventDefault();
    const dx = e.clientX - this.moveBase.x;
    const dy = e.clientY - this.moveBase.y;
    const r = 60;
    const len = Math.hypot(dx, dy) || 1;
    const cl = Math.min(len, r);
    const nx = (dx / len) * cl;
    const ny = (dy / len) * cl;
    nub.style.transform = `translate(${nx}px, ${ny}px)`;
    this.moveVec = { x: nx / r, y: ny / r };
  }

  private onMoveEnd(e: PointerEvent, stick: HTMLElement): void {
    if (e.pointerId !== this.moveId) return;
    this.moveId = null;
    this.moveVec = { x: 0, y: 0 };
    stick.style.opacity = '0';
  }

  private onLookStart(e: PointerEvent): void {
    e.preventDefault();
    this.resumeAudioOnce();
    if (this.lookId === null) {
      this.lookId = e.pointerId;
      this.lastLook = { x: e.clientX, y: e.clientY };
    }
  }

  private lastLook = { x: 0, y: 0 };

  private onLookMove(e: PointerEvent): void {
    if (e.pointerId !== this.lookId) return;
    e.preventDefault();
    this.touchLookDX += e.clientX - this.lastLook.x;
    this.touchLookDY += e.clientY - this.lastLook.y;
    this.lastLook = { x: e.clientX, y: e.clientY };
  }

  private onLookEnd(e: PointerEvent): void {
    if (e.pointerId !== this.lookId) return;
    this.lookId = null;
  }

  // ---- per-frame snapshot ----------------------------------------------

  sample(): FrameInput {
    const out: FrameInput = {
      forward: 0,
      right: 0,
      yawDelta: 0,
      pitchDelta: 0,
      jump: false,
      use: false,
      restart: false,
    };

    // Keyboard movement.
    if (this.keys.has('w') || this.keys.has('arrowup')) out.forward += 1;
    if (this.keys.has('s') || this.keys.has('arrowdown')) out.forward -= 1;
    if (this.keys.has('d') || this.keys.has('arrowright')) out.right += 1;
    if (this.keys.has('a') || this.keys.has('arrowleft')) out.right -= 1;

    // Mouse look (desktop, pointer-locked).
    out.yawDelta += this.mouseDX * this.lookSens;
    out.pitchDelta += this.mouseDY * this.lookSens;
    this.mouseDX = 0;
    this.mouseDY = 0;

    // Touch move + look.
    out.forward += -this.moveVec.y;
    out.right += this.moveVec.x;
    out.yawDelta += this.touchLookDX * this.lookSens;
    out.pitchDelta += this.touchLookDY * this.lookSens;
    this.touchLookDX = 0;
    this.touchLookDY = 0;

    // Gamepad adds on top.
    this.pollGamepad(out);

    // Clamp movement magnitude.
    const mag = Math.hypot(out.forward, out.right);
    if (mag > 1) {
      out.forward /= mag;
      out.right /= mag;
    }

    // Consume edge-triggered actions.
    out.jump = this.jumpEdge;
    out.use = this.useEdge;
    out.restart = this.restartEdge;
    this.jumpEdge = false;
    this.useEdge = false;
    this.restartEdge = false;

    return out;
  }
}

const TOUCH_CSS = `
#touch-layer { position: fixed; inset: 0; z-index: 20; touch-action: none; }
#move-zone { position: absolute; left: 0; top: 0; width: 45%; height: 100%; }
#look-zone { position: absolute; right: 0; top: 0; width: 55%; height: 100%; }
#move-stick {
  position: absolute; width: 120px; height: 120px; border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.4); background: rgba(255,255,255,0.08);
  opacity: 0; pointer-events: none; transition: opacity 0.1s;
}
#move-nub {
  position: absolute; left: 35px; top: 35px; width: 50px; height: 50px;
  border-radius: 50%; background: rgba(255,255,255,0.35);
}
#touch-buttons {
  position: absolute; right: 18px; bottom: 28px; display: flex; gap: 14px;
  align-items: flex-end;
}
.touch-btn {
  width: 84px; height: 84px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.5);
  background: rgba(20,24,40,0.55); color: #fff; font: 700 15px system-ui, sans-serif;
  letter-spacing: 1px; pointer-events: auto; -webkit-tap-highlight-color: transparent;
}
.touch-btn:active { background: rgba(255,178,77,0.6); }
`;
