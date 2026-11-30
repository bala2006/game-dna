/** Seeded 2D value noise and fractal sums, used for hills and textures. */

function lattice(ix: number, iy: number, seed: number): number {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263) ^ Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return ((h >>> 0) / 4294967295) * 2 - 1;
}

function fade(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export type Noise2D = (x: number, y: number) => number;

/** Smooth value noise in roughly [-1, 1]. */
export function valueNoise(seed: number): Noise2D {
  const s = seed | 0;
  return (x: number, y: number) => {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = fade(x - x0);
    const fy = fade(y - y0);
    const a = lattice(x0, y0, s);
    const b = lattice(x0 + 1, y0, s);
    const c = lattice(x0, y0 + 1, s);
    const d = lattice(x0 + 1, y0 + 1, s);
    const top = a + (b - a) * fx;
    const bottom = c + (d - c) * fx;
    return top + (bottom - top) * fy;
  };
}

/** Fractal Brownian motion: `octaves` layers of value noise, normalised to about [-1, 1]. */
export function fbm(seed: number, octaves = 4, lacunarity = 2, gain = 0.5): Noise2D {
  const layers: Noise2D[] = [];
  for (let i = 0; i < octaves; i++) layers.push(valueNoise(seed + i * 7919));
  let norm = 0;
  let amp = 1;
  for (let i = 0; i < octaves; i++) {
    norm += amp;
    amp *= gain;
  }
  return (x: number, y: number) => {
    let sum = 0;
    let a = 1;
    let f = 1;
    for (let i = 0; i < octaves; i++) {
      sum += a * layers[i](x * f, y * f);
      a *= gain;
      f *= lacunarity;
    }
    return sum / norm;
  };
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
