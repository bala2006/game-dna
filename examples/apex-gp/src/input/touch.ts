/**
 * Touch overlay for the racer: steer pads, pedals, camera and pause buttons as a DOM layer inside the
 * game root. The layer itself ignores pointers; only the buttons take them, so menus under it stay
 * clickable. Each finger is tracked by pointerId, so steering and a pedal work together, and a held
 * finger can slide between the steer pads or between the pedals.
 */
import type { RawState, TouchLayout } from '../kit/input/input/implementation';
import { placement } from '../kit/input/input/implementation';
import { SLIDE_BUTTONS, touchLayoutFor } from './core';

const CSS = `
.apex-touch{position:absolute;inset:0;z-index:30;pointer-events:none;display:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.apex-touch.on{display:block}
.apex-touch .apex-btn{position:absolute;pointer-events:auto;touch-action:none;display:flex;align-items:center;justify-content:center;box-sizing:border-box;border-radius:50%;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.45);color:#fff;font:700 14px system-ui,sans-serif;letter-spacing:.06em;transition:transform .05s,background .05s}
.apex-touch .apex-btn.pedal{border-radius:16px;font-size:16px}
.apex-touch .apex-btn.down{background:rgba(255,255,255,.42);transform:scale(.95)}`;

export interface TouchOverlay {
  readonly element: HTMLElement;
  show(on: boolean): void;
  /** Re-places the buttons for the current viewport. */
  relayout(): void;
  /** True when the event target is one of the overlay's buttons. */
  owns(target: EventTarget | null): boolean;
  release(): void;
  remove(): void;
}

export function createTouchOverlay(root: HTMLElement, raw: RawState): TouchOverlay {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.append(style);
  const layer = document.createElement('div');
  layer.className = 'apex-touch';
  root.append(layer);

  const buttons = new Map<string, HTMLElement>();
  const fingers = new Map<number, string>(); // pointerId -> button id
  const safe = (side: string) => `env(safe-area-inset-${side}, 0px)`;

  const place = (layout: TouchLayout) => {
    for (const b of layout.buttons ?? []) {
      let el = buttons.get(b.id);
      if (!el) {
        el = document.createElement('div');
        el.dataset.id = b.id;
        el.textContent = b.label;
        el.className = `apex-btn${b.shape === 'pedal' ? ' pedal' : ''}`;
        bind(el, b.id);
        buttons.set(b.id, el);
        layer.append(el);
      }
      const { w, h, x, y } = placement(b);
      el.style.cssText = '';
      Object.assign(el.style, { width: `${w}px`, height: `${h}px` });
      el.style[x.from] = `calc(${x.px}px + ${safe(x.from)})`;
      el.style[y.from] = `calc(${y.px}px + ${safe(y.from)})`;
    }
  };

  const refresh = (id: string) => {
    const on = [...fingers.values()].includes(id);
    if (on) raw.touch.held.add(id); else raw.touch.held.delete(id);
    buttons.get(id)?.classList.toggle('down', on);
  };
  const press = (pointerId: number, id: string) => {
    fingers.set(pointerId, id);
    raw.touch.taps.add(id);
    refresh(id);
  };
  const end = (pointerId: number) => {
    const id = fingers.get(pointerId);
    if (id === undefined) return;
    fingers.delete(pointerId);
    refresh(id);
  };

  function bind(el: HTMLElement, id: string) {
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      el.setPointerCapture?.(e.pointerId);
      press(e.pointerId, id);
      navigator.vibrate?.(6);
    });
    el.addEventListener('pointermove', (e) => {
      const from = fingers.get(e.pointerId);
      if (from === undefined || !SLIDE_BUTTONS.has(from)) return;
      const under = document.elementFromPoint(e.clientX, e.clientY)?.closest?.<HTMLElement>('.apex-btn');
      const to = under?.dataset.id;
      // Slide only within a group: steer pad to steer pad, pedal to pedal.
      const group = (b: string) => (b.startsWith('steer') ? 'steer' : 'pedal');
      if (to && to !== from && SLIDE_BUTTONS.has(to) && group(to) === group(from)) {
        fingers.delete(e.pointerId);
        refresh(from);
        press(e.pointerId, to);
      }
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) el.addEventListener(type, (e) => end(e.pointerId));
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  const relayout = () => place(touchLayoutFor({ w: innerWidth, h: innerHeight }));
  relayout();
  addEventListener('resize', relayout);

  const release = () => { for (const p of [...fingers.keys()]) end(p); };

  return {
    element: layer,
    show(on) {
      layer.classList.toggle('on', on);
      if (!on) release();
    },
    relayout,
    owns: (target) => target instanceof Node && layer.contains(target) && target !== layer,
    release,
    remove() {
      removeEventListener('resize', relayout);
      layer.remove();
      style.remove();
    },
  };
}
