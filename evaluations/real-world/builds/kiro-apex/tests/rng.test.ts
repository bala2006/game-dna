import { describe, expect, it } from 'vitest';
import { Rng, hashString, mulberry32, normalizeSeed, randomSeed } from '../src/core/rng';

describe('seeded randomness', () => {
  it('hashes strings deterministically', () => {
    expect(hashString('apex')).toBe(hashString('apex'));
    expect(hashString('apex')).not.toBe(hashString('apex2'));
    expect(hashString('')).toBeGreaterThanOrEqual(0);
    expect(Number.isInteger(hashString('monza'))).toBe(true);
  });

  it('repeats the same sequence for the same seed, in [0, 1)', () => {
    const a = mulberry32(42);
    const b = mulberry32(42);
    for (let i = 0; i < 1000; i++) {
      const v = a();
      expect(v).toBe(b());
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
    expect(mulberry32(1)()).not.toBe(mulberry32(2)());
  });

  it('Rng.int stays within inclusive bounds', () => {
    const r = new Rng(7);
    const seen = new Set<number>();
    for (let i = 0; i < 500; i++) {
      const v = r.int(3, 6);
      expect(v).toBeGreaterThanOrEqual(3);
      expect(v).toBeLessThanOrEqual(6);
      seen.add(v);
    }
    expect(seen.size).toBe(4);
  });
});

describe('?seed= handling', () => {
  it('cleans and caps seed text', () => {
    expect(normalizeSeed(' 12345 ')).toBe('12345');
    expect(normalizeSeed('monza')).toBe('monza');
    expect(normalizeSeed('<script>')).toBe('script');
    expect(normalizeSeed('x'.repeat(100))).toHaveLength(32);
  });

  it('rejects missing or empty seeds', () => {
    expect(normalizeSeed(null)).toBeNull();
    expect(normalizeSeed(undefined)).toBeNull();
    expect(normalizeSeed('   ')).toBeNull();
    expect(normalizeSeed('%%%')).toBeNull();
  });

  it('makes 6 digit random seeds', () => {
    expect(randomSeed(() => 0)).toBe('100000');
    expect(randomSeed(() => 0.999999)).toBe('999999');
    expect(randomSeed()).toMatch(/^\d{6}$/);
  });
});
