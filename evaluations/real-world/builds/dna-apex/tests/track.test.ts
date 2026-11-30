import { describe, expect, it } from 'vitest';
import { buildTrack, closestApproach, loopCurvature, parseSeed, trackHash, treeSpots } from '../src/track.js';
import { TRACK } from '../src/tuning.js';
import { track } from './helpers.js';

const SEEDS = [1, 2, 3, 7, 42, 99, 1234, 5150, 31337, 99999, 123456, 4294967295];

describe('seeded layout', () => {
  it('is identical for the same seed and different for another', () => {
    expect(trackHash(buildTrack(42))).toBe(trackHash(buildTrack(42)));
    expect(trackHash(buildTrack(42))).not.toBe(trackHash(buildTrack(43)));
  });

  it('parses ?seed= text: digits as numbers, other text hashed, empty as none', () => {
    expect(parseSeed('123')).toBe(123);
    expect(parseSeed(' 7 ')).toBe(7);
    expect(parseSeed('apex')).toBe(parseSeed('apex'));
    expect(parseSeed('apex')).not.toBe(parseSeed('apEx'));
    expect(parseSeed('')).toBeNull();
    expect(parseSeed(null)).toBeNull();
    expect(parseSeed('99999999999')).toBe(99999999999 % 4294967296);
  });
});

describe.each(SEEDS)('circuit for seed %i', (seed) => {
  const t = track(seed);

  it('is a closed, evenly spaced loop of race length', () => {
    const a = t.points[0]!, b = t.points.at(-1)!;
    expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeLessThan(TRACK.spacing * 1.5);
    expect(t.length).toBeGreaterThanOrEqual(TRACK.minLength * 0.9);
    expect(t.length).toBeLessThanOrEqual(TRACK.maxLength);
  });

  it('has no corner tighter than the minimum radius and never runs back near itself', () => {
    const k = loopCurvature(t.points);
    expect(1 / Math.max(...k.map(Math.abs))).toBeGreaterThanOrEqual(TRACK.minRadius * 0.95);
    expect(closestApproach(t.points, TRACK.spacing, 150)).toBeGreaterThanOrEqual(TRACK.minSeparation * 0.95);
  });

  it('spaces eight checkpoints in order from the start line at s = 0', () => {
    expect(t.checkpoints).toHaveLength(TRACK.checkpoints);
    expect(t.checkpoints[0]).toBe(0);
    for (let i = 1; i < t.checkpoints.length; i++) expect(t.checkpoints[i]!).toBeGreaterThan(t.checkpoints[i - 1]!);
    expect(t.checkpoints.at(-1)!).toBeLessThan(t.length);
  });

  it('puts the grid on the centerline 12 m behind the line, facing along the track', () => {
    const p = t.progress(t.start.x, t.start.z);
    expect(p.distance).toBeLessThan(0.05);
    expect(t.length - p.s).toBeCloseTo(12, 0);
    expect(Math.sin(t.start.heading) * p.tx + Math.cos(t.start.heading) * p.tz).toBeGreaterThan(0.99);
  });

  it('keeps the terrain at road level across the whole flat band, with gentle road grades', () => {
    let maxGrade = 0;
    for (let s = 0; s < t.length; s += 4) {
      for (const side of [0, -6.5, 6.5, -12.5, 12.5, -20, 20]) {
        const p = t.frames.at(s, side);
        if (t.index.nearest(p.x, p.z).distance > TRACK.flatBand - 0.5) continue;
        expect(t.height(p.x, p.z)).toBeCloseTo(t.elevation(p.x, p.z), 6);
      }
      const a = t.frames.at(s), b = t.frames.at(s + 4);
      maxGrade = Math.max(maxGrade, Math.abs(t.elevation(b.x, b.z) - t.elevation(a.x, a.z)) / 4);
    }
    expect(maxGrade).toBeLessThan(0.15);
  });

  it('places landmarks clear of every part of the road', () => {
    expect(t.landmarks.length).toBeGreaterThanOrEqual(3);
    for (const l of t.landmarks) expect(t.index.nearest(l.x, l.z).distance).toBeGreaterThan(t.barrier + 20);
  });
});

describe('trees', () => {
  it('fill forest patches beyond the flat band, never closer than their spacing, the same for one seed', () => {
    const t = track(7);
    const a = treeSpots(t), b = treeSpots(t);
    expect(a).toEqual(b);
    expect(a.length).toBeGreaterThan(2600 * 0.8);
    for (const p of a) expect(t.index.nearest(p.x, p.z).distance).toBeGreaterThan(TRACK.flatBand + 5);
    const sorted = [...a].sort((p, q) => p.x - q.x);
    for (let i = 0; i < sorted.length; i++) {
      for (let j = i + 1; j < sorted.length && sorted[j]!.x - sorted[i]!.x < 4.6; j++) {
        expect(Math.hypot(sorted[j]!.x - sorted[i]!.x, sorted[j]!.z - sorted[i]!.z)).toBeGreaterThanOrEqual(4.6);
      }
    }
  });
});
