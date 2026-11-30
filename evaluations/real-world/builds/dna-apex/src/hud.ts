/**
 * The DOM HUD over the canvas: lap, lap time, best and last lap, speed, banners, split times,
 * view name, a device-worded controls hint, and the finish and pause cards. Text changes only
 * when its value changes. Banner timers count presentation time and stop while paused.
 */
import type { Device } from './kit/input.js';
import { formatGap, formatSpeed, formatTime } from './format.js';

const $ = <T extends HTMLElement = HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`missing #${id}`);
  return el as T;
};

const HINTS: Record<Device, string> = {
  keyboard: 'W/Up gas · S/Down brake · A/D or arrows steer · Space drift · C view',
  gamepad: 'RT gas · LT brake · left stick steers · A drift · Y view',
  touch: 'Steer with your left thumb · GAS and BRAKE on the right',
};
const KEYS: Record<Device, string> = {
  keyboard: 'R restart · N new track · P or Esc pause · M sound',
  gamepad: 'View restart · X new track · Menu pause',
  touch: 'II pauses',
};

export interface HudFrame {
  lap: number;
  laps: number;
  lapMs: number;
  bestMs: number | null;
  lastMs: number | null;
  kmh: number;
}

export interface FinishInfo {
  totalMs: number;
  lapsMs: number[];
  bestMs: number;
  record: { lapMs: number; raceMs: number } | null;
  newLapRecord: boolean;
  newRaceRecord: boolean;
  seed: number;
}

export class Hud {
  private readonly el = {
    lap: $('lap'), time: $('time'), best: $('best'), last: $('last'), trackId: $('track-id'), speed: $('speed-value'),
    banner: $('banner'), bannerMain: $('banner-main'), bannerSub: $('banner-sub'), split: $('split'), view: $('view-name'),
    hint: $('hint'), finish: $('finish'), finishTotal: $('finish-total'), finishLaps: $('finish-laps'), finishRecord: $('finish-record'),
    finishSeed: $('finish-seed'), finishKeys: $('finish-keys'), pause: $('pause'), pauseKeys: $('pause-keys'), mute: $('btn-mute'), loading: $('loading'),
  };
  private cache = new Map<HTMLElement, string>();
  private bannerLeft = 0;
  private splitLeft = 0;
  private viewLeft = 0;
  private hintLeft = Infinity;
  private device: Device = 'keyboard';

  private text(el: HTMLElement, value: string): void {
    if (this.cache.get(el) === value) return;
    this.cache.set(el, value);
    el.textContent = value;
  }

  update(f: HudFrame): void {
    const lapKey = `${f.lap}/${f.laps}`;
    if (this.cache.get(this.el.lap) !== lapKey) {
      this.cache.set(this.el.lap, lapKey);
      this.el.lap.innerHTML = `${f.lap}<small>/${f.laps}</small>`;
    }
    this.text(this.el.time, formatTime(f.lapMs));
    this.text(this.el.best, formatTime(f.bestMs));
    this.text(this.el.last, formatTime(f.lastMs));
    this.text(this.el.speed, formatSpeed(f.kmh));
  }

  /** Counts down banner, split, view-name and hint timers. Call with 0 while paused. */
  tick(dt: number): void {
    if (this.bannerLeft > 0 && (this.bannerLeft -= dt) <= 0) this.clearBanner();
    if (this.splitLeft > 0 && (this.splitLeft -= dt) <= 0) this.el.split.classList.add('hidden');
    if (this.viewLeft > 0 && (this.viewLeft -= dt) <= 0) this.el.view.classList.add('hidden');
    if (this.hintLeft !== Infinity && (this.hintLeft -= dt) <= 0) { this.hintLeft = Infinity; this.el.hint.classList.add('hidden'); }
  }

  banner(main: string, sub = '', seconds = 1.2, tone: '' | 'warn' | 'best' = ''): void {
    this.text(this.el.bannerMain, main);
    this.text(this.el.bannerSub, sub);
    this.el.banner.className = `hud${tone ? ` ${tone}` : ''}`;
    this.bannerLeft = seconds;
  }

  /** Holds a banner until replaced or cleared, such as WRONG WAY. */
  hold(main: string, sub = '', tone: '' | 'warn' | 'best' = ''): void {
    this.banner(main, sub, Infinity, tone);
  }

  clearBanner(): void {
    this.bannerLeft = 0;
    this.text(this.el.bannerMain, '');
    this.text(this.el.bannerSub, '');
    this.el.banner.className = 'hud';
  }

  get bannerText(): string { return this.el.bannerMain.textContent ?? ''; }

  /** Split against the best lap: "-0.312 AHEAD" or "+0.501 BEHIND" (sign and word, not only color). */
  split(deltaMs: number): void {
    const ahead = deltaMs <= 0;
    this.text(this.el.split, `${formatGap(deltaMs)} ${ahead ? 'AHEAD' : 'BEHIND'}`);
    this.el.split.className = `hud ${ahead ? 'ahead' : 'behind'}`;
    this.splitLeft = 2.2;
  }

  showView(name: string): void {
    this.text(this.el.view, name.toUpperCase());
    this.el.view.classList.remove('hidden');
    this.viewLeft = 1.4;
  }

  setTrack(seed: number): void { this.text(this.el.trackId, `TRACK ${seed}`); }

  /** Shows the controls line for `seconds` (Infinity holds it). */
  showHint(seconds: number): void {
    this.el.hint.classList.remove('hidden');
    this.hintLeft = seconds;
  }

  setDevice(d: Device): void {
    this.device = d;
    document.body.classList.toggle('touch', d === 'touch');
    this.text(this.el.hint, HINTS[d]);
    this.text(this.el.finishKeys, KEYS[d]);
    this.text(this.el.pauseKeys, `${HINTS[d]} · ${KEYS[d]}`);
  }

  showFinish(info: FinishInfo): void {
    this.text(this.el.finishTotal, formatTime(info.totalMs));
    const best = info.lapsMs.indexOf(info.bestMs);
    this.el.finishLaps.innerHTML = info.lapsMs
      .map((ms, i) => `<tr class="${i === best ? 'best' : ''}"><td>Lap ${i + 1}${i === best ? ' · BEST' : ''}</td><td class="t">${formatTime(ms)}</td></tr>`)
      .join('');
    const rec = info.record;
    const lines: string[] = [];
    if (info.newRaceRecord) lines.push('New track record!');
    if (info.newLapRecord) lines.push('New lap record!');
    if (rec) lines.push(`Track record ${formatTime(rec.raceMs)} · lap record ${formatTime(rec.lapMs)}`);
    this.text(this.el.finishRecord, lines.join(' '));
    this.text(this.el.finishSeed, `Track ${info.seed} · share it with ?seed=${info.seed}`);
    this.text(this.el.finishKeys, KEYS[this.device]);
    this.el.finish.classList.remove('hidden');
  }

  hideFinish(): void { this.el.finish.classList.add('hidden'); }
  get finishVisible(): boolean { return !this.el.finish.classList.contains('hidden'); }

  showPause(on: boolean): void { this.el.pause.classList.toggle('hidden', !on); }
  setMuted(muted: boolean): void { this.text(this.el.mute, `Sound: ${muted ? 'off' : 'on'}`); }
  hideLoading(): void { this.el.loading.classList.add('hidden'); }
  showLoading(): void { this.el.loading.classList.remove('hidden'); }

  /** Rects of the visible HUD readouts, for the touch-layout audit. */
  get hudSelector(): string { return '.hud'; }
}
