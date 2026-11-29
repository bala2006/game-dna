import { describe, expect, it } from 'vitest';
import { createTerrain, FLAT_WIDTH } from '../src/terrain.js';
import { BARRIER, buildTrack, LENGTH_BAND, MIN_RADIUS, MIN_SEPARATION, minSeparation, parseSeed, ROAD_WIDTH, SPACING } from '../src/track.js';

const hashTrack = (seed: number) => buildTrack(seed).points.reduce((h, p) => (Math.imul(h ^ Math.round(p.x * 100), 16777619) ^ Math.round(p.z * 100)) >>> 0, 2166136261);

describe('track generation', () => {
  it('gives the same circuit for the same seed and a different one for another seed', () => {
    expect(hashTrack(7)).toBe(hashTrack(7));
    expect(hashTrack(7)).not.toBe(hashTrack(8));
  });

  it('keeps every seed inside the radius, separation and length rules', () => {
    for (let seed = 0; seed < 25; seed++) {
      const t = buildTrack(seed * 7919 + 3);
      const tightest = 1 / Math.max(...t.curvature.map(Math.abs));
      expect(tightest).toBeGreaterThanOrEqual(MIN_RADIUS);
      expect(minSeparation(t.points, SPACING)).toBeGreaterThanOrEqual(MIN_SEPARATION);
      expect(t.length).toBeGreaterThanOrEqual(LENGTH_BAND[0]);
      expect(t.length).toBeLessThanOrEqual(LENGTH_BAND[1]);
    }
  });

  it('places two checkpoints in order between the start line and the grid', () => {
    const t = buildTrack(11);
    const [a, b] = t.checkpoints;
    expect(a).toBeGreaterThan(0);
    expect(b).toBeGreaterThan(a);
    expect(t.gridS).toBeGreaterThan(b);
    expect(t.gridS).toBeLessThan(t.length);
  });

  it('parses numeric and text seeds', () => {
    expect(parseSeed('42')).toBe(42);
    expect(parseSeed('ridge')).toBe(parseSeed('ridge'));
    expect(parseSeed('ridge')).not.toBe(parseSeed('ridges'));
    expect(parseSeed('')).toBeNull();
    expect(parseSeed(null)).toBeNull();
  });

  it('keeps the ground level with the road out past the barriers', () => {
    const t = buildTrack(5), terrain = createTerrain(t);
    expect(FLAT_WIDTH).toBeGreaterThan(BARRIER);
    expect(ROAD_WIDTH).toBe(13);
    for (let s = 0; s < t.length; s += 37) for (const side of [-BARRIER, 0, BARRIER]) {
      const p = t.frames.at(s, side), road = t.frames.at(s);
      expect(Math.abs(terrain.height(p.x, p.z) - terrain.height(road.x, road.z))).toBeLessThan(0.05);
    }
  });
});
