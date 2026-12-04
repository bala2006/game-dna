import Phaser from 'phaser';
import { makeTextures } from '../game/textures';
import { audio } from '../game/audio';
import { LEVELS } from '../game/levels';
import { loadSave, writeSave, formatTime } from '../game/save';
import { W, H, text, backdrop, button, menuNav, goTo, fadeIn, ambientParticles, TITLE_FONT, type Button } from './ui';

export class BootScene extends Phaser.Scene {
  constructor() { super('boot'); }
  create(): void {
    makeTextures(this);
    audio.setMuted(loadSave().muted);
    const unlock = () => audio.unlock();
    this.input.keyboard?.once('keydown', unlock);
    this.input.once('pointerdown', unlock);
    window.addEventListener('keydown', unlock, { once: true });
    window.addEventListener('pointerdown', unlock, { once: true });
    audio.startMusic();
    this.scene.start('menu');
  }
}

export class MenuScene extends Phaser.Scene {
  private bg!: { update: (t: number) => void };
  private jack!: Phaser.GameObjects.Image;
  private jackG = 1;
  private jackDir = 1;
  private nextFlip = 0;
  private letters: Phaser.GameObjects.Text[] = [];

  constructor() { super('menu'); }

  create(): void {
    fadeIn(this);
    this.bg = backdrop(this);
    ambientParticles(this);
    this.add.image(W / 2, H / 2, 'vignette').setDisplaySize(W, H).setDepth(50);

    // Title: letters bob and periodically flip like gravity.
    const title = 'GRAVITY FLIP';
    this.letters = [];
    const spacing = 50;
    const x0 = W / 2 - ((title.length - 1) * spacing) / 2;
    [...title].forEach((ch, i) => {
      const t = text(this, x0 + i * spacing, 120, ch, 68, '#ff9a3c', TITLE_FONT).setStroke('#2a0f4a', 10).setShadow(0, 6, '#000', 8, true, true);
      t.setData('i', i);
      this.letters.push(t);
    });
    this.time.addEvent({ delay: 3200, loop: true, callback: () => this.flipTitle() });
    text(this, W / 2, 188, 'A Halloween puzzle-platformer about falling up', 18, '#c9b6e8');

    const save = loadSave();
    const allDone = !!save.best[LEVELS.length - 1];
    const firstUnbeaten = Math.min(save.unlocked, LEVELS.length - 1);
    const buttons: Button[] = [
      button(this, W / 2, 268, save.unlocked > 0 || allDone ? 'Continue' : 'Play', () => goTo(this, 'game', { level: firstUnbeaten })),
      button(this, W / 2, 328, 'Select Level', () => goTo(this, 'levels')),
      button(this, W / 2, 388, `Sound: ${audio.muted ? 'Off' : 'On'}`, () => {
        audio.setMuted(!audio.muted);
        const d = loadSave(); d.muted = audio.muted; writeSave(d);
        buttons[2].label.setText(`Sound: ${audio.muted ? 'Off' : 'On'}`);
      }),
    ];
    const nav = menuNav(this, buttons);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => nav.destroy());

    text(this, W / 2, H - 34, '← →  move     SPACE / ↑  flip gravity     R  restart     ESC  pause     M  mute', 15, '#9b88bd');
    if (allDone) text(this, W / 2, 440, '★ Dawn has broken. Thanks for playing! ★', 16, '#ffd36b');

    // A tiny Jack running back and forth, flipping between two rails.
    this.add.rectangle(W / 2, 468, 600, 4, 0x6b3fa0, 0.6).setOrigin(0.5);
    this.add.rectangle(W / 2, 228, 600, 4, 0x6b3fa0, 0.0);
    this.jack = this.add.image(W / 2 - 280, 466, 'jack_run1').setOrigin(0.5, 1);
    this.jackG = 1; this.jackDir = 1; this.nextFlip = 1500;
  }

  private flipTitle(): void {
    this.letters.forEach((l, i) => {
      this.tweens.add({ targets: l, scaleY: -1, duration: 260, delay: i * 45, ease: 'Sine.inOut', yoyo: true, hold: 500 });
    });
  }

  update(time: number, delta: number): void {
    this.bg.update(time);
    this.letters.forEach((l, i) => { l.y = 120 + Math.sin(time / 500 + i * 0.5) * 6; });
    const j = this.jack;
    j.x += this.jackDir * delta * 0.12;
    if (j.x > W / 2 + 280) this.jackDir = -1;
    if (j.x < W / 2 - 280) this.jackDir = 1;
    j.setFlipX(this.jackDir < 0);
    j.setTexture(Math.floor(time / 110) % 2 ? 'jack_run1' : 'jack_run2');
    this.nextFlip -= delta;
    if (this.nextFlip <= 0) {
      this.nextFlip = 2200 + Math.random() * 1500;
      this.jackG = -this.jackG as 1 | -1;
      this.tweens.add({ targets: j, y: this.jackG === 1 ? 466 : 470, scaleY: this.jackG, duration: 420, ease: 'Quad.inOut' });
    }
  }
}

export class LevelSelectScene extends Phaser.Scene {
  private bg!: { update: (t: number) => void };
  constructor() { super('levels'); }

  create(): void {
    fadeIn(this);
    this.bg = backdrop(this);
    ambientParticles(this);
    this.add.image(W / 2, H / 2, 'vignette').setDisplaySize(W, H).setDepth(50);
    text(this, W / 2, 70, 'Choose Your Haunt', 44, '#ff9a3c', TITLE_FONT).setStroke('#2a0f4a', 8);
    const save = loadSave();
    const cards: Button[] = [];
    const cw = 168, gap = 14;
    const x0 = W / 2 - ((LEVELS.length - 1) * (cw + gap)) / 2;
    LEVELS.forEach((lv, i) => {
      const locked = i > save.unlocked;
      const x = x0 + i * (cw + gap), y = 270;
      const b = button(this, x, y, '', () => {
        if (locked) { this.cameras.main.shake(120, 0.004); return; }
        goTo(this, 'game', { level: i });
      }, cw, 240);
      b.label.setText(`${i + 1}`).setFontSize(52).setY(-62).setFontFamily(TITLE_FONT);
      const name = text(this, 0, 0, lv.name, 17, locked ? '#7a6a90' : '#f3ead6').setWordWrapWidth(cw - 20);
      b.box.add(name);
      if (locked) {
        b.label.setAlpha(0.3);
        b.box.add(this.add.image(0, 56, 'lock'));
      } else {
        const rec = save.best[i];
        for (let c = 0; c < 3; c++) {
          b.box.add(this.add.image(-36 + c * 36, 52, 'candy').setAlpha(rec && rec.candies > c ? 1 : 0.18));
        }
        b.box.add(text(this, 0, 88, rec ? `Best ${formatTime(rec.time)}` : 'Not yet escaped', 14, rec ? '#ffd36b' : '#9b88bd'));
      }
      cards.push(b);
    });
    const back = button(this, W / 2, 470, 'Back', () => goTo(this, 'menu'), 200, 44);
    const nav = menuNav(this, [...cards, back], true, Math.min(save.unlocked, LEVELS.length - 1));
    const esc = () => goTo(this, 'menu');
    this.input.keyboard!.on('keydown-ESC', esc);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { nav.destroy(); this.input.keyboard!.off('keydown-ESC', esc); });
    const total = Object.values(save.best).reduce((n, r) => n + r.candies, 0);
    text(this, W / 2, 128, `Candies collected: ${total} / ${LEVELS.length * 3}`, 17, '#c9b6e8');
  }

  update(time: number): void { this.bg.update(time); }
}

export class EndScene extends Phaser.Scene {
  private bg!: { update: (t: number) => void };
  constructor() { super('end'); }

  create(): void {
    fadeIn(this);
    this.bg = backdrop(this);
    ambientParticles(this);
    this.add.image(W / 2, H / 2, 'vignette').setDisplaySize(W, H).setDepth(50);
    const save = loadSave();
    const recs = Object.values(save.best);
    const candies = recs.reduce((n, r) => n + r.candies, 0);
    const time = recs.reduce((n, r) => n + r.time, 0);
    text(this, W / 2, 110, 'Dawn Breaks', 64, '#ffd36b', TITLE_FONT).setStroke('#2a0f4a', 10);
    text(this, W / 2, 180, 'Jack escaped the Witching Hour.', 22, '#f3ead6');
    text(this, W / 2, 240, `Candies  ${candies} / ${LEVELS.length * 3}`, 24, '#ff9a3c');
    text(this, W / 2, 278, `Best times total  ${formatTime(time)}`, 20, '#c9b6e8');
    if (candies === LEVELS.length * 3) text(this, W / 2, 316, '★ Every candy found. A true Pumpkin King! ★', 18, '#7dff6a');
    const b = [button(this, W / 2, 390, 'Level Select', () => goTo(this, 'levels')), button(this, W / 2, 450, 'Main Menu', () => goTo(this, 'menu'))];
    const nav = menuNav(this, b);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => nav.destroy());
    this.add.particles(W / 2, -10, 'candy', {
      x: { min: -W / 2, max: W / 2 }, lifespan: 5000, speedY: { min: 60, max: 120 }, rotate: { min: 0, max: 360 },
      scale: { min: 0.6, max: 1 }, frequency: 220, alpha: { start: 1, end: 0.2 },
    }).setDepth(-80);
  }

  update(time: number): void { this.bg.update(time); }
}
