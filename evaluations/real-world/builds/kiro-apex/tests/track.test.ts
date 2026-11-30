import { describe, expect, it } from 'vitest';
import {
  BARRIER_OFFSET,
  FLAT_RADIUS,
  MAX_GRADE,
  MAX_LENGTH,
  MIN_CORNER_RADIUS,
  MIN_LENGTH,
  MIN_SEPARATION,
  SHOULDER_DROP,
  checkLayout,
  generateTrack,
  groundHeight,
  pointAt,
  projectGlobal,
  projectLocal,
} from '../src/core/track';

const SEEDS = Array.from({ length: 40 }, (_, i) => String(1000 + i * 7919));

describe('track generation from ?seed=', () => {
  it('is deterministic: same seed, same circuit', () => {
    const a = generateTrack('123456');
    const b = generateTrack('123456');
    expect(a.count).toBe(b.count);
    expect(Array.from(a.x)).toEqual(Array.from(b.x));
    expect(Array.from(a.z)).toEqual(Array.from(b.z));
    expect(Array.from(a.y)).toEqual(Array.from(b.y));
    expect(a.hills(123, -45)).toBe(b.hills(123, -45));
  });

  it('gives different circuits for different seeds (numbers or words)', () => {
    const a = generateTrack('1');
    const b = generateTrack('2');
    const c = generateTrack('monza');
    expect(a.length).not.toBeCloseTo(b.length, 3);
    expect(c.length).not.toBeCloseTo(a.length, 3);
    expect(a.x[10]).not.toBe(b.x[10]);
  });

  it.each(SEEDS)('seed %s is a valid closed circuit', (seed) => {
    const t = generateTrack(seed);
    const check = checkLayout(t.x, t.z);
    expect(check.ok).toBe(true);
    expect(t.length).toBeGreaterThanOrEqual(MIN_LENGTH);
    expect(t.length).toBeLessThanOrEqual(MAX_LENGTH);
    expect(check.minRadius).toBeGreaterThanOrEqual(MIN_CORNER_RADIUS);
    // Non-neighbouring parts never overlap, so barriers never cross and no shortcut exists.
    expect(check.minSeparation).toBeGreaterThanOrEqual(MIN_SEPARATION);
    expect(MIN_SEPARATION).toBeGreaterThan(2 * BARRIER_OFFSET);
    // Closed: the last sample connects back to the first with the regular spacing.
    const n = t.count;
    const gap = Math.hypot(t.x[0] - t.x[n - 1], t.z[0] - t.z[n - 1]);
    expect(gap).toBeCloseTo(t.spacing, 1);
    // Hills are gentle enough to drive flat out.
    for (let i = 0; i < n; i++) {
      const grade = Math.abs(t.y[(i + 1) % n] - t.y[i]) / t.spacing;
      expect(grade).toBeLessThanOrEqual(MAX_GRADE + 1e-6);
    }
  });

  it('uses the random layout (not the fallback) for nearly all seeds', () => {
    const fallbacks = SEEDS.filter((s) => generateTrack(s).fallback).length;
    expect(fallbacks).toBeLessThanOrEqual(4);
  });

  it('puts the start line on a straight', () => {
    for (const seed of SEEDS.slice(0, 10)) {
      const t = generateTrack(seed);
      for (let k = -10; k <= 10; k++) {
        const i = (k + t.count) % t.count;
        expect(Math.abs(t.curvature[i])).toBeLessThan(1 / 120);
      }
    }
  });

  it('has real hills', () => {
    const t = generateTrack('hills');
    let min = Infinity;
    let max = -Infinity;
    for (let x = -600; x <= 600; x += 50) {
      for (let z = -600; z <= 600; z += 50) {
        const h = t.hills(x, z);
        min = Math.min(min, h);
        max = Math.max(max, h);
      }
    }
    expect(max - min).toBeGreaterThan(10);
  });
});

describe('track queries', () => {
  const t = generateTrack('42');

  it('projects centre-line points back onto themselves', () => {
    for (const s of [0, 10.5, 333, t.length / 2, t.length - 1]) {
      const p = pointAt(t, s);
      const proj = projectGlobal(t, p.x, p.z);
      expect(proj.dist).toBeLessThan(1e-6);
      expect(Math.abs(proj.s - s)).toBeLessThan(1e-6);
      expect(proj.height).toBeCloseTo(p.y, 6);
    }
  });

  it('reports positive lateral offset on the right-hand side of travel', () => {
    const p = pointAt(t, 200);
    // Right of heading h is (-sin h, cos h).
    const rx = -Math.sin(p.heading);
    const rz = Math.cos(p.heading);
    const right = projectGlobal(t, p.x + rx * 5, p.z + rz * 5);
    const left = projectGlobal(t, p.x - rx * 5, p.z - rz * 5);
    expect(right.lateral).toBeCloseTo(5, 1);
    expect(left.lateral).toBeCloseTo(-5, 1);
  });

  it('local projection matches global projection near the road', () => {
    for (let s = 0; s < t.length; s += 37) {
      const p = pointAt(t, s);
      const x = p.x + 3;
      const z = p.z - 2;
      const g = projectGlobal(t, x, z);
      const l = projectLocal(t, x, z, Math.max(0, g.index - 4));
      expect(l.dist).toBeCloseTo(g.dist, 6);
    }
  });

  it('flattens the ground next to the road and keeps hills far away', () => {
    const p = pointAt(t, 500);
    const rx = -Math.sin(p.heading);
    const rz = Math.cos(p.heading);
    const near = groundHeight(t, p.x + rx * (FLAT_RADIUS - 2), p.z + rz * (FLAT_RADIUS - 2));
    const proj = projectGlobal(t, p.x + rx * (FLAT_RADIUS - 2), p.z + rz * (FLAT_RADIUS - 2));
    expect(near).toBeCloseTo(proj.height - SHOULDER_DROP, 6);
    const far = { x: t.maxX + 400, z: t.maxZ + 400 };
    expect(groundHeight(t, far.x, far.z)).toBe(t.hills(far.x, far.z));
  });
});
