import Phaser from 'phaser';
import { Sim, TILE, type SimInput, type SimEvent } from '../game/sim';
import { LEVELS } from '../game/levels';
import { audio } from '../game/audio';
import { recordLevel, loadSave, writeSave, formatTime } from '../game/save';
import { W, H, text, backdrop, button, menuNav, goTo, fadeIn, TITLE_FONT, type Button } from './ui';

const STEP_MS = 1000 / 60;
const SPIKE_ROT = { up: 0, down: Math.PI, left: -Math.PI / 2, right: Math.PI / 2 } as const;

interface GameData { level?: number; script?: SimInput[]; fast?: number }

export class GameScene extends Phaser.Scene {
  sim!: Sim;
  levelIndex = 0;
  private acc = 0;
  private flipQueued = false;
  private paused = false;
  private finished = false;
  private script: SimInput[] | null = null;
  private scriptIdx = 0;
  private fast = 1;

  private bg!: { update: (t: number) => void };
  private player!: Phaser.GameObjects.Image;
  private gVis = 1;
  private squash = { x: 1, y: 1 };
  private prev = { x: 0, y: 0 };
  private prevMovers: number[] = [];
  private platforms: Phaser.GameObjects.TileSprite[] = [];
  private bats: Phaser.GameObjects.Image[] = [];
  private candies: Phaser.GameObjects.Image[] = [];
  private candyGlows: Phaser.GameObjects.Image[] = [];
  private lanterns: Phaser.GameObjects.Image[] = [];
  private orbs: Phaser.GameObjects.Image[] = [];
  private trail!: Phaser.GameObjects.Particles.ParticleEmitter;
  private dustDown!: Phaser.GameObjects.Particles.ParticleEmitter;
  private dustUp!: Phaser.GameObjects.Particles.ParticleEmitter;
  private burst!: Phaser.GameObjects.Particles.ParticleEmitter;
  private chunks!: Phaser.GameObjects.Particles.ParticleEmitter;
  private hudCandies: Phaser.GameObjects.Image[] = [];
  private hudDeaths!: Phaser.GameObjects.Text;
  private hudTime!: Phaser.GameObjects.Text;
  private hudGrav!: Phaser.GameObjects.Text;
  private overlay: Phaser.GameObjects.GameObject[] = [];
  private overlayNav: { destroy: () => void } | null = null;
  private keys!: Record<'left' | 'right' | 'a' | 'd', Phaser.Input.Keyboard.Key>;
  private touch = { left: false, right: false };
  private padFlipHeld = false;
  private camX = 0;

  constructor() { super('game'); }

  init(data: GameData): void {
    this.levelIndex = Phaser.Math.Clamp(data.level ?? 0, 0, LEVELS.length - 1);
    this.script = data.script ?? null;
    this.scriptIdx = 0;
    this.fast = data.fast ?? 1;
    // Per-run state lives here because scene.restart reuses this instance.
    this.acc = 0; this.flipQueued = false; this.paused = false; this.finished = false;
    this.gVis = 1; this.squash = { x: 1, y: 1 };
    this.platforms = []; this.bats = []; this.candies = []; this.candyGlows = []; this.lanterns = []; this.orbs = [];
    this.hudCandies = []; this.overlay = []; this.overlayNav = null; this.touch = { left: false, right: false };
    this.padFlipHeld = false;
  }

  create(): void {
    fadeIn(this);
    const level = LEVELS[this.levelIndex];
    const sim = (this.sim = new Sim(level));
    this.cameras.main.setBounds(0, 0, sim.width, sim.height);
    this.bg = backdrop(this, sim.width);

    this.buildStatic();
    this.buildObjects();
    this.buildPlayer();
    this.buildHud();
    this.add.image(W / 2, H / 2, 'vignette').setDisplaySize(W, H).setScrollFactor(0).setDepth(90);
    this.bindInput();
    this.titleCard();

    this.camX = Phaser.Math.Clamp(sim.p.x - W / 2, 0, Math.max(0, sim.width - W));
    this.cameras.main.scrollX = this.camX;
    this.snapshotPrev();
  }

  // ---------- construction ----------

  private buildStatic(): void {
    const sim = this.sim;
    const rt = this.add.renderTexture(0, 0, sim.width, sim.height).setOrigin(0).setDepth(0);
    const stamp = this.make.image({ key: 'brick0', add: false });
    const shade = this.make.graphics({}, false);
    const seed = (c: number, r: number) => ((c * 73856093) ^ (r * 19349663) ^ (this.levelIndex * 83492791)) >>> 0;
    const ch = (c: number, r: number) => (r >= 0 && r < sim.rows && c >= 0 && c < sim.cols ? sim.level.map[r][c] : '#');
    const air = (c: number, r: number) => !sim.isSolid(c, r);
    for (let r = 0; r < sim.rows; r++) {
      for (let c = 0; c < sim.cols; c++) {
        if (!sim.isSolid(c, r)) continue;
        const x = c * TILE, y = r * TILE;
        rt.draw(`brick${seed(c, r) % 4}`, x, y);
        const exposed = air(c, r - 1) || air(c, r + 1) || air(c - 1, r) || air(c + 1, r);
        if (!exposed) { shade.clear(); shade.fillStyle(0x07030d, 0.45); shade.fillRect(0, 0, TILE, TILE); rt.draw(shade, x, y); }
        const edge = (rot: number, fx: number, fy: number) => {
          stamp.setTexture('edge').setOrigin(0.5).setRotation(rot).setPosition(x + 16 + fx, y + 16 + fy);
          rt.draw(stamp);
        };
        if (air(c, r - 1) && r > 0) edge(0, 0, -12);
        if (air(c, r + 1) && r < sim.rows - 1) edge(Math.PI, 0, 12);
        if (air(c - 1, r)) edge(-Math.PI / 2, -12, 0);
        if (air(c + 1, r)) edge(Math.PI / 2, 12, 0);
      }
    }
    // Decorations: candles and tombstones on floors, cobwebs in corners.
    for (let r = 1; r < sim.rows - 1; r++) {
      for (let c = 1; c < sim.cols - 1; c++) {
        if (ch(c, r) !== '.') continue;
        const s = seed(c, r) % 100;
        if (sim.isSolid(c, r + 1) && ch(c - 1, r) !== 'E' && ch(c + 1, r) !== 'E') {
          if (s < 7) { stamp.setTexture('tomb').setRotation(0).setOrigin(0.5, 1).setAlpha(0.7).setPosition(c * TILE + 16, (r + 1) * TILE); rt.draw(stamp); }
          else if (s < 13) { stamp.setTexture('candle').setRotation(0).setOrigin(0.5, 1).setAlpha(0.9).setPosition(c * TILE + 16, (r + 1) * TILE); rt.draw(stamp); }
        }
        if (sim.isSolid(c, r - 1) && sim.isSolid(c - 1, r)) { stamp.setTexture('cobweb').setRotation(0).setOrigin(0).setAlpha(1).setPosition(c * TILE, r * TILE); rt.draw(stamp); }
        if (sim.isSolid(c, r - 1) && sim.isSolid(c + 1, r)) { stamp.setTexture('cobweb').setRotation(Math.PI / 2).setOrigin(0).setAlpha(1).setPosition((c + 1) * TILE, r * TILE); rt.draw(stamp); }
        stamp.setAlpha(1);
      }
    }
    for (const s of sim.spikes) {
      stamp.setTexture('spike').setOrigin(0.5).setAlpha(1).setRotation(SPIKE_ROT[s.dir]).setPosition(s.col * TILE + 16, s.row * TILE + 16);
      rt.draw(stamp);
    }
    stamp.destroy(); shade.destroy();
    for (const h of sim.level.hints ?? []) {
      const t = text(this, h.x * TILE, h.y * TILE, h.text, 16, '#e7d6ff').setDepth(5).setAlpha(0.85).setShadow(0, 2, '#000', 4, true, true);
      this.tweens.add({ targets: t, alpha: 0.45, duration: 1400, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    }
  }

  private buildObjects(): void {
    const sim = this.sim;
    const ex = sim.exit;
    const door = this.add.image(ex.col * TILE + 16, ex.g === 1 ? (ex.row + 1) * TILE : ex.row * TILE, 'door').setOrigin(0.5, 1).setDepth(4);
    if (ex.g === -1) door.setFlipY(true).setOrigin(0.5, 0);
    this.add.particles(ex.col * TILE + 16, ex.row * TILE + 16 - ex.g * 8, 'dot', {
      lifespan: 1200, speed: { min: 8, max: 26 }, scale: { start: 0.5, end: 0 }, alpha: { start: 0.9, end: 0 },
      tint: [0xa46cff, 0xf2d9ff], blendMode: 'ADD', frequency: 70, gravityY: -40 * ex.g, emitZone: { type: 'random', source: new Phaser.Geom.Circle(0, 0, 12), quantity: 1 } as Phaser.Types.GameObjects.Particles.EmitZoneData,
    }).setDepth(5);

    for (const k of sim.checkpoints) {
      const img = this.add.image(k.col * TILE + 16, k.g === 1 ? (k.row + 1) * TILE : k.row * TILE, 'lantern_off').setOrigin(0.5, k.g === 1 ? 1 : 0).setFlipY(k.g === -1).setDepth(4);
      this.lanterns.push(img);
    }
    sim.candies.forEach((c, i) => {
      const glow = this.add.image(c.x, c.y, 'dot').setScale(2.6).setTint(0xff7a1a).setAlpha(0.4).setBlendMode(Phaser.BlendModes.ADD).setDepth(6);
      const img = this.add.image(c.x, c.y, 'candy').setDepth(7);
      this.tweens.add({ targets: [img, glow], y: c.y - 4, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.inOut', delay: i * 200 });
      this.tweens.add({ targets: img, angle: { from: -10, to: 10 }, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
      this.candies.push(img); this.candyGlows.push(glow);
    });
    for (const o of sim.orbs) {
      const img = this.add.image(o.x, o.y, 'orb').setDepth(7).setBlendMode(Phaser.BlendModes.ADD);
      this.orbs.push(img);
    }
    for (const p of sim.platforms) {
      const ts = this.add.tileSprite(p.x, p.y, p.w, p.h, 'plank').setOrigin(0).setDepth(8);
      this.platforms.push(ts);
    }
    for (const b of sim.bats) this.bats.push(this.add.image(b.x, b.y, 'bat0').setDepth(9));
  }

  private buildPlayer(): void {
    const p = this.sim.p;
    this.trail = this.add.particles(0, 0, 'dot', {
      lifespan: 420, speed: { min: 0, max: 12 }, scale: { start: 0.7, end: 0 }, alpha: { start: 0.55, end: 0 },
      tint: [0xa46cff, 0xff7a1a], blendMode: 'ADD', frequency: 22, emitting: false,
    }).setDepth(9);
    const dust = (g: number) => this.add.particles(0, 0, 'dot', {
      lifespan: 380, speed: { min: 20, max: 70 }, angle: g === 1 ? { min: 200, max: 340 } : { min: 20, max: 160 }, gravityY: 60 * g,
      scale: { start: 0.45, end: 0 }, alpha: { start: 0.6, end: 0 }, tint: 0xc9b6e8, emitting: false,
    }).setDepth(9);
    this.dustDown = dust(1);
    this.dustUp = dust(-1);
    this.burst = this.add.particles(0, 0, 'dot', {
      lifespan: 600, speed: { min: 60, max: 220 }, scale: { start: 0.7, end: 0 }, alpha: { start: 1, end: 0 },
      blendMode: 'ADD', emitting: false,
    }).setDepth(12);
    this.chunks = this.add.particles(0, 0, 'chunk', {
      lifespan: 900, speed: { min: 80, max: 260 }, rotate: { min: 0, max: 360 }, gravityY: 500, scale: { start: 1.2, end: 0.4 },
      emitting: false,
    }).setDepth(12);
    this.player = this.add.image(p.x + p.w / 2, p.y + p.h / 2, 'jack_idle').setOrigin(0.5, 21 / 34).setDepth(10);
    this.gVis = p.g;
  }

  private buildHud(): void {
    // Slim bars that cover only the top stone row, so the ceiling lane stays visible.
    const g = this.add.graphics().setScrollFactor(0).setDepth(100);
    g.fillStyle(0x0b0614, 0.78); g.fillRoundedRect(6, 2, 420, 28, 9); g.fillRoundedRect(W - 196, 2, 190, 28, 9);
    g.lineStyle(1.5, 0x6b3fa0, 0.9); g.strokeRoundedRect(6, 2, 420, 28, 9); g.strokeRoundedRect(W - 196, 2, 190, 28, 9);
    const lv = LEVELS[this.levelIndex];
    this.add.text(18, 6, `${this.levelIndex + 1} · ${lv.name}`, { fontFamily: TITLE_FONT, fontSize: '17px', color: '#ff9a3c', resolution: 2 }).setScrollFactor(0).setDepth(101);
    for (let i = 0; i < this.sim.candies.length; i++) {
      this.hudCandies.push(this.add.image(262 + i * 28, 16, 'candy').setScale(0.85).setScrollFactor(0).setDepth(101).setAlpha(0.2));
    }
    this.add.image(364, 16, 'skull').setScrollFactor(0).setDepth(101);
    this.hudDeaths = this.add.text(378, 6, '0', { fontFamily: 'monospace', fontSize: '17px', color: '#e8e0cc', resolution: 2 }).setScrollFactor(0).setDepth(101);
    this.hudTime = this.add.text(W - 184, 5, '0:00.00', { fontFamily: 'monospace', fontSize: '19px', color: '#e8e0cc', resolution: 2 }).setScrollFactor(0).setDepth(101);
    this.hudGrav = text(this, W - 26, 16, '▼', 20, '#7dff6a').setScrollFactor(0).setDepth(101);
  }
  private titleCard(): void {
    const lv = LEVELS[this.levelIndex];
    const a = text(this, W / 2, H / 2 - 40, `Level ${this.levelIndex + 1}`, 22, '#c9b6e8').setScrollFactor(0).setDepth(120);
    const b = text(this, W / 2, H / 2, lv.name, 52, '#ff9a3c', TITLE_FONT).setStroke('#2a0f4a', 10).setScrollFactor(0).setDepth(120);
    const c = text(this, W / 2, H / 2 + 46, lv.subtitle, 20, '#f3ead6').setScrollFactor(0).setDepth(120);
    const d = text(this, W / 2, H / 2 + 80, 'ESC pause  ·  R restart  ·  M mute', 14, '#9b88bd').setScrollFactor(0).setDepth(120);
    for (const [i, t] of [a, b, c, d].entries()) {
      t.setAlpha(0).setY(t.y + 14);
      this.tweens.add({ targets: t, alpha: 1, y: t.y - 14, duration: 420, delay: 120 + i * 90, ease: 'Cubic.out' });
      this.tweens.add({ targets: t, alpha: 0, duration: 500, delay: 2000 + i * 60, onComplete: () => t.destroy() });
    }
  }

  private bindInput(): void {
    const kb = this.input.keyboard!;
    const K = Phaser.Input.Keyboard.KeyCodes;
    this.keys = { left: kb.addKey(K.LEFT), right: kb.addKey(K.RIGHT), a: kb.addKey(K.A), d: kb.addKey(K.D) };
    const flip = (e: KeyboardEvent) => { if (!e.repeat && !this.paused && !this.finished) this.flipQueued = true; };
    for (const k of ['SPACE', 'UP', 'W', 'DOWN', 'S']) kb.on(`keydown-${k}`, flip);
    kb.on('keydown-ESC', () => this.togglePause());
    kb.on('keydown-P', () => this.togglePause());
    kb.on('keydown-R', () => { if (!this.finished) this.restartLevel(); });
    kb.on('keydown-M', () => { audio.setMuted(!audio.muted); const d = loadSave(); d.muted = audio.muted; writeSave(d); });
    kb.addCapture([K.SPACE, K.UP, K.DOWN, K.LEFT, K.RIGHT]);

    if (this.sys.game.device.input.touch) {
      this.input.addPointer(2);
      const mk = (x: number, label: string, down: () => void, up: () => void) => {
        const c = this.add.circle(x, H - 64, 40, 0x1d0f33, 0.55).setStrokeStyle(2, 0xa46cff, 0.7).setScrollFactor(0).setDepth(110).setInteractive();
        text(this, x, H - 64, label, 30, '#f3ead6').setScrollFactor(0).setDepth(111);
        c.on('pointerdown', down).on('pointerup', up).on('pointerout', up);
      };
      mk(70, '◀', () => (this.touch.left = true), () => (this.touch.left = false));
      mk(170, '▶', () => (this.touch.right = true), () => (this.touch.right = false));
      mk(W - 80, '⇅', () => { if (!this.paused) this.flipQueued = true; }, () => undefined);
    }
  }

  // ---------- flow ----------

  private restartLevel(): void {
    goTo(this, 'game', { level: this.levelIndex });
  }

  private togglePause(): void {
    if (this.finished) return;
    this.paused = !this.paused;
    if (this.paused) {
      this.showOverlay('Paused', [
        ['Resume', () => this.togglePause()],
        ['Restart Level', () => this.restartLevel()],
        ['Level Select', () => goTo(this, 'levels')],
        ['Main Menu', () => goTo(this, 'menu')],
      ]);
    } else this.clearOverlay();
  }

  private clearOverlay(): void {
    this.overlayNav?.destroy(); this.overlayNav = null;
    for (const o of this.overlay) o.destroy();
    this.overlay = [];
  }

  private showOverlay(title: string, items: [string, () => void][], extra?: (y: number) => number): void {
    this.clearOverlay();
    const dim = this.add.rectangle(0, 0, W, H, 0x07030d, 0.72).setOrigin(0).setScrollFactor(0).setDepth(200).setInteractive();
    const t = text(this, W / 2, 110, title, 50, '#ff9a3c', TITLE_FONT).setStroke('#2a0f4a', 10).setScrollFactor(0).setDepth(201);
    this.overlay.push(dim, t);
    let y = 200;
    if (extra) y = extra(y);
    const btns: Button[] = items.map(([label, fn], i) => {
      const b = button(this, W / 2, y + i * 58, label, fn);
      b.box.setDepth(202);
      this.overlay.push(b.box);
      return b;
    });
    this.overlayNav = menuNav(this, btns);
    dim.setAlpha(0); this.tweens.add({ targets: dim, alpha: 1, duration: 200 });
  }

  private onWin(): void {
    this.finished = true;
    const sim = this.sim;
    const candies = sim.candiesTaken();
    const prev = loadSave().best[this.levelIndex];
    const time = sim.tick;
    const save = recordLevel(this.levelIndex, { candies, time, deaths: sim.deaths }, LEVELS.length);
    void save;
    const newBest = !prev || time < prev.time;
    const last = this.levelIndex === LEVELS.length - 1;
    this.time.delayedCall(900, () => {
      this.showOverlay('Escaped!', [
        [last ? 'See the Dawn' : 'Next Level', () => (last ? goTo(this, 'end') : goTo(this, 'game', { level: this.levelIndex + 1 }))],
        ['Retry', () => this.restartLevel()],
        ['Level Select', () => goTo(this, 'levels')],
      ], (y) => {
        for (let i = 0; i < sim.candies.length; i++) {
          const img = this.add.image(W / 2 - 60 + i * 60, y - 14, 'candy').setScale(0).setScrollFactor(0).setDepth(203).setAlpha(i < candies ? 1 : 0.2);
          this.tweens.add({ targets: img, scale: 2, duration: 380, delay: 150 + i * 160, ease: 'Back.out', onStart: () => { if (i < candies) audio.play('candy'); } });
          this.overlay.push(img);
        }
        const info = text(this, W / 2, y + 40, `Time ${formatTime(time)}${newBest ? '  ★ best' : ''}     Deaths ${sim.deaths}`, 20, '#f3ead6').setScrollFactor(0).setDepth(203);
        this.overlay.push(info);
        return y + 100;
      });
    });
  }

  // ---------- simulation ----------

  private snapshotPrev(): void {
    const s = this.sim;
    this.prev.x = s.p.x; this.prev.y = s.p.y;
    const m = this.prevMovers; m.length = 0;
    for (const p of s.platforms) m.push(p.x, p.y);
    for (const b of s.bats) m.push(b.x, b.y);
  }

  private readInput(): SimInput {
    if (this.script) {
      const inp = this.script[this.scriptIdx++] ?? { left: false, right: false, flip: false };
      return inp;
    }
    let left = this.keys.left.isDown || this.keys.a.isDown || this.touch.left;
    let right = this.keys.right.isDown || this.keys.d.isDown || this.touch.right;
    const pad = this.input.gamepad?.pad1;
    if (pad) {
      left = left || pad.left || pad.leftStick.x < -0.4;
      right = right || pad.right || pad.leftStick.x > 0.4;
      const held = pad.A || pad.B || pad.up;
      if (held && !this.padFlipHeld) this.flipQueued = true;
      this.padFlipHeld = held;
    }
    const flip = this.flipQueued;
    this.flipQueued = false;
    return { left, right, flip };
  }

  private stepSim(): void {
    this.snapshotPrev();
    this.sim.step(this.readInput());
    for (const e of this.sim.drainEvents()) this.onEvent(e);
  }

  private onEvent(e: SimEvent): void {
    const sim = this.sim;
    switch (e.type) {
      case 'flip': {
        audio.play(e.g === -1 ? 'flip' : 'flipDown');
        this.burst.setParticleTint(0xa46cff);
        this.burst.explode(10, e.x, e.y);
        this.squash = { x: 0.75, y: 1.3 };
        this.hudGrav.setText(e.g === 1 ? '▼' : '▲').setColor(e.g === 1 ? '#7dff6a' : '#ff9a3c');
        this.tweens.add({ targets: this.hudGrav, scale: { from: 1.6, to: 1 }, duration: 250, ease: 'Back.out' });
        break;
      }
      case 'land': {
        const v = e.v ?? 0;
        if (v > 2) {
          audio.play('land', v / 8);
          this.squash = { x: 1 + v * 0.045, y: 1 - v * 0.04 };
          const fy = e.g === 1 ? sim.p.y + sim.p.h : sim.p.y;
          (e.g === 1 ? this.dustDown : this.dustUp).explode(Math.round(4 + v), e.x, fy);
          if (v > 7) this.cameras.main.shake(70, 0.0025);
        }
        break;
      }
      case 'candy': {
        const i = e.v ?? 0;
        audio.play('candy');
        const c = sim.candies[i];
        this.burst.setParticleTint(0xffd36b);
        this.burst.explode(20, c.x, c.y);
        this.tweens.killTweensOf([this.candies[i], this.candyGlows[i]]);
        this.tweens.add({ targets: [this.candies[i], this.candyGlows[i]], scale: 0, alpha: 0, duration: 220 });
        const pop = text(this, c.x, c.y - 10, '+1', 20, '#ffd36b').setDepth(30).setStroke('#2a0f4a', 4);
        this.tweens.add({ targets: pop, y: c.y - 50, alpha: 0, duration: 800, ease: 'Cubic.out', onComplete: () => pop.destroy() });
        const n = sim.candiesTaken() - 1;
        const icon = this.hudCandies[n];
        if (icon) { icon.setAlpha(1); this.tweens.add({ targets: icon, scale: { from: 2, to: 1 }, duration: 350, ease: 'Back.out' }); }
        break;
      }
      case 'checkpoint': {
        const i = e.v ?? 0;
        audio.play('checkpoint');
        this.lanterns.forEach((l, k) => l.setTexture(k === i ? 'lantern_on' : 'lantern_off'));
        const k = sim.checkpoints[i];
        this.burst.setParticleTint(0xff9a3c);
        this.burst.explode(18, k.x, k.y);
        this.tweens.add({ targets: this.lanterns[i], scaleX: { from: 1.4, to: 1 }, duration: 400, ease: 'Back.out' });
        const t = text(this, k.x, k.y + (k.g === 1 ? -44 : 44), 'Checkpoint', 16, '#ffd36b').setDepth(30).setStroke('#2a0f4a', 4);
        this.tweens.add({ targets: t, y: t.y - 20 * k.g, alpha: 0, duration: 1200, delay: 300, onComplete: () => t.destroy() });
        break;
      }
      case 'orb':
        audio.play('orb');
        this.burst.setParticleTint(0x8ff7ff);
        this.burst.explode(16, e.x, e.y);
        break;
      case 'death':
        audio.play('death');
        this.chunks.explode(18, e.x, e.y);
        this.burst.setParticleTint(0xa46cff);
        this.burst.explode(22, e.x, e.y);
        this.cameras.main.shake(220, 0.009);
        this.cameras.main.flash(140, 120, 20, 40);
        this.player.setVisible(false);
        this.trail.stop();
        this.hudDeaths.setText(String(sim.deaths));
        this.tweens.add({ targets: this.hudDeaths, scale: { from: 1.7, to: 1 }, duration: 300 });
        break;
      case 'respawn':
        audio.play('respawn');
        this.player.setVisible(true).setScale(0);
        this.gVis = sim.p.g;
        this.squash = { x: 0.2, y: 0.2 };
        this.burst.setParticleTint(0xff7a1a);
        this.burst.explode(14, e.x, e.y);
        this.hudGrav.setText(e.g === 1 ? '▼' : '▲').setColor(e.g === 1 ? '#7dff6a' : '#ff9a3c');
        break;
      case 'win': {
        audio.play('win');
        this.trail.stop();
        const ex = sim.exit;
        this.tweens.add({ targets: this.player, x: ex.x + ex.w / 2, y: ex.y + ex.h / 2, angle: 540, scale: 0, duration: 700, ease: 'Cubic.in' });
        this.cameras.main.flash(300, 164, 108, 255);
        this.burst.setParticleTint(0xf2d9ff);
        this.burst.explode(30, ex.x + ex.w / 2, ex.y + ex.h / 2);
        this.onWin();
        break;
      }
    }
  }

  update(time: number, delta: number): void {
    this.bg.update(time);
    if (!this.paused) {
      if (this.script && this.fast > 1) {
        for (let i = 0; i < this.fast && !this.finished; i++) this.stepSim();
        this.acc = 0;
      } else {
        this.acc += Math.min(delta, 100);
        while (this.acc >= STEP_MS) { this.acc -= STEP_MS; this.stepSim(); }
      }
    }
    this.render(this.paused ? 1 : this.acc / STEP_MS, delta);
  }

  // ---------- drawing ----------

  private render(alpha: number, delta: number): void {
    const sim = this.sim, p = sim.p;
    const lerp = (a: number, b: number) => a + (b - a) * alpha;
    const m = this.prevMovers;
    let j = 0;
    sim.platforms.forEach((pl, i) => { this.platforms[i].setPosition(lerp(m[j], pl.x), lerp(m[j + 1], pl.y)); j += 2; });
    sim.bats.forEach((b, i) => {
      const img = this.bats[i];
      img.setPosition(lerp(m[j], b.x), lerp(m[j + 1], b.y) + Math.sin(sim.tick * 0.2 + i) * 1.5);
      img.setTexture(Math.floor(sim.tick / 6 + i) % 2 ? 'bat1' : 'bat0');
      if (b.vx !== 0) img.setFlipX(b.vx < 0);
      j += 2;
    });
    sim.orbs.forEach((o, i) => {
      const img = this.orbs[i];
      const ready = o.cool === 0;
      const pulse = 1 + Math.sin(sim.tick * 0.1 + i) * 0.08;
      img.setAlpha(ready ? 1 : 0.18).setScale(ready ? pulse : 0.55 + 0.45 * (1 - o.cool / 150));
    });

    if (!this.finished && p.dead === 0) {
      const px = lerp(this.prev.x, p.x) + p.w / 2;
      const py = lerp(this.prev.y, p.y) + p.h / 2;
      const k = Math.min(1, delta * 0.016);
      this.gVis += (p.g - this.gVis) * k;
      this.squash.x += (1 - this.squash.x) * Math.min(1, delta * 0.012);
      this.squash.y += (1 - this.squash.y) * Math.min(1, delta * 0.012);
      this.player.setPosition(px, py);
      this.player.setScale(this.squash.x, this.gVis * this.squash.y);
      this.player.setFlipX(p.facing < 0);
      const running = p.grounded && Math.abs(p.vx) > 0.5;
      const frame = !p.grounded ? 'jack_air' : running ? (Math.floor(sim.tick / 7) % 2 ? 'jack_run1' : 'jack_run2') : 'jack_idle';
      this.player.setTexture(frame);
      this.player.setTint(p.airFlip ? 0xb8fbff : 0xffffff);
      this.trail.setPosition(px, py);
      if (!p.grounded && !this.trail.emitting) this.trail.start();
      if (p.grounded && this.trail.emitting) this.trail.stop();
      if (running && sim.tick % 9 === 0) {
        (p.g === 1 ? this.dustDown : this.dustUp).explode(1, px - p.facing * 6, p.g === 1 ? p.y + p.h : p.y);
      }
      const lookahead = p.facing * 70 + p.vx * 12;
      const target = Phaser.Math.Clamp(px + lookahead - W / 2, 0, Math.max(0, sim.width - W));
      this.camX += (target - this.camX) * Math.min(1, delta * 0.006);
      this.cameras.main.scrollX = Math.round(this.camX);
    }
    if (!this.finished) this.hudTime.setText(formatTime(sim.tick));
  }
}
