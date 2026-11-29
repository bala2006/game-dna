/** DOM HUD over the canvas: marker count, timer, collect prompt, notices, view name and the three cards. */
import type { Device } from './kit/input.js';
import type { Phase } from './sim.js';

const $ = <E extends HTMLElement = HTMLElement>(id: string): E => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`missing #${id}`);
  return el as E;
};

/** m:ss.t */
export function formatTime(seconds: number): string {
  const tenths = Math.floor(seconds * 10), m = Math.floor(tenths / 600), s = Math.floor((tenths % 600) / 10);
  return `${m}:${String(s).padStart(2, '0')}.${tenths % 10}`;
}

export interface HudFrame {
  phase: Phase;
  count: number;
  total: number;
  time: number;
  /** Device label for interact ("E", "X", "USE") when a marker is in reach and play is on; otherwise null. */
  prompt: string | null;
  locked: boolean;
}

export interface Hud {
  readonly promptVisible: boolean;
  setLabels(device: Device, label: (action: string) => string): void;
  notice(text: string): void;
  showView(name: string): void;
  showFinish(seconds: number): void;
  update(frame: HudFrame, dt: number): void;
}

export function createHud({ seed, onResume, onReset, nextSeedHref }: { seed: number; onResume: () => void; onReset: () => void; nextSeedHref: string }): Hud {
  const count = $('count'), timer = $('timer'), view = $('view'), notice = $('notice'), prompt = $('prompt'), hint = $('hint');
  const titleCard = $('titleCard'), pauseCard = $('pauseCard'), finishCard = $('finishCard');
  $('seed').textContent = `valley ${seed}`;
  $('finishSeed').textContent = `Valley seed ${seed}`;
  $<HTMLAnchorElement>('nextSeed').href = nextSeedHref;
  $('resumeBtn').addEventListener('click', onResume);
  $('resetBtn').addEventListener('click', onReset);
  $('againBtn').addEventListener('click', onReset);

  let device: Device = 'keyboard', noticeLeft = 0, viewLeft = 0, promptOn = false, lastPhase: Phase | null = null;
  let labels = (a: string) => a;

  const controlsText = () => device === 'gamepad'
    ? 'Left stick move · right stick look · A jump · LS or RB run · X collect · Y view · Menu pause'
    : device === 'touch'
      ? 'Left thumb moves · drag right side to look · JUMP · RUN · USE collects · VIEW switches camera'
      : 'WASD move · mouse look · Space jump · Shift run · E collect · V view · P pause · R restart';
  const startText = () => device === 'gamepad' ? 'Press A or move to start' : device === 'touch' ? 'Tap to start' : 'Click to start';
  const refreshLabels = () => {
    $('titleControls').textContent = controlsText();
    ($('titleStart').firstElementChild as HTMLElement).textContent = startText();
    $('pauseHint').textContent = `${labels('pause')} to resume · ${device === 'touch' ? 'Restart below' : `${labels('reset')} to restart`}`;
    $('finishHint').textContent = device === 'touch' ? '' : `${labels('reset')} to walk again`;
  };
  refreshLabels();

  return {
    get promptVisible() { return promptOn; },
    setLabels(d, label) {
      device = d;
      labels = label;
      refreshLabels();
    },
    notice(text) {
      notice.textContent = text;
      notice.style.opacity = '1';
      noticeLeft = 2.2;
    },
    showView(name) {
      view.textContent = name;
      view.style.opacity = '1';
      viewLeft = 1.4;
    },
    showFinish(seconds) {
      $('finishTime').textContent = formatTime(seconds);
    },
    update(f, dt) {
      count.innerHTML = `${f.count} / ${f.total}<small>MARKERS</small>`;
      timer.innerHTML = `${formatTime(f.time)}<small>TIME</small>`;
      const on = f.prompt !== null;
      if (on !== promptOn || on) {
        prompt.style.display = on ? 'block' : 'none';
        if (on) prompt.innerHTML = `<kbd>${f.prompt}</kbd>Collect marker`;
        promptOn = on;
      }
      hint.textContent = f.phase === 'playing' && device === 'keyboard' && !f.locked ? 'Click to look around' : '';
      if (f.phase !== lastPhase) {
        titleCard.classList.toggle('on', f.phase === 'ready');
        pauseCard.classList.toggle('on', f.phase === 'paused');
        finishCard.classList.toggle('on', f.phase === 'finished');
        if (f.phase === 'paused') ($('resumeBtn') as HTMLButtonElement).focus({ preventScroll: true });
        if (f.phase === 'finished') ($('againBtn') as HTMLButtonElement).focus({ preventScroll: true });
        lastPhase = f.phase;
      }
      if (f.phase !== 'paused') {
        if (noticeLeft > 0 && (noticeLeft -= dt) <= 0) notice.style.opacity = '0';
        if (viewLeft > 0 && (viewLeft -= dt) <= 0) view.style.opacity = '0';
      }
    },
  };
}
