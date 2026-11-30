import { describe, it, expect } from 'vitest';
import { createRng, hashSeed, mulberry32, parseSeed, shuffle } from '../src/rng';

describe('rng', () => {
  it('is deterministic for the same seed', () => {
    const a = mulberry32(12345);
    const b = mulberry32(12345);
    const seqA = Array.from({ length: 10 }, () => a());
    const seqB = Array.from({ length: 10 }, () => b());
    expect(seqA).toEqual(seqB);
  });

  it('produces different streams for different seeds', () => {
    const a = mulberry32(1);
    const b = mulberry32(2);
    expect(a()).not.toEqual(b());
  });

  it('returns floats in [0, 1)', () => {
    const r = mulberry32(99);
    for (let i = 0; i < 1000; i++) {
      const v = r();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it('hashes strings stably', () => {
    expect(hashSeed('hello')).toEqual(hashSeed('hello'));
    expect(hashSeed('hello')).not.toEqual(hashSeed('world'));
  });

  it('parses integer seeds directly and hashes other strings', () => {
    expect(parseSeed('42')).toBe(42);
    expect(parseSeed('village')).toBe(hashSeed('village'));
    expect(parseSeed('')).toBe(parseSeed(''));
    expect(parseSeed(null)).toBe(parseSeed(undefined));
  });

  it('shuffles deterministically for a fixed seed', () => {
    const base = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    const s1 = shuffle(createRng('abc'), [...base]);
    const s2 = shuffle(createRng('abc'), [...base]);
    expect(s1).toEqual(s2);
    expect([...s1].sort((a, b) => a - b)).toEqual(base);
  });
});
