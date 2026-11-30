import { describe, it, expect } from 'vitest';
import { findPath, NavGrid } from '../src/nav';
import type { Bounds, House } from '../src/types';

function house(partial: Partial<House>): House {
  return { x: 0, z: 0, w: 8, d: 6, rot: 0, height: 3, storeys: 1, kind: 0, ...partial };
}

const bounds: Bounds = { minX: -20, maxX: 20, minZ: -20, maxZ: 20 };

describe('NavGrid', () => {
  it('marks cells inside a house as blocked', () => {
    const grid = new NavGrid(bounds, [house({ x: 0, z: 0, w: 8, d: 8 })], 0.4, 1);
    const c = grid.toCell(0, 0);
    expect(grid.isBlocked(c.i, c.j)).toBe(true);
    const edge = grid.toCell(18, 18);
    expect(grid.isBlocked(edge.i, edge.j)).toBe(false);
  });
});

describe('findPath', () => {
  it('finds a straight path across open ground', () => {
    const grid = new NavGrid(bounds, [], 0.4, 1);
    const path = findPath(grid, -15, 0, 15, 0);
    expect(path).not.toBeNull();
    expect((path as unknown[]).length).toBeGreaterThan(0);
  });

  it('is deterministic', () => {
    const grid = new NavGrid(bounds, [house({ x: 0, z: 0, w: 10, d: 6 })], 0.4, 1);
    const a = findPath(grid, -15, 0, 15, 0);
    const b = findPath(grid, -15, 0, 15, 0);
    expect(a).toEqual(b);
  });

  it('routes around a blocking house instead of through it', () => {
    const wall = [house({ x: 0, z: 0, w: 10, d: 6 })];
    const grid = new NavGrid(bounds, wall, 0.4, 1);
    const path = findPath(grid, -15, 0, 15, 0);
    expect(path).not.toBeNull();
    // No waypoint may sit inside the house footprint.
    for (const wp of path!) {
      const inside = Math.abs(wp.x) <= 5 && Math.abs(wp.z) <= 3;
      expect(inside).toBe(false);
    }
    // Going around is longer than the 30 m straight line.
    let len = 0;
    let px = -15;
    let pz = 0;
    for (const wp of path!) {
      len += Math.hypot(wp.x - px, wp.z - pz);
      px = wp.x;
      pz = wp.z;
    }
    expect(len).toBeGreaterThan(30);
  });

  it('snaps a start grazing a wall to a free cell and still returns a path', () => {
    const wall = [house({ x: 0, z: 0, w: 10, d: 6 })];
    const grid = new NavGrid(bounds, wall, 0.4, 1);
    const path = findPath(grid, 0, 0, 15, 0); // start inside the house
    expect(path).not.toBeNull();
  });
});
