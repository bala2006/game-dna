/**
 * Procedural texture images as raw RGBA buffers. Pure functions (no DOM, no WebGL),
 * so they are deterministic and testable; textures.ts uploads them to the GPU.
 */
import { mulberry32 } from '../core/rng';

export interface PixelImage {
  width: number;
  height: number;
  data: Uint8ClampedArray<ArrayBuffer>;
}

function createImage(width: number, height: number): PixelImage {
  return { width, height, data: new Uint8ClampedArray(width * height * 4) };
}

function put(img: PixelImage, x: number, y: number, r: number, g: number, b: number, a = 255): void {
  const i = (y * img.width + x) * 4;
  img.data[i] = r;
  img.data[i + 1] = g;
  img.data[i + 2] = b;
  img.data[i + 3] = a;
}

/** Value noise that repeats every `period` lattice cells, so textures tile without seams. */
function tileNoise(seed: number, period: number): (x: number, y: number) => number {
  const rand = mulberry32(seed);
  const table = new Float32Array(period * period);
  for (let i = 0; i < table.length; i++) table[i] = rand();
  const at = (ix: number, iy: number) => table[(((iy % period) + period) % period) * period + (((ix % period) + period) % period)];
  return (x: number, y: number) => {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = x - x0;
    const fy = y - y0;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const a = at(x0, y0);
    const b = at(x0 + 1, y0);
    const c = at(x0, y0 + 1);
    const d = at(x0 + 1, y0 + 1);
    return (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
  };
}

/** Tileable fractal noise in [0, 1] over an image of `size` pixels. */
function tileFbm(seed: number, size: number, basePeriod: number, octaves: number): (x: number, y: number) => number {
  const layers = Array.from({ length: octaves }, (_, o) => ({
    n: tileNoise(seed + o * 101, basePeriod << o),
    scale: (basePeriod << o) / size,
    amp: Math.pow(0.5, o),
  }));
  const norm = layers.reduce((s, l) => s + l.amp, 0);
  return (x: number, y: number) => {
    let v = 0;
    for (const l of layers) v += l.n(x * l.scale, y * l.scale) * l.amp;
    return v / norm;
  };
}

/**
 * Asphalt across the full road width (u = 0..1 left to right), repeating along the road.
 * Includes white edge lines and a dashed centre line.
 */
export function asphaltPixels(size = 256): PixelImage {
  const img = createImage(size, size);
  const rand = mulberry32(11);
  const n = tileFbm(21, size, 4, 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      let g = 62 + (n(x, y) - 0.5) * 26 + (rand() - 0.5) * 22;
      if (rand() < 0.015) g += 30; // stone chips
      // Darker racing line wear.
      const wear = Math.exp(-Math.pow((u - 0.32) / 0.08, 2)) + Math.exp(-Math.pow((u - 0.68) / 0.08, 2));
      g -= wear * 7;
      let r = g;
      let gg = g;
      let b = g + 3;
      const edge = (u > 0.03 && u < 0.055) || (u > 0.945 && u < 0.97);
      const centre = u > 0.493 && u < 0.507 && v < 0.5;
      if (edge || centre) {
        const paint = 215 + (rand() - 0.5) * 30;
        r = paint;
        gg = paint;
        b = paint - 4;
      }
      put(img, x, y, r, gg, b);
    }
  }
  return img;
}

export function grassPixels(size = 256): PixelImage {
  const img = createImage(size, size);
  const rand = mulberry32(31);
  const n = tileFbm(41, size, 4, 4);
  const patches = tileFbm(51, size, 2, 2);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const v = n(x, y);
      const p = patches(x, y);
      const blade = rand();
      let r = 70 + v * 40 + p * 25;
      let g = 120 + v * 50 + p * 20;
      let b = 45 + v * 20;
      if (blade < 0.08) {
        r += 25;
        g += 30;
      } else if (blade > 0.94) {
        r -= 20;
        g -= 25;
        b -= 10;
      }
      put(img, x, y, r, g, b);
    }
  }
  return img;
}

/** Red and white kerb blocks along v. */
export function curbPixels(): PixelImage {
  const img = createImage(32, 64);
  for (let y = 0; y < 64; y++) {
    for (let x = 0; x < 32; x++) {
      const red = y < 32;
      const shade = 1 - Math.abs(x - 16) / 64;
      if (red) put(img, x, y, 205 * shade, 30 * shade, 30 * shade);
      else put(img, x, y, 238 * shade, 238 * shade, 238 * shade);
    }
  }
  return img;
}

/** Crash barrier: alternating red and white panels along v, dark rails at the top and bottom. */
export function barrierPixels(): PixelImage {
  const img = createImage(32, 64);
  for (let y = 0; y < 64; y++) {
    for (let x = 0; x < 32; x++) {
      const rail = x < 3 || x > 28;
      const red = y < 32;
      if (rail) put(img, x, y, 70, 72, 78);
      else if (red) put(img, x, y, 200, 36, 36);
      else put(img, x, y, 235, 235, 235);
    }
  }
  return img;
}

export function checkerPixels(cells = 8, size = 64): PixelImage {
  const img = createImage(size, size);
  const cell = size / cells;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const on = (Math.floor(x / cell) + Math.floor(y / cell)) % 2 === 0;
      const c = on ? 240 : 22;
      put(img, x, y, c, c, c);
    }
  }
  return img;
}

export const SKY_ZENITH: [number, number, number] = [62, 120, 205];
export const SKY_HORIZON: [number, number, number] = [196, 218, 236];

/**
 * Equirectangular sky. Row 0 is straight down, the last row straight up
 * (matches three.js sphere UVs with flipY off). Soft clouds that wrap around horizontally.
 */
export function skyPixels(width = 512, height = 256): PixelImage {
  const img = createImage(width, height);
  const clouds = tileFbm(61, width, 8, 5);
  const ground: [number, number, number] = [150, 172, 168];
  for (let y = 0; y < height; y++) {
    const v = y / (height - 1); // 0 = nadir, 1 = zenith
    const elev = (v - 0.5) * 2; // -1..1
    for (let x = 0; x < width; x++) {
      let r: number, g: number, b: number;
      if (elev >= 0) {
        const t = Math.pow(elev, 0.55);
        r = SKY_HORIZON[0] + (SKY_ZENITH[0] - SKY_HORIZON[0]) * t;
        g = SKY_HORIZON[1] + (SKY_ZENITH[1] - SKY_HORIZON[1]) * t;
        b = SKY_HORIZON[2] + (SKY_ZENITH[2] - SKY_HORIZON[2]) * t;
        // Clouds: stretched horizontally, fading out near the horizon and the zenith.
        const c = clouds(x, y * 2.2);
        const amount = Math.max(0, (c - 0.5) * 2.6) * Math.min(1, elev * 6) * (1 - elev * 0.6);
        const a = Math.min(1, amount);
        r += (250 - r) * a;
        g += (252 - g) * a;
        b += (255 - b) * a;
      } else {
        const t = Math.min(1, -elev * 4);
        r = SKY_HORIZON[0] + (ground[0] - SKY_HORIZON[0]) * t;
        g = SKY_HORIZON[1] + (ground[1] - SKY_HORIZON[1]) * t;
        b = SKY_HORIZON[2] + (ground[2] - SKY_HORIZON[2]) * t;
      }
      put(img, x, y, r, g, b);
    }
  }
  return img;
}

export function tirePixels(): PixelImage {
  const img = createImage(64, 16);
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 64; x++) {
      const groove = x % 8 < 2 && y > 2 && y < 13;
      const c = groove ? 14 : 34 + ((x * 7 + y * 13) % 5);
      put(img, x, y, c, c, c + 2);
    }
  }
  return img;
}

/** Soft dark blob used as a cheap contact shadow under the car. */
export function blobPixels(size = 64): PixelImage {
  const img = createImage(size, size);
  const c = (size - 1) / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const d = Math.min(1, Math.hypot((x - c) / c, (y - c) / c));
      const a = Math.pow(1 - d, 1.6) * 200;
      put(img, x, y, 0, 0, 0, a);
    }
  }
  return img;
}
