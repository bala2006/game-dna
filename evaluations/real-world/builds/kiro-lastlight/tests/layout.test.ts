import { describe, it, expect } from 'vitest';
import { generateLayout } from '../src/layout';
import { circleHitsAnyHouse, pointInHouse } from '../src/collision';
import { dist } from '../src/mathutils';

describe('generateLayout', () => {
  it('is fully deterministic for a seed', () => {
    const a = generateLayout('village-7');
    const b = generateLayout('village-7');
    expect(a).toEqual(b);
  });

  it('produces different villages for different seeds', () => {
    const a = generateLayout('1');
    const b = generateLayout('2');
    expect(a).not.toEqual(b);
  });

  it('always places exactly six lanterns', () => {
    for (const seed of ['a', 'b', 'c', '42', '1000', 'last-light']) {
      expect(generateLayout(seed).lanterns).toHaveLength(6);
    }
  });

  it('keeps lanterns out of houses and clear of walls', () => {
    for (const seed of ['a', 'b', 'c', '42']) {
      const l = generateLayout(seed);
      for (const lantern of l.lanterns) {
        expect(pointInHouse(lantern.x, lantern.z, l.houses[0], 0)).toBeDefined();
        expect(circleHitsAnyHouse(lantern.x, lantern.z, 1.0, l.houses)).toBe(false);
      }
    }
  });

  it('spawns the player and zombie on walkable ground', () => {
    for (const seed of ['a', 'b', 'c', '42']) {
      const l = generateLayout(seed);
      expect(circleHitsAnyHouse(l.playerStart.x, l.playerStart.z, 0.35, l.houses)).toBe(
        false,
      );
      expect(circleHitsAnyHouse(l.zombieStart.x, l.zombieStart.z, 0.4, l.houses)).toBe(
        false,
      );
    }
  });

  it('starts the zombie far from the player', () => {
    for (const seed of ['a', 'b', 'c', '42']) {
      const l = generateLayout(seed);
      const d = dist(
        l.playerStart.x,
        l.playerStart.z,
        l.zombieStart.x,
        l.zombieStart.z,
      );
      expect(d).toBeGreaterThan(20);
    }
  });

  it('keeps every object inside the village bounds', () => {
    const l = generateLayout('bounds-check');
    const { bounds } = l;
    const within = (x: number, z: number) =>
      x >= bounds.minX && x <= bounds.maxX && z >= bounds.minZ && z <= bounds.maxZ;
    for (const lantern of l.lanterns) expect(within(lantern.x, lantern.z)).toBe(true);
    for (const tree of l.trees) expect(within(tree.x, tree.z)).toBe(true);
    for (const h of l.houses) expect(within(h.x, h.z)).toBe(true);
    expect(within(l.playerStart.x, l.playerStart.z)).toBe(true);
    expect(within(l.zombieStart.x, l.zombieStart.z)).toBe(true);
  });

  it('exposes house footprints with the documented fields', () => {
    const l = generateLayout('shape');
    for (const h of l.houses) {
      expect(typeof h.x).toBe('number');
      expect(typeof h.z).toBe('number');
      expect(h.w).toBeGreaterThan(0);
      expect(h.d).toBeGreaterThan(0);
      expect(typeof h.rot).toBe('number');
    }
  });
});
