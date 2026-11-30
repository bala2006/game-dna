import { describe, it, expect } from 'vitest';
import {
  circleHitsAnyHouse,
  clampToBounds,
  pointInHouse,
  resolveAgainstHouses,
  worldToLocal,
  localToWorld,
} from '../src/collision';
import type { Bounds, House } from '../src/types';

function house(partial: Partial<House>): House {
  return {
    x: 0,
    z: 0,
    w: 8,
    d: 6,
    rot: 0,
    height: 3,
    storeys: 1,
    kind: 0,
    ...partial,
  };
}

describe('collision transforms', () => {
  it('round-trips world <-> local for a rotated house', () => {
    const h = house({ x: 5, z: -3, rot: Math.PI / 3 });
    const { lx, lz } = worldToLocal(7, 2, h);
    const back = localToWorld(lx, lz, h);
    expect(back.x).toBeCloseTo(7, 9);
    expect(back.z).toBeCloseTo(2, 9);
  });
});

describe('pointInHouse', () => {
  it('detects points inside an axis-aligned footprint', () => {
    const h = house({ w: 8, d: 6 });
    expect(pointInHouse(0, 0, h)).toBe(true);
    expect(pointInHouse(3.9, 2.9, h)).toBe(true);
    expect(pointInHouse(5, 0, h)).toBe(false);
  });

  it('respects rotation: w is along local x', () => {
    // Rotated 90°: local x now points along world z.
    const h = house({ w: 8, d: 6, rot: Math.PI / 2 });
    // Along world z we should reach out to w/2 = 4.
    expect(pointInHouse(0, 3.9, h)).toBe(true);
    expect(pointInHouse(0, 4.1, h)).toBe(false);
    // Along world x only d/2 = 3.
    expect(pointInHouse(2.9, 0, h)).toBe(true);
    expect(pointInHouse(3.1, 0, h)).toBe(false);
  });
});

describe('resolveAgainstHouses', () => {
  const houses = [house({ w: 8, d: 6 })];

  it('leaves a far-away circle untouched', () => {
    const p = { x: 20, z: 20 };
    const hit = resolveAgainstHouses(p, 0.35, houses);
    expect(hit).toBe(false);
    expect(p).toEqual({ x: 20, z: 20 });
  });

  it('pushes a circle that penetrates a wall back outside', () => {
    const r = 0.35;
    const p = { x: 4.1, z: 0 }; // just past the +x wall at x=4
    resolveAgainstHouses(p, r, houses);
    expect(circleHitsAnyHouse(p.x, p.z, r - 1e-6, houses)).toBe(false);
    // Should be clear of the wall at x = 4 by roughly the radius.
    expect(p.x).toBeGreaterThanOrEqual(4 + r - 1e-6);
  });

  it('ejects a circle whose centre is inside the house', () => {
    const r = 0.35;
    const p = { x: 1, z: 0.5 };
    resolveAgainstHouses(p, r, houses);
    expect(circleHitsAnyHouse(p.x, p.z, r - 1e-6, houses)).toBe(false);
  });

  it('handles a rotated house', () => {
    const r = 0.4;
    const rotated = [house({ w: 8, d: 6, rot: Math.PI / 2 })];
    // Inside after accounting for rotation.
    const p = { x: 0, z: 3.9 };
    resolveAgainstHouses(p, r, rotated);
    expect(circleHitsAnyHouse(p.x, p.z, r - 1e-6, rotated)).toBe(false);
  });

  it('never leaves the circle overlapping any house across many approaches', () => {
    const r = 0.35;
    for (let a = 0; a < 360; a += 7) {
      const rad = (a * Math.PI) / 180;
      const p = { x: Math.cos(rad) * 3, z: Math.sin(rad) * 2 }; // inside-ish
      resolveAgainstHouses(p, r, houses);
      expect(circleHitsAnyHouse(p.x, p.z, r - 1e-6, houses)).toBe(false);
    }
  });
});

describe('clampToBounds', () => {
  it('keeps a circle inside the rectangle', () => {
    const b: Bounds = { minX: -10, maxX: 10, minZ: -10, maxZ: 10 };
    const p = { x: 100, z: -100 };
    clampToBounds(p, 0.5, b);
    expect(p.x).toBeCloseTo(9.5);
    expect(p.z).toBeCloseTo(-9.5);
  });
});
