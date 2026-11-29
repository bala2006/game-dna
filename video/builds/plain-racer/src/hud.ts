import type { Race } from './core/race';

export function formatTime(t: number | null): string {
  if (t === null || !isFinite(t)) return '--:--.---';
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${m}:${s.toFixed(3).padStart(6, '0')}`;
}

export interface HudInfo {
  race: Race;
  speedKmh: number;
  view: string;
  seed: string;
  auto: boolean;
  mouseLocked: boolean;
}

/** DOM overlay: lap, lap time, best lap, speed, countdown, pause and finish card. */
export class Hud {
  private readonly el: Record<string, HTMLElement> = {};
  private flashUntil = 0;
  private lastFinishKey = '';

  constructor(root: HTMLElement, onButton: (action: 'reset' | 'newTrack' | 'pause') => void) {
    root.insertAdjacentHTML(
      'beforeend',
      `<div class="hud">
        <div class="panel tl">
          <div class="row"><span class="lbl">LAP</span><span class="val big" data-k="lap"></span></div>
          <div class="row"><span class="lbl">TIME</span><span class="val" data-k="lapTime"></span></div>
          <div class="row"><span class="lbl">BEST</span><span class="val" data-k="best"></span></div>
          <div class="cps" data-k="cps"><i></i><i></i></div>
        </div>
        <div class="panel tr">
          <div class="speed"><span data-k="speed">0</span><small>km/h</small></div>
          <div class="view" data-k="view"></div>
        </div>
        <div class="center" data-k="countdown"></div>
        <div class="flash" data-k="flash"></div>
        <div class="paused" data-k="paused">PAUSED<small>P to resume</small></div>
        <div class="card" data-k="card">
          <h2>FINISH</h2>
          <div data-k="cardBody"></div>
          <div class="btns">
            <button data-btn="reset">Race again (R)</button>
            <button data-btn="newTrack">New track (N)</button>
          </div>
        </div>
        <div class="footer" data-k="footer"></div>
      </div>`,
    );
    root.querySelectorAll<HTMLElement>('[data-k]').forEach((e) => (this.el[e.dataset.k as string] = e));
    root.querySelectorAll<HTMLElement>('[data-btn]').forEach((b) =>
      b.addEventListener('click', () => onButton(b.dataset.btn as 'reset' | 'newTrack')),
    );
  }

  flash(text: string, ms = 1400): void {
    this.el.flash.textContent = text;
    this.el.flash.classList.add('show');
    this.flashUntil = performance.now() + ms;
  }

  update(info: HudInfo): void {
    const r = info.race;
    const e = this.el;
    e.lap.textContent = `${r.lap}/${r.totalLaps}`;
    e.lapTime.textContent = formatTime(r.phase === 'finished' ? (r.lapTimes[r.lapTimes.length - 1] ?? 0) : r.lapTime);
    e.best.textContent = formatTime(r.bestLap);
    const cps = e.cps.children;
    for (let i = 0; i < 2; i++) cps[i].classList.toggle('on', r.nextCheckpoint > i);
    e.speed.textContent = String(Math.round(info.speedKmh));
    e.view.textContent = `${info.view}${info.auto ? ' · AUTO' : ''}`;

    if (r.phase === 'countdown') {
      e.countdown.textContent = String(Math.max(1, Math.ceil(r.countdown)));
      e.countdown.className = 'center show';
    } else if (r.phase === 'racing' && r.raceTime < 0.8) {
      e.countdown.textContent = 'GO!';
      e.countdown.className = 'center show go';
    } else {
      e.countdown.className = 'center';
    }
    e.paused.classList.toggle('show', r.paused);
    if (this.flashUntil && performance.now() > this.flashUntil) {
      e.flash.classList.remove('show');
      this.flashUntil = 0;
    }

    const finished = r.phase === 'finished';
    e.card.classList.toggle('show', finished);
    if (finished) {
      const key = r.lapTimes.join(',');
      if (key !== this.lastFinishKey) {
        this.lastFinishKey = key;
        const best = Math.min(...r.lapTimes);
        e.cardBody.innerHTML =
          `<div class="total">${formatTime(r.raceTime)}</div>` +
          r.lapTimes
            .map((t, i) => `<div class="lapline${t === best ? ' best' : ''}"><span>Lap ${i + 1}</span><span>${formatTime(t)}</span></div>`)
            .join('') +
          `<div class="lapline sess"><span>Session best</span><span>${formatTime(r.bestLap)}</span></div>` +
          `<div class="seed">Track seed: ${escapeHtml(info.seed)}</div>`;
      }
    } else {
      this.lastFinishKey = '';
    }
    e.footer.textContent =
      `Seed ${info.seed} · WASD/arrows drive · ${info.mouseLocked ? 'mouse: move steer, LMB gas, RMB brake' : 'click for mouse driving'} · C camera · R reset · P pause · N new track`;
  }
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
}
