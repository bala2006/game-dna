// Deterministic pseudo-random number generation.
// Seeds the whole village layout so the same `?seed=` always rebuilds the same map.

export type Rng = () => number;

/** mulberry32: a tiny, fast, deterministic PRNG returning floats in [0, 1). */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return function (): number {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** FNV-1a 32-bit hash so arbitrary string seeds map to a stable uint32. */
export function hashSeed(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Turns a raw `?seed=` string (or anything) into a uint32 seed. */
export function parseSeed(input: string | null | undefined): number {
  if (input == null || input === '') return 0x1a2b3c4d;
  const trimmed = String(input).trim();
  // Pure integer seeds are used directly; everything else is hashed.
  if (/^\d+$/.test(trimmed)) return Number(trimmed) >>> 0;
  return hashSeed(trimmed);
}

/** Convenience: build an Rng straight from a seed string. */
export function createRng(seedInput: string | null | undefined): Rng {
  return mulberry32(parseSeed(seedInput));
}

/** Uniform float in [min, max). */
export function randRange(rng: Rng, min: number, max: number): number {
  return min + (max - min) * rng();
}

/** Uniform integer in [min, max] inclusive. */
export function randInt(rng: Rng, min: number, max: number): number {
  return Math.floor(randRange(rng, min, max + 1));
}

/** In-place Fisher–Yates shuffle driven by the deterministic rng. */
export function shuffle<T>(rng: Rng, arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}
