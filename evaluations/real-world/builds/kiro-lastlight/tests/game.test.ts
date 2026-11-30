import { describe, it, expect } from 'vitest';
import { CONFIG, createGame, Game } from '../src/game';
import { generateLayout } from '../src/layout';
import type { GameInput, Layout } from '../src/types';
import { dist } from '../src/mathutils';

function input(partial: Partial<GameInput> = {}): GameInput {
  return { forward: 0, right: 0, yawDelta: 0, jump: false, use: false, ...partial };
}

/** A flat, house-free layout for isolating a single rule. */
function openLayout(): Layout {
  return {
    seed: 1,
    houses: [],
    trees: [],
    lanterns: [
      { x: 0, z: 10 },
      { x: 10, z: 0 },
      { x: -10, z: 0 },
      { x: 0, z: -10 },
      { x: 10, z: 10 },
      { x: -10, z: -10 },
    ],
    car: { x: 30, z: 30, rot: 0, hue: 0 },
    playerStart: { x: 0, z: 0, facing: 0 },
    zombieStart: { x: 40, z: 40 },
    bounds: { minX: -60, maxX: 60, minZ: -60, maxZ: 60 },
  };
}

describe('lantern lighting', () => {
  it('lights the nearest lantern when use is pressed in range', () => {
    const g = new Game(openLayout());
    g.pauseZombie(true);
    g.place(0, 9, 0); // within useRadius of lantern at (0,10)
    g.step(0.016, input({ use: true }));
    expect(g.state.lanterns).toBe(1);
  });

  it('does not light a lantern that is out of range', () => {
    const g = new Game(openLayout());
    g.pauseZombie(true);
    g.place(0, 0, 0); // nearest lantern 10 m away
    g.step(0.016, input({ use: true }));
    expect(g.state.lanterns).toBe(0);
  });

  it('lighting all six wins the game', () => {
    const g = new Game(openLayout());
    g.pauseZombie(true);
    for (const l of g.layout.lanterns) {
      g.place(l.x, l.z, 0);
      g.step(0.016, input({ use: true }));
    }
    expect(g.state.lanterns).toBe(6);
    expect(g.state.phase).toBe('won');
  });

  it('a single use press lights at most one lantern', () => {
    const g = new Game({
      ...openLayout(),
      lanterns: [
        { x: 0, z: 1 },
        { x: 0, z: 1.2 },
        { x: 0, z: 10 },
        { x: 0, z: 11 },
        { x: 0, z: 12 },
        { x: 0, z: 13 },
      ],
    });
    g.pauseZombie(true);
    g.place(0, 0, 0);
    g.step(0.016, input({ use: true }));
    expect(g.state.lanterns).toBe(1);
  });
});

describe('losing', () => {
  it('loses when the zombie reaches the player', () => {
    const g = new Game(openLayout());
    g.place(0, 0, 0);
    g.placeZombie(0.2, 0); // within catch radius
    g.step(0.016, input());
    expect(g.state.phase).toBe('lost');
  });

  it('cannot lose after winning', () => {
    const g = new Game({
      ...openLayout(),
      lanterns: new Array(6).fill(0).map((_, i) => ({ x: i * 0.01, z: 0 })),
    });
    g.pauseZombie(false);
    g.place(0, 0, 0);
    // Light all six (all clustered at the origin) in one press.
    for (let i = 0; i < 6; i++) {
      g.place(0, 0, 0);
      g.step(0.016, input({ use: true }));
    }
    expect(g.state.phase).toBe('won');
    g.placeZombie(0, 0);
    g.step(0.016, input());
    expect(g.state.phase).toBe('won');
  });
});

describe('zombie behaviour', () => {
  it('stays put while paused', () => {
    const g = new Game(openLayout());
    g.pauseZombie(true);
    g.place(0, 0, 0);
    g.placeZombie(20, 0);
    for (let i = 0; i < 60; i++) g.step(0.016, input());
    expect(g.state.zombie[0]).toBeCloseTo(20);
    expect(g.state.zombie[1]).toBeCloseTo(0);
  });

  it('closes the distance to the player over time', () => {
    const g = new Game(openLayout());
    g.place(0, 0, 0);
    g.placeZombie(30, 0);
    const start = dist(0, 0, g.state.zombie[0], g.state.zombie[1]);
    for (let i = 0; i < 120; i++) g.step(0.016, input()); // ~2 s
    const end = dist(0, 0, g.state.zombie[0], g.state.zombie[1]);
    expect(end).toBeLessThan(start - 3);
  });
});

describe('player movement and physics', () => {
  it('cannot walk through a house', () => {
    const layout: Layout = {
      ...openLayout(),
      houses: [
        { x: 0, z: 5, w: 10, d: 4, rot: 0, height: 3, storeys: 1, kind: 0 },
      ],
    };
    const g = new Game(layout);
    g.pauseZombie(true);
    g.place(0, 0, 0); // facing +z, wall centred at z=5 (front face z=3)
    for (let i = 0; i < 180; i++) g.step(0.016, input({ forward: 1 }));
    // Player should be stopped in front of the wall, never inside it.
    expect(g.state.z).toBeLessThan(3);
  });

  it('moves forward along the facing direction', () => {
    const g = new Game(openLayout());
    g.pauseZombie(true);
    g.place(0, 0, 0); // facing +z
    g.step(0.1, input({ forward: 1 }));
    expect(g.state.z).toBeGreaterThan(0);
    expect(Math.abs(g.state.x)).toBeLessThan(1e-6);
  });

  it('jumps off the ground and lands again', () => {
    const g = new Game(openLayout());
    g.pauseZombie(true);
    g.place(0, 0, 0);
    g.step(0.016, input({ jump: true }));
    expect(g.state.grounded).toBe(false);
    expect(g.player.vy).toBeGreaterThan(0);
    let airborne = false;
    for (let i = 0; i < 200; i++) {
      g.step(0.016, input());
      if (g.state.y > 0.2) airborne = true;
      if (airborne && g.state.grounded) break;
    }
    expect(airborne).toBe(true);
    expect(g.state.grounded).toBe(true);
    expect(g.state.y).toBeCloseTo(0, 5);
  });

  it('cannot double-jump while airborne', () => {
    const g = new Game(openLayout());
    g.pauseZombie(true);
    g.place(0, 0, 0);
    g.step(0.016, input({ jump: true }));
    const vyAfterFirst = g.player.vy;
    g.step(0.016, input({ jump: true })); // ignored mid-air
    expect(g.player.vy).toBeLessThan(vyAfterFirst);
  });
});

describe('phase control', () => {
  it('freezes the simulation once the game is over', () => {
    const g = new Game(openLayout());
    g.place(0, 0, 0);
    g.placeZombie(0.2, 0);
    g.step(0.016, input());
    expect(g.state.phase).toBe('lost');
    const before = { ...g.state };
    g.step(0.016, input({ forward: 1, use: true }));
    expect(g.state.x).toBeCloseTo(before.x);
    expect(g.state.z).toBeCloseTo(before.z);
  });
});

describe('createGame / dev hooks', () => {
  it('builds from a seed and exposes houses footprints', () => {
    const g = createGame('42');
    expect(g.houses().length).toBeGreaterThan(0);
    for (const h of g.houses()) {
      expect(h).toHaveProperty('x');
      expect(h).toHaveProperty('rot');
    }
  });

  it('place() puts the player on the ground facing the given yaw', () => {
    const g = createGame('42');
    g.place(3, -4, Math.PI / 2);
    expect(g.state.x).toBe(3);
    expect(g.state.z).toBe(-4);
    expect(g.state.y).toBe(0);
    expect(g.state.grounded).toBe(true);
    expect(g.player.yaw).toBeCloseTo(Math.PI / 2);
  });

  it('reflects the real layout lantern count of six', () => {
    const g = createGame('seed-xyz');
    expect(g.layout.lanterns).toHaveLength(CONFIG.lanternCount);
  });
});

describe('generateLayout smoke', () => {
  it('produces a playable village', () => {
    const l = generateLayout('smoke');
    expect(l.lanterns).toHaveLength(6);
    expect(l.houses.length).toBeGreaterThan(4);
  });
});
