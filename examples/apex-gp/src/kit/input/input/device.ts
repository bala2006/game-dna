// Browser device adapter for the input module. Reads the DOM for touch layout measurement and
// attaches keyboard, mouse, gamepad and touch listeners. The pure binding and resolution logic is in
// implementation.ts; this file is the only part that needs a browser.
import { type Bindings, type Device, type RawState, type TouchLayout, type Input, type Rect, BINDINGS, TOUCH_LAYOUTS, radialDeadzone, resolveFrame, resolveLook, createRawState, placement, touchLayoutRects, KEY_NAMES, PAD_NAMES, STICK_NAMES, keyLabel, promptLabel } from './implementation.js';

/** Measures the live touch buttons and the visible `.hud` elements, for `auditTouchLayout`. */
export function measureTouchLayout(hudSelector = '.hud'): { controls: Rect[]; avoid: Rect[]; viewport: { w: number; h: number } } {
  const rect = (el: Element, id: string): Rect => { const b = el.getBoundingClientRect(); return { id, x: b.x, y: b.y, w: b.width, h: b.height }; };
  return {
    controls: [...document.querySelectorAll<HTMLElement>('.gdi-btn')].map((el) => rect(el, el.dataset.id ?? '?')),
    avoid: [...document.querySelectorAll<HTMLElement>(hudSelector)]
      .filter((el) => getComputedStyle(el).display !== 'none' && (el.textContent ?? '').trim() !== '')
      .map((el) => rect(el, `#${el.id}`)),
    viewport: { w: innerWidth, h: innerHeight },
  };
}

const TOUCH_CSS = `
.gdi-root{position:fixed;inset:0;z-index:20;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;display:none}
.gdi-root.on{display:block}
.gdi-btn{position:absolute;display:flex;align-items:center;justify-content:center;border-radius:50%;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.45);color:#fff;font:700 14px system-ui,sans-serif;letter-spacing:.06em;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);box-sizing:border-box;transition:transform .06s,background .06s}
.gdi-btn.pedal{border-radius:18px}
.gdi-btn.down{background:rgba(255,255,255,.4);transform:scale(.94)}
.gdi-base{position:absolute;width:128px;height:128px;margin:-64px 0 0 -64px;border-radius:50%;border:2px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);display:none;pointer-events:none}
.gdi-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:rgba(255,255,255,.45)}`;

type Pointer = { kind: 'button'; el: HTMLElement } | { kind: 'stick'; x0: number; y0: number } | { kind: 'look'; x: number; y: number };

function createTouchUI(raw: RawState, layout: TouchLayout, onTouch: () => void) {
  const style = document.createElement('style');
  style.textContent = TOUCH_CSS;
  document.head.append(style);
  const root = document.createElement('div');
  root.className = 'gdi-root';
  const base = document.createElement('div'), knob = document.createElement('div');
  base.className = 'gdi-base';
  knob.className = 'gdi-knob';
  base.append(knob);
  root.append(base);
  const safe = (side: string) => `env(safe-area-inset-${side}, 0px)`;
  for (const b of layout.buttons ?? []) {
    const el = document.createElement('div');
    el.className = `gdi-btn${b.shape === 'pedal' ? ' pedal' : ''}`;
    el.dataset.id = b.id;
    el.textContent = b.label;
    const { w, h, x, y } = placement(b);
    Object.assign(el.style, { width: `${w}px`, height: `${h}px` });
    el.style[x.from] = `calc(${x.px}px + ${safe(x.from)})`;
    el.style[y.from] = `calc(${y.px}px + ${safe(y.from)})`;
    root.append(el);
  }
  document.body.append(root);

  const R = layout.stickRadius ?? 56, pointers = new Map<number, Pointer>();
  root.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    e.preventDefault();
    onTouch();
    root.setPointerCapture(e.pointerId);
    const btn = (e.target as Element | null)?.closest?.<HTMLElement>('.gdi-btn');
    if (btn) {
      const id = btn.dataset.id ?? '';
      raw.touch.held.add(id);
      raw.touch.taps.add(id);
      btn.classList.add('down');
      navigator.vibrate?.(8);
      pointers.set(e.pointerId, { kind: 'button', el: btn });
    } else if (layout.stick && e.clientX < innerWidth * 0.45 && ![...pointers.values()].some((p) => p.kind === 'stick')) {
      pointers.set(e.pointerId, { kind: 'stick', x0: e.clientX, y0: e.clientY });
      Object.assign(base.style, { display: 'block', left: `${e.clientX}px`, top: `${e.clientY}px` });
      knob.style.transform = 'translate(0px,0px)';
    } else if (layout.look) {
      pointers.set(e.pointerId, { kind: 'look', x: e.clientX, y: e.clientY });
    }
  });
  root.addEventListener('pointermove', (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    if (p.kind === 'stick') {
      let dx = e.clientX - p.x0, dy = e.clientY - p.y0;
      const m = Math.hypot(dx, dy);
      if (m > R) { dx *= R / m; dy *= R / m; }
      const [sx, sy] = radialDeadzone(dx / R, dy / R, 0.12);
      raw.touch.stick.x = sx;
      raw.touch.stick.y = layout.stick === 'x' ? 0 : -sy;
      knob.style.transform = `translate(${dx}px,${layout.stick === 'x' ? 0 : dy}px)`;
    } else if (p.kind === 'look') {
      raw.touch.look.x += e.clientX - p.x;
      raw.touch.look.y += e.clientY - p.y;
      p.x = e.clientX;
      p.y = e.clientY;
    }
  });
  const end = (pointerId: number) => {
    const p = pointers.get(pointerId);
    if (!p) return;
    pointers.delete(pointerId);
    if (p.kind === 'button') {
      const stillHeld = [...pointers.values()].some((q) => q.kind === 'button' && q.el === p.el);
      if (!stillHeld) { raw.touch.held.delete(p.el.dataset.id ?? ''); p.el.classList.remove('down'); }
    } else if (p.kind === 'stick') {
      raw.touch.stick.x = raw.touch.stick.y = 0;
      base.style.display = 'none';
    }
  };
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) root.addEventListener(t, (e) => end(e.pointerId));
  root.addEventListener('contextmenu', (e) => e.preventDefault());
  return {
    show(on: boolean) { root.classList.toggle('on', on); },
    release() { for (const id of [...pointers.keys()]) end(id); },
    remove() { root.remove(); style.remove(); },
  };
}

/**
 * Binds keyboard, mouse, gamepad and touch to the actions in `bindings`. The last device used
 * sets `device`, the prompt labels and whether the touch overlay shows.
 */
export function createInput({ element = document.body, bindings, touchLayout = null, mouseLook = 'lock', onDevice = null }: {
  element?: HTMLElement;
  bindings: Bindings;
  touchLayout?: TouchLayout | null;
  /** `lock` uses pointer lock (action games); `drag` looks while a button is held (menus, strategy). */
  mouseLook?: 'lock' | 'drag';
  onDevice?: ((device: Device) => void) | null;
}): Input {
  const raw = createRawState();
  let device: Device = touchLayout && matchMedia('(pointer: coarse)').matches ? 'touch' : 'keyboard';
  let prevHeld = new Set<string>(), lastTouch = -1e9;
  const gameCodes = new Set<string>();
  for (const b of Object.values(bindings.axes ?? {})) for (const c of b.keys?.flat() ?? []) gameCodes.add(c);
  for (const b of Object.values(bindings.buttons ?? {})) for (const c of b.keys ?? []) gameCodes.add(c);
  const touchLabels = Object.fromEntries((touchLayout?.buttons ?? []).map((b) => [b.id, b.label]));
  const setDevice = (d: Device) => {
    if (d === device) return;
    device = d;
    touchUI?.show(d === 'touch');
    onDevice?.(d);
  };
  const touchUI = touchLayout ? createTouchUI(raw, touchLayout, () => { lastTouch = performance.now(); setDevice('touch'); }) : null;
  touchUI?.show(device === 'touch');

  const onKey = (down: boolean) => (e: KeyboardEvent) => {
    if (!gameCodes.has(e.code)) return;
    e.preventDefault();
    if (e.repeat) return;
    if (down) { raw.keys.add(e.code); raw.taps.add(e.code); } else raw.keys.delete(e.code);
    setDevice('keyboard');
  };
  const releaseAll = () => {
    raw.keys.clear();
    raw.mouse.clear();
    raw.touch.held.clear();
    raw.touch.stick.x = raw.touch.stick.y = 0;
    touchUI?.release();
  };
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || performance.now() - lastTouch < 800) return;
    raw.mouse.add(e.button);
    raw.mouseTaps.add(e.button);
    setDevice('keyboard');
    if (mouseLook === 'lock' && bindings.look?.mouse && document.pointerLockElement !== element) void element.requestPointerLock?.();
  };
  const onPointerUp = (e: PointerEvent) => { if (e.pointerType === 'mouse') raw.mouse.delete(e.button); };
  const onMouseMove = (e: MouseEvent) => {
    const locked = document.pointerLockElement === element;
    if ((mouseLook === 'lock' && locked) || (mouseLook === 'drag' && raw.mouse.size > 0)) {
      raw.look.x += e.movementX;
      raw.look.y += e.movementY;
    }
  };
  const onWheel = (e: WheelEvent) => { raw.wheel += Math.sign(e.deltaY); e.preventDefault(); };
  const onVisibility = () => { if (document.hidden) releaseAll(); };
  const noMenu = (e: Event) => e.preventDefault();
  const keyDown = onKey(true), keyUp = onKey(false);
  addEventListener('keydown', keyDown);
  addEventListener('keyup', keyUp);
  addEventListener('blur', releaseAll);
  document.addEventListener('visibilitychange', onVisibility);
  element.addEventListener('pointerdown', onPointerDown);
  addEventListener('pointerup', onPointerUp);
  document.addEventListener('mousemove', onMouseMove);
  element.addEventListener('wheel', onWheel, { passive: false });
  element.addEventListener('contextmenu', noMenu);

  const pollPad = () => {
    const pad = [...(navigator.getGamepads?.() ?? [])].find((p): p is Gamepad => !!p);
    if (!pad) { raw.pad = null; return; }
    const [lx, ly] = radialDeadzone(pad.axes[0] ?? 0, pad.axes[1] ?? 0);
    const [rx, ry] = radialDeadzone(pad.axes[2] ?? 0, pad.axes[3] ?? 0);
    raw.pad = { axes: [lx, ly, rx, ry], buttons: pad.buttons.map((b) => b.value) };
    if (Math.hypot(lx, ly) + Math.hypot(rx, ry) > 0.3 || raw.pad.buttons.some((v) => v > 0.5)) setDevice('gamepad');
  };

  return {
    get device() { return device; },
    raw,
    sample() {
      pollPad();
      const { axes, held } = resolveFrame(bindings, raw);
      const pressed = new Set([...held].filter((a) => !prevHeld.has(a)));
      const released = new Set([...prevHeld].filter((a) => !held.has(a)));
      prevHeld = held;
      raw.taps.clear();
      raw.mouseTaps.clear();
      raw.touch.taps.clear();
      return { axes, held, pressed, released, device };
    },
    takeLook(dt) {
      const look = resolveLook(bindings, raw, dt);
      raw.look.x = raw.look.y = raw.touch.look.x = raw.touch.look.y = 0;
      raw.wheel = 0;
      return look;
    },
    prompt: (action) => promptLabel(bindings, action, device, touchLabels),
    dispose() {
      removeEventListener('keydown', keyDown);
      removeEventListener('keyup', keyUp);
      removeEventListener('blur', releaseAll);
      document.removeEventListener('visibilitychange', onVisibility);
      element.removeEventListener('pointerdown', onPointerDown);
      removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mousemove', onMouseMove);
      element.removeEventListener('wheel', onWheel);
      element.removeEventListener('contextmenu', noMenu);
      touchUI?.remove();
    },
  };
}
