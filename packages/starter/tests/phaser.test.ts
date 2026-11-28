import { describe, expect, it, vi } from 'vitest';
import type { FlatState } from '@gamedna/core';
import { FixedStepSimulation, type InputFrame } from '../src/index.js';
import { SimScene, bootGame } from '../src/phaser.js';

const { games } = vi.hoisted(() => ({ games: [] as unknown[] }));

vi.mock('phaser', () => ({
  default: {
    Scene: class {
      constructor(_config?: unknown) {}
    },
    Game: class {
      constructor(config: unknown) {
        games.push(config);
      }
    },
    AUTO: 0,
    Scale: { FIT: 1, CENTER_BOTH: 2 },
  },
}));

class Ticker extends FixedStepSimulation {
  ticks = 0;
  constructor() {
    super({});
  }
  protected onReset(): void {}
  protected update(_input: InputFrame): void {
    this.ticks++;
  }
  snapshot(): FlatState {
    return { ticks: this.ticks };
  }
}

class SlowTicker extends Ticker {
  override readonly tickRateHz = 30;
}

class TestScene extends SimScene<Ticker> {
  protected readonly gameId = 'test';
  frames: Array<{ deltaMs: number; alpha: number }> = [];
  constructor() {
    super('test');
  }
  protected onSimEvents(): void {}
  protected renderState(deltaMs: number, alpha: number): void {
    this.frames.push({ deltaMs, alpha });
  }
}

function playingScene(sim: Ticker): TestScene {
  const scene = new TestScene();
  scene.sim = sim;
  scene.uiMode = 'playing';
  return scene;
}

/** One 60 fps frame lasts exactly one 60 Hz tick, so these frame counts divide evenly. */
const FRAME_MS = 1000 / 60;

describe('SimScene clock', () => {
  it('steps the simulation at the rate the simulation declares', () => {
    const scene = playingScene(new SlowTicker());
    for (let frame = 0; frame < 60; frame++) scene.update(0, FRAME_MS);
    expect(scene.sim.ticks).toBe(30);
  });

  it('keeps 60 Hz for a simulation that does not declare a rate', () => {
    const scene = playingScene(new Ticker());
    for (let frame = 0; frame < 60; frame++) scene.update(0, FRAME_MS);
    expect(scene.sim.ticks).toBe(60);
  });

  it('passes the interpolation alpha to renderState', () => {
    const scene = playingScene(new Ticker());
    scene.update(0, 25);
    expect(scene.sim.ticks).toBe(1);
    expect(scene.frames.at(-1)?.alpha).toBeCloseTo(0.5, 2);
  });

  it('renders paused scenes at alpha 0 without advancing the simulation', () => {
    const scene = playingScene(new Ticker());
    scene.uiMode = 'paused';
    scene.update(0, 25);
    expect(scene.sim.ticks).toBe(0);
    expect(scene.frames.at(-1)).toEqual({ deltaMs: 25, alpha: 0 });
  });
});

describe('bootGame input', () => {
  it('enables gamepad and three touch pointers and leaves keyboard and mouse to Phaser defaults', () => {
    bootGame({ parent: 'game', width: 960, height: 540, backgroundColor: '#000000', scene: [] });
    const config = games.at(-1) as { input?: unknown };
    expect(config.input).toEqual({ gamepad: true, activePointers: 3 });
  });
});
