import { describe, expect, it, vi } from 'vitest';
import { GravityShiftSim, PLAYER_H } from '../src/game/sim.js';
import tuning from '../src/game/tuning.json';

// Phaser reads `window` at import time, so the scene loads with a stub Phaser.
vi.mock('phaser', () => ({
  default: { Scene: class {}, AUTO: 0, Scale: { FIT: 0, CENTER_BOTH: 0 }, Game: class {} },
}));

const { GravityScene } = await import('../src/game/scene.js');

const TEXTURE_H = 30; // public/assets/generated/player.svg is 24 x 30
const PLAYER_SCALE = 1.45; // src/game/scene.ts

// Phaser places an image by its origin: the box top is y - originY * displayHeight.
function fakeImage() {
  const img = {
    height: TEXTURE_H, x: 0, y: 0, originX: 0.5, originY: 0.5, scaleX: 1, scaleY: 1,
    setPosition(x: number, y: number) { this.x = x; this.y = y; return this; },
    setOrigin(x: number, y: number) { this.originX = x; this.originY = y; return this; },
    setScale(x: number, y: number) { this.scaleX = x; this.scaleY = y; return this; },
    setFlipY() { return this; },
    setAlpha() { return this; },
    setTint() { return this; },
    setVisible() { return this; },
    setText() { return this; },
  };
  return img;
}

function renderAt(gravitySign: 1 | -1, squash: number, y = 100) {
  const sim = new GravityShiftSim();
  sim.reset(1, tuning, { level: 'level-1' });
  sim.x = 40;
  sim.y = y;
  sim.gravitySign = gravitySign;
  const player = fakeImage();
  const scene = Object.create(GravityScene.prototype) as Record<string, unknown>;
  Object.assign(scene, {
    sim, builtLevel: sim.level.def.id, squash, uiMode: 'playing', settings: { muted: false, reducedMotion: false },
    player, keySprites: new Map(), exitSprites: [], hudLeft: fakeImage(), hudRight: fakeImage(),
    overlay: fakeImage(), overlayTitle: fakeImage(), overlayBody: fakeImage(),
  });
  (scene as unknown as { renderState(ms: number): void }).renderState(0);
  return { player, y };
}

const edges = (img: ReturnType<typeof fakeImage>) => {
  const h = img.height * img.scaleY;
  const top = img.y - img.originY * h;
  return { top, bottom: top + h };
};

describe('landing squash keeps the feet on the rest position', () => {
  for (const squash of [0, 0.09, 0.18]) {
    it(`normal gravity, squash ${squash}: bottom edge stays put`, () => {
      const { player, y } = renderAt(1, squash);
      const restBottom = y + PLAYER_H / 2 + (TEXTURE_H * PLAYER_SCALE) / 2;
      expect(edges(player).bottom).toBeCloseTo(restBottom, 6);
    });
    it(`flipped gravity, squash ${squash}: top edge stays put`, () => {
      const { player, y } = renderAt(-1, squash);
      const restTop = y + PLAYER_H / 2 - (TEXTURE_H * PLAYER_SCALE) / 2;
      expect(edges(player).top).toBeCloseTo(restTop, 6);
    });
  }
});
