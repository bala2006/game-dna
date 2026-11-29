import * as THREE from 'three';
import { BARRIER_OFFSET, ROAD_HALF_WIDTH } from '../core/constants';
import { rngFor } from '../core/rng';

/** Metres of road covered by one vertical repeat of the asphalt texture. */
export const ROAD_TEX_LENGTH = 12;

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable');
  return [c, ctx];
}

function toTexture(c: HTMLCanvasElement, anisotropy: number, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = anisotropy;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

function speckle(ctx: CanvasRenderingContext2D, w: number, h: number, count: number, rng: () => number, colors: string[]): void {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    const s = 1 + rng() * 2;
    ctx.fillRect(rng() * w, rng() * h, s, s);
  }
}

/**
 * Road surface across the full barrier-to-barrier width. U runs across the road
 * (0 = left barrier), V runs along it (one repeat = ROAD_TEX_LENGTH metres).
 */
export function asphaltTexture(seed: string, anisotropy: number): THREE.CanvasTexture {
  const W = 512;
  const H = 512;
  const [c, ctx] = makeCanvas(W, H);
  const rng = rngFor(seed, 'asphalt');
  const total = BARRIER_OFFSET * 2;
  const px = (m: number) => ((m + BARRIER_OFFSET) / total) * W;
  // Gravel shoulder.
  ctx.fillStyle = '#6f6a5f';
  ctx.fillRect(0, 0, W, H);
  speckle(ctx, W, H, 9000, rng, ['#7d776a', '#5e594f', '#8a8476', '#545047']);
  // Asphalt.
  const a0 = px(-ROAD_HALF_WIDTH);
  const a1 = px(ROAD_HALF_WIDTH);
  ctx.fillStyle = '#3b3d40';
  ctx.fillRect(a0, 0, a1 - a0, H);
  ctx.save();
  ctx.translate(a0, 0);
  speckle(ctx, a1 - a0, H, 14000, rng, ['#45474b', '#323437', '#4d4f53', '#2c2e30']);
  ctx.restore();
  // Tyre wear darkening in the racing lanes.
  for (const lane of [-3.2, 3.2]) {
    const g = ctx.createLinearGradient(px(lane - 1.6), 0, px(lane + 1.6), 0);
    g.addColorStop(0, 'rgba(20,20,22,0)');
    g.addColorStop(0.5, 'rgba(20,20,22,0.25)');
    g.addColorStop(1, 'rgba(20,20,22,0)');
    ctx.fillStyle = g;
    ctx.fillRect(px(lane - 1.6), 0, px(lane + 1.6) - px(lane - 1.6), H);
  }
  // Kerbs: alternating red/white blocks of 1.5 m just outside the asphalt.
  const kerbW = px(-ROAD_HALF_WIDTH + 0.9) - a0;
  const block = H / (ROAD_TEX_LENGTH / 1.5);
  for (let i = 0; i < ROAD_TEX_LENGTH / 1.5; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#c8202a' : '#f2f2f2';
    ctx.fillRect(a0 - kerbW, i * block, kerbW, block);
    ctx.fillRect(a1, i * block, kerbW, block);
  }
  // Edge lines.
  ctx.fillStyle = '#e9e9e4';
  const lw = (0.18 / total) * W;
  ctx.fillRect(px(-ROAD_HALF_WIDTH + 0.35), 0, lw, H);
  ctx.fillRect(px(ROAD_HALF_WIDTH - 0.35) - lw, 0, lw, H);
  // Dashed centre line: 3 m dash, 3 m gap.
  ctx.fillStyle = '#e7d36a';
  const dash = (3 / ROAD_TEX_LENGTH) * H;
  for (let y = 0; y < H; y += dash * 2) ctx.fillRect(W / 2 - lw / 2, y, lw, dash);
  const t = toTexture(c, anisotropy);
  t.wrapS = THREE.ClampToEdgeWrapping;
  return t;
}

/** Light grey-green grain multiplied over the terrain vertex colours. */
export function grassTexture(seed: string, anisotropy: number): THREE.CanvasTexture {
  const S = 256;
  const [c, ctx] = makeCanvas(S, S);
  const rng = rngFor(seed, 'grass');
  ctx.fillStyle = '#d8dccb';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 7000; i++) {
    const v = 170 + Math.floor(rng() * 85);
    ctx.fillStyle = `rgb(${v - 10},${v},${v - 25})`;
    const x = rng() * S;
    const y = rng() * S;
    ctx.fillRect(x, y, 1, 2 + rng() * 3);
  }
  return toTexture(c, anisotropy);
}

/** Armco-style barrier: grey rail with a red/white band. U along the barrier, V up. */
export function barrierTexture(anisotropy: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 64);
  ctx.fillStyle = '#b9bdc2';
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = '#9da2a8';
  ctx.fillRect(0, 10, 256, 6);
  ctx.fillRect(0, 48, 256, 6);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#d1242c' : '#f4f4f4';
    ctx.fillRect(i * 64, 22, 64, 20);
  }
  ctx.fillStyle = '#5a5e63';
  ctx.fillRect(0, 0, 256, 3);
  return toTexture(c, anisotropy);
}

export function checkerTexture(anisotropy: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 32);
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 2; y++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? '#111' : '#f5f5f5';
      ctx.fillRect(x * 16, y * 16, 16, 16);
    }
  }
  const t = toTexture(c, anisotropy);
  t.magFilter = THREE.NearestFilter;
  return t;
}

export function bannerTexture(text: string, bg: string, fg: string, anisotropy: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(1024, 128);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 128);
  ctx.fillStyle = fg;
  ctx.fillRect(0, 0, 1024, 8);
  ctx.fillRect(0, 120, 1024, 8);
  ctx.font = 'bold 78px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 512, 68);
  const t = toTexture(c, anisotropy);
  t.wrapS = THREE.ClampToEdgeWrapping;
  return t;
}

export function barkTexture(anisotropy: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(64, 128);
  const rng = rngFor('bark', 'bark');
  ctx.fillStyle = '#5a4030';
  ctx.fillRect(0, 0, 64, 128);
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = rng() > 0.5 ? '#43301f' : '#6b4e3a';
    ctx.fillRect(rng() * 64, 0, 1 + rng() * 2, 128);
  }
  return toTexture(c, anisotropy);
}
