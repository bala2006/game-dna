/** Deterministic random numbers and seed handling. No Math.random in here. */

/** FNV-1a string hash with a final avalanche step, returns an unsigned 32-bit integer. */
export function hashString(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** mulberry32: small, fast, good-enough PRNG. Returns floats in [0, 1). */
export function mulberry32(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Rng {
  private readonly nextFn: () => number;

  constructor(seed: number) {
    this.nextFn = mulberry32(seed);
  }

  /** Float in [0, 1). */
  next(): number {
    return this.nextFn();
  }

  /** Float in [min, max). */
  range(min: number, max: number): number {
    return min + (max - min) * this.nextFn();
  }

  /** Integer in [min, max] (inclusive). */
  int(min: number, max: number): number {
    return min + Math.floor(this.nextFn() * (max - min + 1));
  }

  chance(p: number): boolean {
    return this.nextFn() < p;
  }
}

const SEED_MAX_LENGTH = 32;

/**
 * Cleans a `?seed=` value. Any printable text is accepted (so `?seed=monza` works),
 * trimmed and capped in length. Returns null when there is nothing usable.
 */
export function normalizeSeed(raw: string | null | undefined): string | null {
  if (raw == null) return null;
  const cleaned = raw
    .trim()
    .replace(/[^\w\-.]/g, '')
    .slice(0, SEED_MAX_LENGTH);
  return cleaned.length > 0 ? cleaned : null;
}

/** A fresh, human-friendly 6 digit seed. `rand` is injectable for tests. */
export function randomSeed(rand: () => number = Math.random): string {
  return String(100000 + Math.floor(rand() * 900000));
}
