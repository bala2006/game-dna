/** DOM heads-up display: lap, lap time, best lap, speed, countdown, messages and finish screen. */
import { formatTime } from '../core/format';
import { TOTAL_LAPS, type Phase } from '../core/race';

const $ = <T extends HTMLElement = HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing #${id}`);
  return el as T;
};

export interface HudFrame {
  phase: Phase;
  countdown: number;
  lap: number;
  lapTime: number;
  best: number | null;
  speedKmh: number;
  gear: number;
  wrongWay: boolean;
}

export interface FinishInfo {
  total: number;
  laps: number[];
  best: number;
  recordTotal: number | null;
  recordLap: number | null;
  newRecordTotal: boolean;
  newRecordLap: boolean;
  seed: string;
}

export class Hud {
  private readonly lap = $('hud-lap');
  private readonly lapTime = $('hud-laptime');
  private readonly best = $('hud-best');
  private readonly speed = $('hud-speed');
  private readonly gear = $('hud-gear');
  private readonly center = $('hud-center');
  private readonly banner = $('hud-banner');
  private readonly toastEl = $('hud-toast');
  private readonly wrong = $('hud-wrongway');
  private readonly seed = $('hud-seed');
  private readonly finish = $('finish');
  private readonly cache = new Map<HTMLElement, string>();
  private flashTime = 0;
  private bannerTime = 0;
  private toastTime = 0;

  private set(el: HTMLElement, text: string): void {
    if (this.cache.get(el) === text) return;
    this.cache.set(el, text);
    el.textContent = text;
  }

  frame(dt: number, f: HudFrame): void {
    this.set(this.lap, `${f.lap}/${TOTAL_LAPS}`);
    this.set(this.lapTime, formatTime(f.lapTime));
    this.set(this.best, formatTime(f.best));
    this.set(this.speed, String(Math.round(f.speedKmh)));
    this.set(this.gear, f.gear < 0 ? 'R' : f.speedKmh < 1 && f.phase !== 'racing' ? 'N' : String(f.gear));

    if (f.phase === 'countdown') {
      this.set(this.center, String(Math.max(1, Math.ceil(f.countdown - 1e-9))));
      this.center.className = 'center show count';
      this.flashTime = 0;
    } else if (this.flashTime > 0) {
      this.flashTime -= dt;
      if (this.flashTime <= 0) this.center.className = 'center';
    } else if (this.center.className !== 'center') {
      this.center.className = 'center';
    }
    if (this.bannerTime > 0) {
      this.bannerTime -= dt;
      if (this.bannerTime <= 0) this.banner.classList.remove('show');
    }
    if (this.toastTime > 0) {
      this.toastTime -= dt;
      if (this.toastTime <= 0) this.toastEl.classList.remove('show');
    }
    this.wrong.classList.toggle('show', f.wrongWay);
  }

  go(): void {
    this.set(this.center, 'GO!');
    this.center.className = 'center show go';
    this.flashTime = 0.9;
  }

  lapMessage(lapDone: number, time: number, best: boolean): void {
    const next = lapDone + 1;
    const title = next === TOTAL_LAPS ? 'FINAL LAP' : `LAP ${next}/${TOTAL_LAPS}`;
    this.banner.replaceChildren();
    const t = document.createElement('div');
    t.className = 'title';
    t.textContent = title;
    const s = document.createElement('div');
    s.className = best ? 'sub best' : 'sub';
    s.textContent = `${formatTime(time)}${best ? '  BEST LAP' : ''}`;
    this.banner.append(t, s);
    this.banner.classList.add('show');
    this.bannerTime = 2.2;
  }

  toast(text: string, seconds = 1.6): void {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    this.toastTime = seconds;
  }

  setSeed(seed: string): void {
    this.set(this.seed, `TRACK ${seed}`);
  }

  showFinish(info: FinishInfo): void {
    $('finish-total').textContent = formatTime(info.total);
    $('finish-best').textContent = formatTime(info.best);
    const list = $('finish-laps');
    list.replaceChildren(
      ...info.laps.map((t, i) => {
        const li = document.createElement('li');
        const a = document.createElement('span');
        a.textContent = `LAP ${i + 1}`;
        const b = document.createElement('span');
        b.textContent = formatTime(t);
        if (t === info.best) li.className = 'best';
        li.append(a, b);
        return li;
      }),
    );
    const rec = $('finish-record');
    const parts: string[] = [];
    if (info.newRecordTotal) parts.push('NEW TRACK RECORD!');
    else if (info.recordTotal != null) parts.push(`Track record ${formatTime(info.recordTotal)}`);
    if (info.newRecordLap && !info.newRecordTotal) parts.push('New best lap on this track!');
    else if (info.recordLap != null && !info.newRecordLap) parts.push(`Lap record ${formatTime(info.recordLap)}`);
    rec.textContent = parts.join(' · ');
    rec.classList.toggle('new', info.newRecordTotal || info.newRecordLap);
    $('finish-seed').textContent = `Track ${info.seed}`;
    this.finish.classList.add('show');
    this.banner.classList.remove('show');
  }

  hideFinish(): void {
    this.finish.classList.remove('show');
  }

  get finishVisible(): boolean {
    return this.finish.classList.contains('show');
  }
}
