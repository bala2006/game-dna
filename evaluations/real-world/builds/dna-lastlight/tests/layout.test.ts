import { describe, expect, it } from 'vitest';
import { flowField, losClear } from '../src/kit/nav.js';
import { CAR_PRESETS } from '../src/kit/vehicle.js';
import {
  boxesOverlap, cellCenter, cellOf, distanceToBox, generateLayout, gridSize, insideBox, nearestOpen, parseSeed, toWorld,
} from '../src/layout.js';
import { TUNING } from '../src/tuning.js';
import { SEEDS, layoutFor, testRng } from './helpers.js';

const W = TUNING.world;

describe('SEED-01 seeded village', () => {
  it('gives the same village for the same seed and a different one for another seed', () => {
    const a = generateLayout(42), b = generateLayout(42), c = generateLayout(43);
    const pick = (l: ReturnType<typeof generateLayout>) => ({ houses: l.houses, car: l.car, trees: l.trees, lanterns: l.lanterns, zombie: l.zombieSpawn });
    expect(pick(a)).toEqual(pick(b));
    expect(Array.from(a.nav.cost)).toEqual(Array.from(b.nav.cost));
    expect(pick(c)).not.toEqual(pick(a));
  });

  it('parses ?seed= values', () => {
    expect(parseSeed('42')).toBe(42);
    expect(parseSeed(' 9 ')).toBe(9);
    expect(parseSeed(null)).toBe(7);
    expect(parseSeed('')).toBe(7);
    expect(parseSeed('dusk')).toBe(parseSeed('dusk'));
    expect(parseSeed('dusk')).not.toBe(parseSeed('dawn'));
    expect(parseSeed('-1')).toBe(4294967295);
  });
});

describe('real-world sizes', () => {
  it.each(SEEDS)('seed %i: houses, car and trees are life size', (seed) => {
    const l = layoutFor(seed);
    expect(l.houses.length).toBeGreaterThanOrEqual(W.houseCount.min - 2);
    for (const h of l.houses) {
      expect(h.w).toBeGreaterThanOrEqual(6.5);
      expect(h.w).toBeLessThanOrEqual(10);
      expect(h.d).toBeGreaterThanOrEqual(5.5);
      expect(h.d).toBeLessThanOrEqual(8);
      expect([1, 2]).toContain(h.storeys);
      expect(Math.abs(h.door)).toBeLessThanOrEqual(h.w / 2 - 1.2);
    }
    expect(l.car.length).toBeCloseTo(CAR_PRESETS.hatch.length, 5);
    expect(l.car.width).toBeCloseTo(CAR_PRESETS.hatch.width, 5);
    for (const t of [...l.trees, ...l.borderTrees]) {
      expect(t.height).toBeGreaterThanOrEqual(7);
      expect(t.height).toBeLessThanOrEqual(13.5);
    }
  });
});

describe('layout validity', () => {
  it('separating-axis overlap agrees with point sampling', () => {
    const rnd = testRng(5);
    for (let i = 0; i < 300; i++) {
      const box = () => ({ x: rnd() * 10 - 5, z: rnd() * 10 - 5, hx: 0.5 + rnd() * 3, hz: 0.5 + rnd() * 3, yaw: rnd() * 6.3 });
      const a = box(), b = box();
      let sampled = false;
      for (let k = 0; k < 4000 && !sampled; k++) {
        const p = toWorld(a, (rnd() * 2 - 1) * a.hx, (rnd() * 2 - 1) * a.hz);
        if (insideBox(b, p.x, p.z)) sampled = true;
      }
      // Sampling can miss a sliver of overlap, never invent one.
      if (sampled) expect(boxesOverlap(a, b)).toBe(true);
    }
  });

  it.each(SEEDS)('seed %i: houses keep a street between them and stay inside the fence', (seed) => {
    const l = layoutFor(seed), boxes = l.boxes.slice(0, l.houses.length);
    boxes.forEach((a, i) => {
      for (const b of boxes.slice(i + 1)) expect(boxesOverlap(a, b, W.streetGap / 2 - 0.01)).toBe(false);
      expect(distanceToBox(a, 0, 0)).toBeGreaterThanOrEqual(W.plazaRadius);
    });
    const car = l.boxes[l.houses.length]!;
    for (const h of boxes) expect(boxesOverlap(h, car, 1.1)).toBe(false);
    for (const t of l.trees) {
      for (const b of l.boxes) expect(distanceToBox(b, t.x, t.z)).toBeGreaterThan(t.trunk + 1);
      expect(Math.max(Math.abs(t.x), Math.abs(t.z))).toBeLessThan(l.half);
    }
  });

  it.each(SEEDS)('seed %i: FAIR-01 every lantern is reachable, spaced and clear; the first one is near and in view', (seed) => {
    const l = layoutFor(seed), half = l.half, n = gridSize(half), spawn = l.playerSpawn;
    expect(l.lanterns).toHaveLength(W.lanternCount);
    const start = nearestOpen(l.nav, cellOf(half, spawn.x, spawn.z))!;
    const reach = flowField(l.nav, start).distance;
    l.lanterns.forEach((p, i) => {
      const c = nearestOpen(l.nav, cellOf(half, p.x, p.z), 4)!;
      expect(Number.isFinite(reach[c.y * n + c.x])).toBe(true);
      for (const b of l.boxes) expect(distanceToBox(b, p.x, p.z)).toBeGreaterThanOrEqual(W.lanternClearance);
      for (const q of l.lanterns.slice(i + 1)) expect(Math.hypot(p.x - q.x, p.z - q.z)).toBeGreaterThanOrEqual(W.lanternSpacing);
    });
    const first = l.lanterns[0]!, d = Math.hypot(first.x - spawn.x, first.z - spawn.z);
    expect(d).toBeGreaterThanOrEqual(W.firstLanternDistance[0]);
    expect(d).toBeLessThanOrEqual(W.firstLanternDistance[1]);
    expect(losClear(l.sight, cellOf(half, spawn.x, spawn.z), cellOf(half, first.x, first.z))).toBe(true);
    // The player starts facing the first lantern.
    expect(Math.abs(Math.atan2(first.x - spawn.x, first.z - spawn.z) - spawn.facing)).toBeLessThan(1e-9);
  });

  it.each(SEEDS)('seed %i: FAIR-01 the zombie starts far away on reachable ground', (seed) => {
    const l = layoutFor(seed), half = l.half, n = gridSize(half), zs = l.zombieSpawn, spawn = l.playerSpawn;
    expect(Math.hypot(zs.x - spawn.x, zs.z - spawn.z)).toBeGreaterThanOrEqual(TUNING.zombie.minSpawnDistance);
    const start = nearestOpen(l.nav, cellOf(half, spawn.x, spawn.z))!;
    const c = cellOf(half, zs.x, zs.z);
    expect(Number.isFinite(flowField(l.nav, start).distance[c.y * n + c.x])).toBe(true);
    for (const b of l.boxes) expect(insideBox(b, spawn.x, spawn.z)).toBe(false);
  });

  it.each(SEEDS)('seed %i: the nav grid blocks every house and car cell, the sight grid every house cell', (seed) => {
    const l = layoutFor(seed), half = l.half, n = gridSize(half);
    let checked = 0;
    for (let cy = 0; cy < n; cy++) for (let cx = 0; cx < n; cx++) {
      const p = cellCenter(half, { x: cx, y: cy });
      if (!l.boxes.some((b) => insideBox(b, p.x, p.z))) continue;
      checked++;
      expect(l.nav.cost[cy * n + cx]).toBe(0);
      expect(l.sight.cost[cy * n + cx]).toBe(0);
    }
    expect(checked).toBeGreaterThan(1000);
  });
});
