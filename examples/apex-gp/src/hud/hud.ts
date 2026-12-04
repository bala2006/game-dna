/**
 * Broadcast-style race HUD and menus as a DOM overlay over the canvas.
 *
 * Per frame `update` writes text and transforms only when the shown value changes, never reads
 * layout, and redraws only the minimap car layer. Notices are driven by an internal clock that
 * advances in `update` and stops while the pause overlay is up, so nothing expires during pause.
 *
 * Event listeners (from race.events, each event handled once even if update runs twice per step):
 *  go          -> "LIGHTS OUT / GO!" banner, gantry hides 1 s later
 *  checkpoint  -> player delta vs personal-best splits (green faster, red slower)
 *  lap         -> player: lap-time banner (PERSONAL BEST green, FASTEST LAP purple), "FINAL LAP" banner;
 *                 other car with best=true: purple "FASTEST LAP" toast
 *  finish      -> player: "CHEQUERED FLAG / Pn" banner
 * State read every frame: race.lights (gantry), race.playerWrongWay (WRONG WAY), player.surface === 'grass'
 * (OFF TRACK), player.position (gained/lost toast after 0.35 s settle), cameraMode (label on change).
 */
import { TOTAL_LAPS, type CameraMode, type CarState, type RaceEvent, type RaceState } from '../contracts';
import type { Track } from '../track/track';
import {
  CAMERA_LABELS, cssColor, formatClassification, formatDelta, formatGap, formatGear, formatLapCounter,
  formatLapTime, formatSpeed, lapsDown, ledColor, shiftLights, SHIFT_LED_COUNT,
} from './format';
import { createMinimap } from './minimap';
import { HUD_CSS } from './styles';

export interface Hud {
  /** Call every frame. Processes race.events for notifications. */
  update(race: RaceState, player: CarState, cameraMode: CameraMode, fps: number): void;
  showMenu(onStart: () => void): void;
  hideMenu(): void;
  showPause(on: boolean, onResume: () => void, onRestart: () => void): void;
  showResults(race: RaceState, onRestart: () => void): void;
  hideResults(): void;
  flash(text: string, color?: string, ms?: number): void;
  setMuted(m: boolean): void;
  dispose(): void;
}

/** Control list shown on the start menu. Matches src/input/core.ts DRIVE_BINDINGS and touchLayoutFor. */
export const CONTROLS: ReadonlyArray<{ device: string; rows: ReadonlyArray<readonly [string, string]> }> = [
  { device: 'Keyboard', rows: [['Steer', 'A / D  or  \u2190 / \u2192'], ['Throttle', 'W  or  \u2191'], ['Brake', 'S  or  \u2193'], ['Camera', 'C'], ['Look back', 'Hold Q'], ['Reset car', 'R'], ['Pause', 'P / Esc'], ['Mute', 'M']] },
  { device: 'Gamepad', rows: [['Steer', 'Left stick'], ['Throttle', 'RT'], ['Brake', 'LT'], ['Camera', 'Y'], ['Look back', 'Hold X'], ['Reset car', 'B'], ['Pause', 'Menu'], ['Start', 'A']] },
  { device: 'Touch', rows: [['Steer', '\u25C0 \u25B6 pads'], ['Throttle', 'GAS'], ['Brake', 'BRAKE'], ['Camera', 'CAM'], ['Pause', 'II'], ['Start', 'Tap START']] },
];

const STYLE_ID = 'apex-hud-style';
const PURPLE = '#b445ff';
const GREEN = '#1fd26e';
const RED = '#ff2b2b';

function h<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** Text node writer that skips unchanged values. */
interface Slot { el: HTMLElement; v: string }
const slot = (el: HTMLElement): Slot => ({ el, v: '\u0000' });
function put(s: Slot, v: string): void {
  if (s.v !== v) { s.v = v; s.el.textContent = v; }
}
/** Inline style writer that skips unchanged values. */
interface StyleSlot { el: HTMLElement; v: string }
function putTransform(s: StyleSlot, v: string): void {
  if (s.v !== v) { s.v = v; s.el.style.transform = v; }
}
const show = (e: HTMLElement, on: boolean) => e.classList.toggle('ah-off', !on);

interface Row { el: HTMLElement; fl: HTMLElement; gap: Slot; tf: StyleSlot; car: CarState }
interface Banner { k: string; m: string; c: string; ms: number; purple?: boolean }
interface Toast { key: string; el: HTMLElement; until: number }

export function createHud(root: HTMLElement, track: Track): Hud {
  let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  const ownStyle = !style;
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = HUD_CSS;
    document.head.append(style);
  }
  const reducedMq = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  const reduced = () => reducedMq?.matches ?? false;
  const pop = (e: HTMLElement, frames: Keyframe[], ms: number) => {
    if (!reduced() && typeof e.animate === 'function') e.animate(frames, { duration: ms, easing: 'cubic-bezier(.2,.8,.2,1)' });
  };

  const ui = h('div', 'ah ah-inmenu');
  const race$ = h('div', 'ah-race');
  ui.append(race$);
  root.append(ui);

  // ---- standings board
  const tower = h('div', 'ah-tower hud');
  tower.id = 'ah-tower';
  const twHead = h('div', 'ah-tw-h');
  twHead.append(h('span', '', 'APEX GP'));
  const twLap = slot(h('span', 'ah-lbl', 'GRID'));
  twHead.append(twLap.el);
  const twBody = h('div', 'ah-tw-b');
  tower.append(twHead, twBody);
  let rows = new Map<number, Row>();
  let rowCars: CarState[] | null = null;
  let rowCount = -1;
  let fastestId = -2;

  function buildRows(cars: CarState[]): void {
    twBody.textContent = '';
    rows = new Map();
    twBody.style.setProperty('--n', String(cars.length));
    for (let i = 0; i < cars.length; i++) {
      const p = h('div', 'ah-tw-p', String(i + 1));
      p.style.transform = `translateY(${i * 100}%)`;
      twBody.append(p);
    }
    for (const car of cars) {
      const el = h('div', 'ah-row');
      el.style.setProperty('--tc', cssColor(car.livery.primary));
      el.classList.toggle('me', car.isPlayer);
      const fl = h('i', 'fl ah-off');
      const gap = h('span', 'gp');
      el.append(h('i', 'st'), h('span', 'cd', car.livery.name), fl, gap);
      twBody.append(el);
      rows.set(car.id, { el, fl, gap: slot(gap), tf: { el, v: '' }, car });
    }
    rowCars = cars;
    rowCount = cars.length;
    fastestId = -2;
  }

  // ---- top-right timing
  const tr = h('div', 'ah-tr');
  const tp = h('div', 'ah-tp hud');
  tp.id = 'ah-timing';
  const tpMain = h('div', 'ah-tp-main');
  const lapWrap = h('span');
  const lapV = slot(h('span', 'lv', '1/3'));
  lapWrap.append(h('span', 'ah-lbl', 'LAP '), lapV.el);
  const cur = slot(h('span', 'cur', '0:00.000'));
  tpMain.append(lapWrap, cur.el);
  const tpSub = h('div', 'ah-tp-sub');
  const lastWrap = h('span', 'ah-lbl', 'LAST');
  const lastV = slot(h('b'));
  lastWrap.append(lastV.el);
  const bestWrap = h('span', 'ah-lbl', 'BEST');
  const bestV = slot(h('b'));
  bestWrap.append(bestV.el);
  tpSub.append(lastWrap, bestWrap);
  tp.append(tpMain, tpSub);
  const below = h('div', 'ah-tr-below');
  const delta = h('div', 'ah-delta hud ah-off');
  delta.id = 'ah-delta';
  const toastsEl = h('div', 'ah-toasts');
  toastsEl.setAttribute('aria-live', 'polite');
  below.append(delta, toastsEl);
  tr.append(tp, below);

  // ---- top center
  const tc = h('div', 'ah-tc');
  const posEl = h('div', 'ah-pos hud');
  posEl.id = 'ah-position';
  const posV = slot(h('span', 'pv', 'P1'));
  const posT = slot(h('span', 'pt', '/8'));
  posEl.append(posV.el, posT.el);
  const camEl = h('div', 'ah-cam hud ah-off');
  camEl.id = 'ah-camera';
  tc.append(posEl, camEl);

  // ---- start lights
  const lightsEl = h('div', 'ah-lights hud ah-off');
  lightsEl.id = 'ah-lights';
  lightsEl.setAttribute('aria-hidden', 'true');
  const lightUnits: HTMLElement[] = [];
  for (let i = 0; i < 5; i++) {
    const u = h('div', 'ah-lu');
    u.append(h('i', 'ah-bulb'), h('i', 'ah-bulb'));
    lightUnits.push(u);
    lightsEl.append(u);
  }

  // ---- banner and warnings
  const bn = h('div', 'ah-bn hud ah-off');
  bn.id = 'ah-banner';
  bn.setAttribute('aria-live', 'polite');
  const bnK = h('div', 'k');
  const bnM = h('div', 'm');
  bn.append(bnK, bnM);
  const ww = h('div', 'ah-ww hud ah-off', 'WRONG WAY');
  ww.id = 'ah-wrongway';

  // ---- dashboard
  const dash = h('div', 'ah-dash hud');
  dash.id = 'ah-dash';
  const ot = h('div', 'ah-ot ah-off', 'OFF TRACK \u00B7 REJOIN SAFELY');
  const ledsEl = h('div', 'ah-leds');
  const leds: HTMLElement[] = [];
  for (let i = 0; i < SHIFT_LED_COUNT; i++) {
    const c = ledColor(i);
    const l = h('i', `ah-led ${c === 'green' ? 'g' : c === 'red' ? 'r' : 'b'}`);
    leds.push(l);
    ledsEl.append(l);
  }
  const rpmBar = h('div', 'ah-rpm');
  const rpmFill = h('i');
  rpmBar.append(rpmFill);
  const dm = h('div', 'ah-dm');
  const mkBar = (cls: string, label: string) => {
    const b = h('div', `ah-bar ${cls}`);
    const t = h('div', 'tr');
    const f = h('i');
    t.append(f);
    b.append(t, h('span', 'ah-lbl', label));
    return { b, f: { el: f, v: '' } as StyleSlot };
  };
  const brk = mkBar('brk', 'BRK');
  const thr = mkBar('thr', 'THR');
  const spd = h('div', 'ah-spd');
  const spdV = slot(h('span', 'v', '0'));
  spd.append(spdV.el, h('span', 'ah-lbl', 'KM/H'));
  const gear = h('div', 'ah-gear');
  const gearV = slot(h('span', 'v', 'N'));
  gear.append(gearV.el, h('span', 'ah-lbl', 'GEAR'));
  dm.append(brk.b, spd, gear, thr.b);
  dash.append(ot, ledsEl, rpmBar, dm);
  const rpmTf: StyleSlot = { el: rpmFill, v: '' };

  // ---- minimap, fps, mute
  const mm = createMinimap(track);
  const fpsEl = slot(h('div', 'ah-fps', ''));
  const muteEl = h('div', 'ah-mute hud ah-off', 'SOUND OFF');
  muteEl.id = 'ah-muted';

  race$.append(tower, tr, tc, lightsEl, bn, ww, dash, mm.el, fpsEl.el);
  ui.append(muteEl);

  // ---- state
  let clock = 0;
  let lastNow = -1;
  let paused = false;
  const seen = new WeakSet<RaceEvent>();
  let lastRace: RaceState | null = null;
  let lastPhase = '';
  let goHideAt = -1;
  let litShown = -1;
  let ledLit = -1, ledOn = true;
  let camMode: CameraMode | null = null;
  let camUntil = 0;
  let deltaUntil = 0;
  let curSplits: number[] = [];
  let bestSplits: number[] = [];
  let announcedPos = -1, pendingPos = -1, pendingSince = 0;
  let fpsAt = 0;
  let posShown = -1;
  let muted: boolean | null = null;
  /** Player's best lap as of the previous frame, so a new PB can show its gain. */
  let knownBest = 0;

  const banners: Banner[] = [];
  let bannerUntil = -1;
  const toasts: Toast[] = [];

  function showBanner(b: Banner): void {
    bnK.textContent = b.k;
    bnK.classList.toggle('ah-off', !b.k);
    bnM.textContent = b.m;
    bn.style.setProperty('--c', b.c);
    bn.classList.toggle('pu', !!b.purple);
    show(bn, true);
    bannerUntil = clock + b.ms / 1000;
    pop(bn, [{ opacity: 0, transform: 'translateX(-50%) scale(1.12)' }, { opacity: 1, transform: 'translateX(-50%) scale(1)' }], 180);
  }
  function queueBanner(b: Banner): void {
    if (bannerUntil < 0) { showBanner(b); return; }
    banners.push(b);
    if (banners.length > 3) banners.shift();
  }
  function tickBanner(): void {
    if (bannerUntil >= 0 && clock >= bannerUntil) {
      const next = banners.shift();
      if (next) showBanner(next);
      else { bannerUntil = -1; show(bn, false); }
    }
  }

  function toast(key: string, text: string, cls: string, ms = 2500): void {
    const until = clock + ms / 1000;
    const existing = toasts.find((t) => t.key === key);
    if (existing) {
      existing.el.textContent = text;
      existing.el.className = `ah-toast hud ${cls}`;
      existing.until = until;
      toastsEl.prepend(existing.el);
      toasts.splice(toasts.indexOf(existing), 1);
      toasts.unshift(existing);
      return;
    }
    const el = h('div', `ah-toast hud ${cls}`, text);
    toastsEl.prepend(el);
    toasts.unshift({ key, el, until });
    while (toasts.length > 4) toasts.pop()?.el.remove();
  }
  function tickToasts(): void {
    for (let i = toasts.length - 1; i >= 0; i--) {
      if (clock >= toasts[i].until) { toasts[i].el.remove(); toasts.splice(i, 1); }
    }
  }

  function showDelta(d: number, cls: 'g' | 'r' | 'pu'): void {
    delta.textContent = formatDelta(d);
    delta.className = `ah-delta hud ${cls}`;
    deltaUntil = clock + 3;
  }

  function resetRaceState(): void {
    curSplits = [];
    bestSplits = [];
    goHideAt = -1;
    deltaUntil = 0;
    banners.length = 0;
    bannerUntil = -1;
    show(bn, false);
    for (const t of toasts) t.el.remove();
    toasts.length = 0;
    announcedPos = pendingPos = -1;
    knownBest = 0;
  }

  function handle(ev: RaceEvent, race: RaceState, player: CarState): void {
    switch (ev.type) {
      case 'go':
        goHideAt = clock + 1;
        banners.length = 0;
        showBanner({ k: 'LIGHTS OUT', m: 'GO!', c: GREEN, ms: 1300 });
        break;
      case 'checkpoint':
        if (ev.carId !== player.id) break;
        curSplits[ev.index] = ev.split;
        if (bestSplits[ev.index] !== undefined) {
          const d = ev.split - bestSplits[ev.index];
          showDelta(d, d <= 0 ? 'g' : 'r');
        }
        break;
      case 'lap': {
        if (ev.carId !== player.id) {
          if (ev.best) {
            const c = race.cars.find((x) => x.id === ev.carId);
            toast('fl', `FASTEST LAP \u00B7 ${c?.livery.name ?? ''} ${formatLapTime(ev.lapTime)}`, 'pu', 3000);
          }
          break;
        }
        if (ev.personalBest) {
          bestSplits = curSplits.slice();
          if (knownBest > 0) showDelta(ev.lapTime - knownBest, ev.best ? 'pu' : 'g');
        }
        curSplits = [];
        const kicker = ev.best ? 'FASTEST LAP' : ev.personalBest && ev.lap > 1 ? 'PERSONAL BEST' : `LAP ${ev.lap}`;
        const color = ev.best ? PURPLE : ev.personalBest && ev.lap > 1 ? GREEN : '#ffffff';
        queueBanner({ k: kicker, m: formatLapTime(ev.lapTime), c: color, ms: 1800, purple: ev.best });
        if (ev.lap === race.laps - 1) queueBanner({ k: `LAP ${race.laps}/${race.laps}`, m: 'FINAL LAP', c: '#ffffff', ms: 1500 });
        break;
      }
      case 'finish':
        if (ev.carId === player.id) queueBanner({ k: 'CHEQUERED FLAG', m: `P${ev.position}`, c: '#ffffff', ms: 2500 });
        break;
      default:
        break;
    }
  }

  function update(race: RaceState, player: CarState, cameraMode: CameraMode, fps: number): void {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const dt = lastNow < 0 ? 0 : Math.min(0.1, Math.max(0, (now - lastNow) / 1000));
    lastNow = now;
    if (!paused) clock += dt;

    const phase = race.phase;
    const restarted = (phase === 'menu' || phase === 'countdown') && (lastPhase === 'racing' || lastPhase === 'finished');
    if (race !== lastRace || restarted) {
      resetRaceState();
    }
    lastRace = race;
    ui.classList.toggle('ah-inmenu', phase === 'menu');
    lastPhase = phase;

    for (const ev of race.events) {
      if (seen.has(ev)) continue;
      seen.add(ev);
      handle(ev, race, player);
    }
    knownBest = player.bestLapTime;
    tickBanner();
    tickToasts();

    const live = phase === 'racing' || phase === 'finished';

    // tower
    if (race.cars !== rowCars || race.cars.length !== rowCount) buildRows(race.cars);
    const leader = race.order[0];
    put(twLap, live && leader ? `LAP ${formatLapCounter(leader.lap, race.laps, leader.finished)}` : 'GRID');
    const fid = race.fastestLap?.carId ?? -1;
    for (let i = 0; i < race.order.length; i++) {
      const car = race.order[i];
      const r = rows.get(car.id);
      if (!r) continue;
      putTransform(r.tf, `translateY(${i * 100}%)`);
      let gap = '';
      if (live) gap = formatGap(car.gapToLeader, i === 0, leader ? lapsDown(leader.raceDistance, car.raceDistance, track.length) : 0);
      put(r.gap, gap);
      r.el.classList.toggle('fin', car.finished);
    }
    if (fid !== fastestId) {
      for (const r of rows.values()) show(r.fl, r.car.id === fid);
      fastestId = fid;
    }

    // timing panel
    put(lapV, formatLapCounter(player.lap, race.laps, player.finished));
    const curT = phase === 'racing' && !player.finished ? race.time - player.lapStartTime : player.finished ? player.lastLapTime : 0;
    put(cur, formatLapTime(curT));
    put(lastV, formatLapTime(player.lastLapTime, true));
    put(bestV, formatLapTime(player.bestLapTime, true));
    const iHoldFastest = fid === player.id && player.bestLapTime > 0;
    bestV.el.classList.toggle('pu', iHoldFastest);
    bestV.el.classList.toggle('pb', !iHoldFastest && player.bestLapTime > 0);
    const lastIsBest = player.lastLapTime > 0 && player.lastLapTime === player.bestLapTime;
    lastV.el.classList.toggle('pu', lastIsBest && iHoldFastest);
    lastV.el.classList.toggle('pb', lastIsBest && !iHoldFastest);
    show(delta, clock < deltaUntil);

    // position
    const pos = player.position;
    put(posV, `P${pos}`);
    put(posT, `/${race.cars.length}`);
    if (pos !== posShown) {
      if (posShown > 0 && live) pop(posEl, [{ transform: 'scale(1.18)' }, { transform: 'scale(1)' }], 260);
      posShown = pos;
    }
    if (phase === 'racing' && !player.finished) {
      if (pos !== pendingPos) { pendingPos = pos; pendingSince = clock; }
      else if (announcedPos > 0 && pendingPos !== announcedPos && clock - pendingSince >= 0.35) {
        const gained = pendingPos < announcedPos;
        toast('pos', `${gained ? '\u25B2 GAINED' : '\u25BC LOST'} P${pendingPos}`, gained ? 'g' : 'r');
        announcedPos = pendingPos;
      } else if (announcedPos < 0) announcedPos = pos;
    } else {
      announcedPos = pendingPos = pos;
    }

    // camera label
    if (camMode !== null && cameraMode !== camMode) {
      camEl.textContent = CAMERA_LABELS[cameraMode] ?? cameraMode;
      camUntil = clock + 1.5;
    }
    camMode = cameraMode;
    show(camEl, clock < camUntil);

    // lights
    const gantry = phase === 'countdown' || (goHideAt >= 0 && clock < goHideAt);
    show(lightsEl, gantry);
    const lit = phase === 'countdown' ? race.lights : 0;
    if (lit !== litShown) {
      for (let i = 0; i < lightUnits.length; i++) lightUnits[i].classList.toggle('on', i < lit);
      if (lit > litShown && lit > 0) pop(lightUnits[lit - 1], [{ transform: 'scale(1.08)' }, { transform: 'scale(1)' }], 140);
      litShown = lit;
    }

    // warnings
    show(ww, phase === 'racing' && race.playerWrongWay);
    show(ot, phase === 'racing' && player.surface === 'grass' && !race.playerWrongWay);

    // dashboard
    put(spdV, formatSpeed(player.speed));
    put(gearV, formatGear(player.gear, player.speed));
    const rq = Math.round(Math.max(0, Math.min(1, (player.rpm - 3000) / 10000)) * 100) / 100;
    putTransform(rpmTf, `scaleX(${rq})`);
    const sl = shiftLights(player.rpm, clock, reduced());
    if (sl.lit !== ledLit) {
      for (let i = 0; i < leds.length; i++) leds[i].classList.toggle('lit', i < sl.lit);
      ledLit = sl.lit;
    }
    if (sl.on !== ledOn) { ledsEl.classList.toggle('blink', !sl.on); ledOn = sl.on; }
    putTransform(thr.f, `scaleY(${Math.round(Math.max(0, Math.min(1, player.throttle)) * 40) / 40})`);
    putTransform(brk.f, `scaleY(${Math.round(Math.max(0, Math.min(1, player.brake)) * 40) / 40})`);

    // minimap, fps
    if (phase !== 'menu') mm.draw(race.cars);
    if (clock >= fpsAt || fpsEl.v === '\u0000') {
      put(fpsEl, Number.isFinite(fps) && fps > 0 ? `${Math.round(fps)} FPS` : '');
      fpsAt = clock + 0.5;
    }
  }

  // ---- overlays
  let menuEl: HTMLElement | null = null;
  let pauseEl: HTMLElement | null = null;
  let resultsEl: HTMLElement | null = null;

  function once(fn: () => void): () => void {
    let done = false;
    return () => { if (!done) { done = true; fn(); } };
  }
  /** Arrow keys move focus between the overlay's buttons. Enter/Space activate natively. */
  function arrowNav(ov: HTMLElement): void {
    ov.addEventListener('keydown', (e) => {
      const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'];
      const k = keys.indexOf(e.key);
      if (k < 0) return;
      const btns = [...ov.querySelectorAll<HTMLButtonElement>('button')];
      if (btns.length === 0) return;
      const i = btns.indexOf(document.activeElement as HTMLButtonElement);
      const next = i < 0 ? 0 : (i + (k < 2 ? 1 : -1) + btns.length) % btns.length;
      btns[next].focus();
      e.preventDefault();
    });
  }
  function button(label: string, sub: string | null, alt: boolean, onClick: () => void): HTMLButtonElement {
    const b = h('button', alt ? 'ah-btn alt' : 'ah-btn');
    b.type = 'button';
    b.append(document.createTextNode(label));
    if (sub) b.append(h('small', '', sub));
    b.addEventListener('click', (e) => { e.stopPropagation(); onClick(); });
    return b;
  }
  function overlay(cls: string, label: string): HTMLElement {
    const ov = h('div', `ah-ov ${cls}`);
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-label', label);
    arrowNav(ov);
    return ov;
  }

  function showMenu(onStart: () => void): void {
    hideMenu();
    const ov = overlay('ah-menu', 'Start menu');
    const card = h('div', 'ah-card');
    const title = h('h1', 'ah-title');
    title.append(document.createTextNode('APEX '), h('span', '', 'GP'));
    const sub = h('p', 'ah-sub', `Grand Prix \u00B7 ${lastRace?.laps ?? TOTAL_LAPS} laps \u00B7 ${track.length >= 1000 ? (track.length / 1000).toFixed(2) + ' km' : Math.round(track.length) + ' m'} circuit`);
    const start = once(() => { hideMenu(); onStart(); });
    const btn = button('START RACE', 'PRESS ENTER', false, start);
    const ctl = h('div', 'ah-ctl');
    for (const group of CONTROLS) {
      const s = h('section');
      s.append(h('h3', '', group.device));
      const ul = h('ul');
      for (const [action, key] of group.rows) {
        const li = h('li');
        li.append(h('span', '', action), h('span', 'ah-key', key));
        ul.append(li);
      }
      s.append(ul);
      ctl.append(s);
    }
    const tip = h('p', 'ah-tip');
    tip.append(h('b', '', 'Tip: '), document.createTextNode('Brake in a straight line before the corner, then roll on the throttle at the exit. The grass costs grip.'));
    card.append(title, sub, btn, ctl, tip);
    ov.append(card);
    ui.append(ov);
    menuEl = ov;
  }
  function hideMenu(): void {
    menuEl?.remove();
    menuEl = null;
  }

  function showPause(on: boolean, onResume: () => void, onRestart: () => void): void {
    pauseEl?.remove();
    pauseEl = null;
    paused = on;
    ui.classList.toggle('ah-paused', on);
    if (!on) return;
    const ov = overlay('ah-pause', 'Paused');
    const card = h('div', 'ah-card ah-center');
    const stack = h('div', 'ah-stack');
    stack.append(
      button('RESUME', null, false, once(() => { showPause(false, onResume, onRestart); onResume(); })),
      button('RESTART', null, true, once(() => { showPause(false, onResume, onRestart); onRestart(); })),
    );
    card.append(h('h2', 'ah-ptitle', 'PAUSED'), stack, h('div', 'ah-hint', 'P / ESC / MENU TO RESUME'));
    ov.append(card);
    ui.append(ov);
    pauseEl = ov;
  }

  function showResults(race: RaceState, onRestart: () => void): void {
    hideResults();
    const ov = overlay('ah-results', 'Race classification');
    const card = h('div', 'ah-card');
    const ordered = [...race.cars].sort((a, b) => {
      if (a.finished !== b.finished) return a.finished ? -1 : 1;
      if (a.finished && b.finished && a.finishTime !== b.finishTime) return a.finishTime - b.finishTime;
      return a.position - b.position;
    });
    const winner = ordered[0];
    const player = race.cars.find((c) => c.isPlayer);
    const fid = race.fastestLap?.carId ?? -1;
    const pIdx = player ? ordered.indexOf(player) + 1 : 0;
    card.append(h('h2', 'ah-rt', 'RACE CLASSIFICATION'));
    if (player) {
      card.append(h('p', 'ah-rs', `YOU FINISHED P${pIdx} OF ${ordered.length} \u00B7 BEST LAP ${formatLapTime(player.bestLapTime, true)}`));
    }
    const tbl = h('table', 'ah-tbl');
    const thead = h('thead');
    const hr = h('tr');
    for (const [t, cls] of [['POS', 'n'], ['DRIVER', ''], ['TEAM', 'tm'], ['TIME', 'n'], ['BEST LAP', 'n']] as const) {
      const th = h('th', cls, t);
      th.scope = 'col';
      hr.append(th);
    }
    thead.append(hr);
    const tbody = h('tbody');
    ordered.forEach((c, i) => {
      const tr = h('tr', c.isPlayer ? 'me' : '');
      const drv = h('td');
      const st = h('i', 'st');
      st.style.setProperty('--tc', cssColor(c.livery.primary));
      drv.append(st, document.createTextNode(`${c.livery.name}  #${c.livery.number}`));
      const best = h('td', c.id === fid ? 'n pu' : 'n', formatLapTime(c.bestLapTime, true));
      tr.append(h('td', 'n', String(i + 1)), drv, h('td', 'tm', c.livery.team), h('td', 'n', winner ? formatClassification(c, winner) : 'DNF'), best);
      tbody.append(tr);
    });
    tbl.append(thead, tbody);
    const stack = h('div', 'ah-stack');
    stack.append(button('RESTART', 'RACE AGAIN', false, once(() => { hideResults(); onRestart(); })));
    card.append(tbl, stack);
    ov.append(card);
    ui.append(ov);
    resultsEl = ov;
  }
  function hideResults(): void {
    resultsEl?.remove();
    resultsEl = null;
  }

  return {
    update,
    showMenu,
    hideMenu,
    showPause,
    showResults,
    hideResults,
    flash(text, color = '#ffffff', ms = 1200) {
      showBanner({ k: '', m: text, c: color, ms });
    },
    setMuted(m) {
      if (muted !== null && m !== muted) toast('mute', m ? 'SOUND OFF' : 'SOUND ON', m ? 'r' : 'g', 1500);
      muted = m;
      show(muteEl, m);
    },
    dispose() {
      mm.dispose();
      ui.remove();
      if (ownStyle) style?.remove();
    },
  };
}
