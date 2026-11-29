/**
 * DOM HUD over the canvas: lap, lap time, best lap, next checkpoint, speed and gear, countdown and
 * notices, the view name after a switch, pause overlay and finish card. Reads a plain view model
 * each frame and writes only the DOM; text changes only when its value does.
 */
import { DT } from './contracts.js';

export interface HudModel {
  phase: 'countdown' | 'racing' | 'finished';
  paused: boolean;
  lap: number;
  laps: number;
  lapTicks: number;
  bestTicks: number | null;
  lastTicks: number | null;
  nextCheckpoint: number;
  speedKmh: number;
  gear: number;
  countdownTicks: number;
  wrongWay: boolean;
  seed: number;
  device: 'keyboard' | 'gamepad' | 'touch';
  auto: boolean;
}

export interface FinishInfo { totalTicks: number; lapTimes: number[]; bestTicks: number; sessionBest: number | null }

/** m:ss.mmm from ticks. */
export function formatTicks(ticks: number | null): string {
  if (ticks === null) return '–:––.–––';
  const ms = Math.round(ticks * DT * 1000), m = Math.floor(ms / 60000), s = Math.floor((ms % 60000) / 1000), r = ms % 1000;
  return `${m}:${String(s).padStart(2, '0')}.${String(r).padStart(3, '0')}`;
}

const HINTS = {
  keyboard: 'W/↑ gas · S/↓ brake · A/D steer · Space drift · Mouse: hold L/R button to drive, move to steer, otherwise look · C camera · R restart · P pause · N new track',
  gamepad: 'RT gas · LT brake · Left stick steer · A drift · Right stick look · Y camera · View restart · Menu pause',
  touch: '',
} as const;

export interface Hud {
  update(m: HudModel): void;
  notice(text: string, ms?: number, kind?: 'info' | 'good' | 'warn'): void;
  showView(name: string): void;
  showFinish(info: FinishInfo | null): void;
  onAction(handler: (action: 'restart' | 'newTrack' | 'resume') => void): void;
}

export function createHud(root: HTMLElement = document.body): Hud {
  const el = (id: string, cls = 'hud') => { const e = document.createElement('div'); e.id = id; e.className = cls; root.append(e); return e; };
  const left = el('hud-left'), right = el('hud-right'), view = el('hud-view'), banner = el('hud-banner'), speed = el('hud-speed'), hint = el('hud-hint');
  banner.setAttribute('aria-live', 'polite');
  left.innerHTML = '<div class="lap"><span class="k">LAP</span> <b id="hud-lap"></b></div><div><span class="k">TIME</span> <b id="hud-time"></b></div><div><span class="k">BEST</span> <b id="hud-best"></b></div><div class="small" id="hud-next"></div>';
  speed.innerHTML = '<b id="hud-kmh">0</b><span class="unit">km/h</span><span class="gear" id="hud-gear">1</span>';
  const pause = document.createElement('div');
  pause.id = 'pause';
  pause.className = 'overlay';
  pause.innerHTML = '<div class="card"><h2>Paused</h2><p>P, pad Menu or II to resume</p><button data-act="resume">Resume</button> <button data-act="restart">Restart (R)</button> <button data-act="newTrack">New track (N)</button></div>';
  const finish = document.createElement('div');
  finish.id = 'finish';
  finish.className = 'overlay';
  root.append(pause, finish);
  const q = (id: string) => document.getElementById(id) as HTMLElement;
  const lapEl = q('hud-lap'), timeEl = q('hud-time'), bestEl = q('hud-best'), nextEl = q('hud-next'), kmhEl = q('hud-kmh'), gearEl = q('hud-gear');
  const cache = new Map<HTMLElement, string>();
  const set = (e: HTMLElement, text: string) => { if (cache.get(e) !== text) { cache.set(e, text); e.textContent = text; } };
  let bannerUntil = 0, viewUntil = 0, handler: ((a: 'restart' | 'newTrack' | 'resume') => void) | null = null, lastCount = -1;
  for (const o of [pause, finish]) o.addEventListener('click', (e) => {
    const act = (e.target as HTMLElement | null)?.closest?.('button')?.dataset.act;
    if (act === 'restart' || act === 'newTrack' || act === 'resume') handler?.(act);
  });

  const showBanner = (text: string, ms: number, kind: string) => {
    banner.textContent = text;
    banner.dataset.kind = kind;
    banner.style.display = 'block';
    bannerUntil = performance.now() + ms;
  };

  return {
    onAction(h) { handler = h; },
    notice(text, ms = 1600, kind = 'info') { showBanner(text, ms, kind); },
    showView(name) { set(view, name); view.style.display = 'block'; viewUntil = performance.now() + 1400; },
    showFinish(info) {
      if (!info) { finish.style.display = 'none'; return; }
      const rows = info.lapTimes.map((t, i) => `<tr><td>Lap ${i + 1}</td><td>${formatTicks(t)}</td><td>${t === info.bestTicks ? 'best' : ''}</td></tr>`).join('');
      finish.innerHTML = `<div class="card"><h2>Finished</h2><p class="total">${formatTicks(info.totalTicks)}</p><table>${rows}</table>`
        + `<p>Best lap ${formatTicks(info.bestTicks)}${info.sessionBest !== null && info.sessionBest < info.bestTicks ? ` · session best ${formatTicks(info.sessionBest)}` : ''}</p>`
        + '<button data-act="restart">Race again (R)</button> <button data-act="newTrack">New track (N)</button></div>';
      finish.style.display = 'flex';
    },
    update(m) {
      const now = performance.now();
      set(lapEl, `${m.lap}/${m.laps}`);
      set(timeEl, formatTicks(m.phase === 'countdown' ? 0 : m.lapTicks));
      set(bestEl, formatTicks(m.bestTicks));
      set(nextEl, m.phase !== 'racing' ? (m.auto ? 'AUTO DRIVER' : '') : m.nextCheckpoint < 2 ? `Next: checkpoint ${m.nextCheckpoint + 1}/2${m.auto ? ' · AUTO' : ''}` : `Next: finish line${m.auto ? ' · AUTO' : ''}`);
      set(kmhEl, String(Math.round(m.speedKmh)));
      set(gearEl, String(m.gear));
      set(right, `SEED ${m.seed}`);
      set(hint, HINTS[m.device]);
      hint.style.display = m.device === 'touch' || (m.phase === 'racing' && m.lapTicks > 600 && m.lap > 1) ? 'none' : 'block';
      pause.style.display = m.paused ? 'flex' : 'none';
      if (m.phase === 'countdown' && !m.paused) {
        const n = Math.ceil(m.countdownTicks / 60);
        if (n !== lastCount && n > 0) { lastCount = n; showBanner(String(n), 1100, 'count'); }
      } else lastCount = -1;
      if (m.wrongWay && m.phase === 'racing') showBanner('WRONG WAY', 300, 'warn');
      if (banner.style.display === 'block' && now > bannerUntil) banner.style.display = 'none';
      if (view.style.display === 'block' && now > viewUntil) view.style.display = 'none';
    },
  };
}
