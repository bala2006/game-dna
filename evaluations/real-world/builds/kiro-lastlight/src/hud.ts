// Minimal DOM HUD: lantern progress, a "light this" prompt, the end-game
// banner and a one-line controls hint. Kept as plain DOM over the canvas.

import type { Phase } from './types';

export class Hud {
  private root: HTMLDivElement;
  private counter: HTMLDivElement;
  private prompt: HTMLDivElement;
  private banner: HTMLDivElement;
  private hint: HTMLDivElement;

  constructor(isTouch: boolean) {
    const style = document.createElement('style');
    style.textContent = HUD_CSS;
    document.head.appendChild(style);

    this.root = document.createElement('div');
    this.root.id = 'hud';

    this.counter = document.createElement('div');
    this.counter.id = 'hud-counter';

    this.prompt = document.createElement('div');
    this.prompt.id = 'hud-prompt';
    this.prompt.textContent = isTouch ? 'Tap USE to light' : 'Press E to light';
    this.prompt.style.display = 'none';

    this.banner = document.createElement('div');
    this.banner.id = 'hud-banner';
    this.banner.style.display = 'none';

    this.hint = document.createElement('div');
    this.hint.id = 'hud-hint';
    this.hint.textContent = isTouch
      ? 'Left stick: move · Drag: look · JUMP / USE · Light all 6 lanterns'
      : 'WASD move · Mouse look · Space jump · E use · R restart · Light all 6 lanterns';

    this.root.append(this.counter, this.prompt, this.banner, this.hint);
    document.body.appendChild(this.root);
    this.setLanterns(0, 6);
  }

  setLanterns(lit: number, total: number): void {
    this.counter.textContent = `\u{1F3EE} ${lit} / ${total}`;
  }

  setPrompt(show: boolean): void {
    this.prompt.style.display = show ? 'block' : 'none';
  }

  setPhase(phase: Phase): void {
    if (phase === 'playing') {
      this.banner.style.display = 'none';
      return;
    }
    this.banner.style.display = 'flex';
    if (phase === 'won') {
      this.banner.className = 'won';
      this.banner.innerHTML =
        '<div class="big">THE LIGHTS ARE ON</div><div class="sub">You survived the dusk — press R to play again</div>';
    } else {
      this.banner.className = 'lost';
      this.banner.innerHTML =
        '<div class="big">THE DARK TOOK YOU</div><div class="sub">Press R to try again</div>';
    }
  }
}

const HUD_CSS = `
#hud { position: fixed; inset: 0; pointer-events: none; z-index: 10;
  font-family: system-ui, "Segoe UI", sans-serif; color: #f4f0e6; }
#hud-counter { position: absolute; top: 16px; left: 18px; font-size: 26px;
  font-weight: 700; text-shadow: 0 2px 6px rgba(0,0,0,0.8); }
#hud-prompt { position: absolute; left: 50%; bottom: 22%; transform: translateX(-50%);
  background: rgba(15,18,30,0.6); padding: 8px 16px; border-radius: 8px;
  font-size: 18px; border: 1px solid rgba(255,178,77,0.6); }
#hud-hint { position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%);
  font-size: 13px; opacity: 0.75; text-align: center; text-shadow: 0 1px 3px #000;
  max-width: 94%; }
#hud-banner { position: absolute; inset: 0; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 10px; text-align: center;
  background: rgba(6,8,16,0.55); }
#hud-banner .big { font-size: clamp(30px, 7vw, 68px); font-weight: 800; letter-spacing: 2px; }
#hud-banner .sub { font-size: clamp(14px, 2.4vw, 22px); opacity: 0.9; }
#hud-banner.won .big { color: #ffd27a; text-shadow: 0 0 22px rgba(255,178,77,0.8); }
#hud-banner.lost .big { color: #e06a5a; text-shadow: 0 0 22px rgba(224,60,60,0.7); }
`;
