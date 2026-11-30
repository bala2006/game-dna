/**
 * DOM HUD over the canvas: the lantern count (what state am I in), a prompt at the lantern (what can I do),
 * banners for what happened, a threat line, the title, pause and end cards. Timed elements count render
 * time, never `setTimeout`, so they hold still while paused.
 */
import type { Device } from './kit/input.js';

const CSS = `
html,body{margin:0;height:100%;overflow:hidden;background:#0d0f16;color:#f4ead8;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
canvas{display:block;touch-action:none}
.hud{position:fixed;pointer-events:none;z-index:10;text-shadow:0 1px 4px rgba(0,0,0,.65)}
#hud-lamps{top:calc(16px + env(safe-area-inset-top,0px));left:calc(18px + env(safe-area-inset-left,0px));display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:10px;background:rgba(10,12,20,.42)}
#hud-lamps .label{font-size:12px;letter-spacing:.14em;font-weight:700;opacity:.85}
#hud-lamps .icons{display:flex;gap:6px}
#hud-lamps .lamp{width:14px;height:18px;border-radius:5px 5px 7px 7px;border:2px solid rgba(220,230,255,.55);box-sizing:border-box}
#hud-lamps .lamp.lit{background:#ffb25a;border-color:#ffe2b0;box-shadow:0 0 10px 2px rgba(255,170,80,.75)}
#hud-lamps .count{font-size:18px;font-weight:700;font-variant-numeric:tabular-nums;min-width:44px}
#hud-threat{top:calc(18px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);font-size:16px;font-weight:700;letter-spacing:.08em;padding:6px 14px;border-radius:999px;display:flex;gap:8px;align-items:center;transition:opacity .2s}
#hud-threat.sees{background:rgba(120,10,10,.55);color:#ffd9d2}
#hud-threat.near{background:rgba(20,20,30,.45);color:#e6dccb}
#hud-threat .eye{width:18px;height:10px;border-radius:50%;background:#ff3b2a;box-shadow:0 0 8px #ff3b2a}
#hud-banner{top:13%;left:50%;transform:translateX(-50%);font-size:22px;font-weight:700;text-align:center;max-width:90vw;transition:opacity .25s}
#hud-prompt{transform:translate(-50%,-120%);font-size:16px;font-weight:700;padding:6px 12px;border-radius:8px;background:rgba(12,12,18,.6);white-space:nowrap;border:1px solid rgba(255,210,150,.5)}
#hud-prompt .key{display:inline-block;min-width:22px;padding:1px 6px;margin-right:8px;border-radius:5px;background:#f4ead8;color:#1a1410;text-align:center}
#hud-hint{bottom:calc(18px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);font-size:15px;text-align:center;max-width:min(92vw,760px);opacity:.92;padding:6px 12px;border-radius:8px;background:rgba(10,12,20,.35)}
body.touch #hud-hint{bottom:auto;top:calc(64px + env(safe-area-inset-top,0px))}
#hud-guide{width:0;height:0;border-left:12px solid transparent;border-right:12px solid transparent;border-bottom:22px solid rgba(255,190,110,.85);filter:drop-shadow(0 0 6px rgba(255,170,80,.8))}
#flash{position:fixed;inset:0;pointer-events:none;z-index:9;opacity:0}
.overlay{position:fixed;inset:0;z-index:30;display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px;background:radial-gradient(ellipse at center,rgba(10,10,18,.55),rgba(5,5,10,.86));text-align:center;padding:24px;box-sizing:border-box}
.overlay.on{display:flex}
.overlay h1{margin:0;font-size:clamp(34px,7vw,64px);letter-spacing:.12em;font-weight:800;color:#ffd7a0;text-shadow:0 0 24px rgba(255,150,60,.55)}
.overlay h2{margin:0;font-size:clamp(24px,4.5vw,40px);letter-spacing:.06em}
.overlay p{margin:0;font-size:17px;max-width:560px;line-height:1.45;opacity:.92}
.overlay .row{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.overlay button{font:700 17px system-ui,sans-serif;letter-spacing:.06em;color:#1a1410;background:#f2d7aa;border:0;border-radius:12px;padding:14px 22px;min-width:150px;min-height:52px;cursor:pointer}
.overlay button.ghost{background:rgba(255,255,255,.12);color:#f4ead8;border:1px solid rgba(255,255,255,.35)}
.overlay button:focus-visible{outline:3px solid #ffb25a;outline-offset:3px}
#overlay-end.lost h2{color:#ff9d8f}
#overlay-end.won h2{color:#ffd7a0}
.small{font-size:13px;opacity:.7}
`;

export interface Hud {
  setLanterns(lit: number, total: number): void;
  setThreat(kind: 'sees' | 'near' | null): void;
  banner(text: string, seconds?: number): void;
  prompt(x: number, y: number, key: string, verb: string): void;
  hidePrompt(): void;
  hint(text: string | null): void;
  guide(angle: number | null): void;
  flash(color: string, strength: number): void;
  title(on: boolean, controls: string): void;
  pause(on: boolean, sound: boolean): void;
  end(kind: 'won' | 'lost' | null, detail: string, again: string): void;
  setDevice(device: Device): void;
  update(dt: number): void;
  onButton(id: 'start' | 'resume' | 'restart' | 'again' | 'newVillage' | 'sound', fn: () => void): void;
}

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, html = ''): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (html) e.innerHTML = html;
  return e;
};

export function createHud(total: number): Hud {
  const style = el('style');
  style.textContent = CSS;
  document.head.append(style);
  const lamps = el('div', { id: 'hud-lamps', class: 'hud' });
  const label = el('span', { class: 'label' }, 'LANTERNS'), icons = el('span', { class: 'icons' }), count = el('span', { class: 'count' });
  const lampEls = Array.from({ length: total }, () => icons.appendChild(el('span', { class: 'lamp' })));
  lamps.append(label, icons, count);
  const threat = el('div', { id: 'hud-threat', class: 'hud' });
  const banner = el('div', { id: 'hud-banner', class: 'hud', 'aria-live': 'polite' });
  const prompt = el('div', { id: 'hud-prompt', class: 'hud' });
  const hint = el('div', { id: 'hud-hint', class: 'hud' });
  const guide = el('div', { id: 'hud-guide', class: 'hud' });
  const flash = el('div', { id: 'flash' });
  const titleCard = el('div', { id: 'overlay-title', class: 'overlay' },
    `<h1>LAST LIGHT</h1><p>Dusk is falling on the village. Light all six lanterns before the dead one finds you. It cannot pass through houses, and neither can you.</p><p id="title-controls" class="small"></p><div class="row"><button id="btn-start">Begin</button></div>`);
  const pauseCard = el('div', { id: 'overlay-pause', class: 'overlay' },
    `<h2>Paused</h2><div class="row"><button id="btn-resume">Resume</button><button id="btn-restart" class="ghost">Restart</button><button id="btn-sound" class="ghost">Sound: on</button></div>`);
  const endCard = el('div', { id: 'overlay-end', class: 'overlay' },
    `<h2 id="end-title"></h2><p id="end-detail"></p><div class="row"><button id="btn-again">Play again</button><button id="btn-new" class="ghost">New village</button></div><p id="end-hint" class="small"></p>`);
  document.body.append(lamps, threat, banner, prompt, hint, guide, flash, titleCard, pauseCard, endCard);
  for (const e of [prompt, guide]) e.style.display = 'none';

  let bannerLeft = 0, flashLeft = 0, flashLen = 0, flashPeak = 0;
  const q = <T extends HTMLElement>(sel: string) => document.querySelector(sel) as T;
  const buttons: Record<string, string> = { start: '#btn-start', resume: '#btn-resume', restart: '#btn-restart', again: '#btn-again', newVillage: '#btn-new', sound: '#btn-sound' };

  return {
    setLanterns(lit, n) {
      lampEls.forEach((e, i) => e.classList.toggle('lit', i < lit));
      count.textContent = `${lit} / ${n}`;
    },
    setThreat(kind) {
      threat.className = `hud${kind ? ` ${kind}` : ''}`;
      threat.innerHTML = kind === 'sees' ? '<span class="eye"></span>IT SEES YOU' : kind === 'near' ? 'Something is close…' : '';
      threat.style.opacity = kind ? '1' : '0';
    },
    banner(text, seconds = 2.4) {
      banner.textContent = text;
      banner.style.opacity = '1';
      bannerLeft = seconds;
    },
    prompt(x, y, key, verb) {
      prompt.style.display = 'block';
      prompt.style.left = `${x}px`;
      prompt.style.top = `${y}px`;
      const html = `<span class="key">${key}</span>${verb}`;
      if (prompt.innerHTML !== html) prompt.innerHTML = html;
    },
    hidePrompt() { prompt.style.display = 'none'; },
    hint(text) {
      hint.textContent = text ?? '';
      hint.style.display = text ? 'block' : 'none';
    },
    guide(angle) {
      if (angle === null) { guide.style.display = 'none'; return; }
      const r = Math.min(innerWidth, innerHeight) * 0.36;
      guide.style.display = 'block';
      guide.style.left = `${innerWidth / 2 + Math.sin(angle) * r - 12}px`;
      guide.style.top = `${innerHeight / 2 - Math.cos(angle) * r - 11}px`;
      guide.style.transform = `rotate(${angle}rad)`;
    },
    flash(color, strength) {
      flash.style.background = color;
      flashPeak = Math.min(0.4, strength);
      flashLen = flashLeft = 0.15;
    },
    title(on, controls) {
      titleCard.classList.toggle('on', on);
      q<HTMLElement>('#title-controls').textContent = controls;
      if (on) q<HTMLButtonElement>('#btn-start').focus();
    },
    pause(on, sound) {
      pauseCard.classList.toggle('on', on);
      q<HTMLButtonElement>('#btn-sound').textContent = `Sound: ${sound ? 'on' : 'off'}`;
      if (on) q<HTMLButtonElement>('#btn-resume').focus();
    },
    end(kind, detail, again) {
      endCard.classList.toggle('on', kind !== null);
      endCard.classList.toggle('won', kind === 'won');
      endCard.classList.toggle('lost', kind === 'lost');
      if (!kind) return;
      q<HTMLElement>('#end-title').textContent = kind === 'won' ? 'The village is lit' : 'The dead caught you';
      q<HTMLElement>('#end-detail').textContent = detail;
      q<HTMLElement>('#end-hint').textContent = again;
      q<HTMLButtonElement>('#btn-again').focus();
    },
    setDevice(device) { document.body.classList.toggle('touch', device === 'touch'); },
    update(dt) {
      if (bannerLeft > 0) { bannerLeft -= dt; if (bannerLeft <= 0) banner.style.opacity = '0'; }
      if (flashLeft > 0) { flashLeft = Math.max(0, flashLeft - dt); flash.style.opacity = String(flashPeak * (flashLeft / flashLen)); }
    },
    onButton(id, fn) {
      q<HTMLButtonElement>(buttons[id] ?? '').addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); fn(); });
    },
  };
}
