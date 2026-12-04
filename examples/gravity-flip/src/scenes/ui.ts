import Phaser from 'phaser';
import { audio } from '../game/audio';

export const W = 960;
export const H = 544;
export const FONT = '"Trebuchet MS", "Segoe UI", sans-serif';
export const TITLE_FONT = '"Georgia", "Times New Roman", serif';

export function text(scene: Phaser.Scene, x: number, y: number, s: string, size = 20, color = '#f3ead6', font = FONT): Phaser.GameObjects.Text {
  return scene.add.text(x, y, s, { fontFamily: font, fontSize: `${size}px`, color, resolution: 2, align: 'center' }).setOrigin(0.5);
}

/** Night sky, moon, parallax hills, trees and drifting fog. Scroll factors give depth when the camera moves. */
export function backdrop(scene: Phaser.Scene, worldW = W): { update: (t: number) => void } {
  scene.add.image(0, 0, 'sky').setOrigin(0).setDisplaySize(W, H).setScrollFactor(0).setDepth(-100);
  scene.add.tileSprite(0, 0, W, 300, 'stars').setOrigin(0).setScrollFactor(0).setDepth(-99);
  const moon = scene.add.image(W * 0.78, 110, 'moon').setScrollFactor(0.04).setDepth(-98);
  const hills = scene.add.tileSprite(0, H - 250, Math.max(W, worldW * 0.3 + W), 200, 'hills').setOrigin(0).setScrollFactor(0.2, 0).setDepth(-97).setAlpha(0.95);
  const trees = scene.add.tileSprite(0, H - 260, Math.max(W, worldW * 0.5 + W), 260, 'trees').setOrigin(0).setScrollFactor(0.45, 0).setDepth(-96);
  const fog1 = scene.add.tileSprite(0, H - 150, W, 96, 'fog').setOrigin(0).setScrollFactor(0).setDepth(-95).setAlpha(0.8);
  const fog2 = scene.add.tileSprite(0, 60, W, 96, 'fog').setOrigin(0).setScrollFactor(0).setDepth(-95).setAlpha(0.35).setFlipY(true);
  void hills; void trees;
  return {
    update: (t: number) => {
      fog1.tilePositionX = t * 0.012 + scene.cameras.main.scrollX * 0.6;
      fog2.tilePositionX = -t * 0.008 + scene.cameras.main.scrollX * 0.3;
      moon.y = 110 + Math.sin(t / 3000) * 4;
    },
  };
}

export interface Button { box: Phaser.GameObjects.Container; setFocus: (f: boolean) => void; activate: () => void; label: Phaser.GameObjects.Text }

export function button(scene: Phaser.Scene, x: number, y: number, label: string, onClick: () => void, w = 260, h = 48): Button {
  const g = scene.add.graphics();
  const t = text(scene, 0, 0, label, 22);
  const box = scene.add.container(x, y, [g, t]).setSize(w, h).setScrollFactor(0);
  let focused = false;
  const draw = () => {
    g.clear();
    g.fillStyle(focused ? 0x3a1f63 : 0x1d0f33, 0.92);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, 12);
    g.lineStyle(2, focused ? 0xff7a1a : 0x6b3fa0, 1);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, 12);
    t.setColor(focused ? '#ffd36b' : '#f3ead6');
  };
  const btn: Button = {
    box, label: t,
    setFocus: (f) => {
      if (f && !focused) audio.play('hover');
      focused = f; draw();
      scene.tweens.killTweensOf(box);
      scene.tweens.add({ targets: box, scale: f ? 1.06 : 1, duration: 120, ease: 'Back.out' });
    },
    activate: () => { audio.unlock(); audio.play('click'); onClick(); },
  };
  box.setInteractive({ useHandCursor: true })
    .on('pointerover', () => btn.setFocus(true))
    .on('pointerout', () => btn.setFocus(false))
    .on('pointerdown', () => btn.activate());
  draw();
  return btn;
}

/** Keyboard navigation over a vertical (or horizontal) list of buttons. */
export function menuNav(scene: Phaser.Scene, buttons: Button[], horizontal = false, start = 0): { index: () => number; destroy: () => void } {
  let i = start;
  buttons.forEach((b, k) => b.setFocus(k === i));
  const kb = scene.input.keyboard!;
  const prevKeys = horizontal ? ['LEFT', 'A'] : ['UP', 'W'];
  const nextKeys = horizontal ? ['RIGHT', 'D'] : ['DOWN', 'S'];
  const move = (d: number) => { buttons[i].setFocus(false); i = (i + d + buttons.length) % buttons.length; buttons[i].setFocus(true); };
  const handlers: [string, () => void][] = [
    ...prevKeys.map((k) => [`keydown-${k}`, () => move(-1)] as [string, () => void]),
    ...nextKeys.map((k) => [`keydown-${k}`, () => move(1)] as [string, () => void]),
    ['keydown-ENTER', () => buttons[i].activate()],
    ['keydown-SPACE', () => buttons[i].activate()],
  ];
  for (const [e, h] of handlers) kb.on(e, h);
  buttons.forEach((b, k) => b.box.on('pointerover', () => { if (k !== i) { buttons[i].setFocus(false); i = k; } }));
  return { index: () => i, destroy: () => { for (const [e, h] of handlers) kb.off(e, h); } };
}

let transitioning = false;
/** Fades to a dark purple, then starts the target scene, which fades itself in. */
export function goTo(scene: Phaser.Scene, key: string, data?: object): void {
  if (transitioning) return;
  transitioning = true;
  scene.input.enabled = false;
  scene.cameras.main.fadeOut(320, 12, 5, 22);
  scene.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
    transitioning = false;
    scene.scene.start(key, data);
  });
}

export function fadeIn(scene: Phaser.Scene): void {
  scene.input.enabled = true;
  scene.cameras.main.fadeIn(380, 12, 5, 22);
}

/** Drifting embers and ghost wisps for menus. */
export function ambientParticles(scene: Phaser.Scene): void {
  scene.add.particles(0, 0, 'dot', {
    x: { min: 0, max: W }, y: H + 10, lifespan: 7000, speedY: { min: -40, max: -15 }, speedX: { min: -10, max: 10 },
    scale: { start: 0.35, end: 0 }, alpha: { start: 0.8, end: 0 }, tint: [0xff7a1a, 0xffd36b, 0xa46cff], frequency: 180, blendMode: 'ADD',
  }).setScrollFactor(0).setDepth(-90);
}
