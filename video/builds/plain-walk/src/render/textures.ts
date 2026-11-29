// Every texture is painted on a canvas at runtime. No image files are loaded.

import * as THREE from 'three';
import { makeNoise2D, mulberry32, Rand } from '../sim/rng';

function canvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('2D canvas not available');
  return [c, ctx];
}

function finish(c: HTMLCanvasElement, repeat = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

/** Fill with tileable per-pixel noise between two grey levels. */
function noiseFill(ctx: CanvasRenderingContext2D, size: number, rand: Rand, lo: number, hi: number, scale: number) {
  const noise = makeNoise2D(rand);
  const img = ctx.createImageData(size, size);
  const period = size / scale;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Tileable noise: blend four wrapped samples.
      const u = x / scale;
      const v = y / scale;
      const fx = x / size;
      const fy = y / size;
      const n =
        noise(u, v) * (1 - fx) * (1 - fy) +
        noise(u - period, v) * fx * (1 - fy) +
        noise(u, v - period) * (1 - fx) * fy +
        noise(u - period, v - period) * fx * fy;
      const g = lo + (hi - lo) * (0.5 + 0.5 * n) + (rand() - 0.5) * 18;
      const i = (y * size + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = Math.max(0, Math.min(255, g));
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

/** Near-white grass detail; the terrain's vertex colours give the hue. */
export function grassTexture(seed: number): THREE.CanvasTexture {
  const rand = mulberry32(seed);
  const S = 256;
  const [c, ctx] = canvas(S);
  noiseFill(ctx, S, rand, 190, 245, 24);
  for (let i = 0; i < 2600; i++) {
    const x = rand() * S;
    const y = rand() * S;
    const l = 2 + rand() * 5;
    const g = 150 + rand() * 105;
    ctx.strokeStyle = `rgb(${g},${g},${g})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 3, y - l);
    ctx.stroke();
  }
  return finish(c);
}

export function barkTexture(seed: number): THREE.CanvasTexture {
  const rand = mulberry32(seed);
  const S = 128;
  const [c, ctx] = canvas(S);
  ctx.fillStyle = '#5a4030';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 90; i++) {
    const x = rand() * S;
    const g = 40 + rand() * 50;
    ctx.strokeStyle = `rgb(${g + 20},${g},${g - 15})`;
    ctx.lineWidth = 1 + rand() * 3;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    for (let y = 0; y <= S; y += 16) ctx.lineTo(x + (rand() - 0.5) * 4, y);
    ctx.stroke();
  }
  return finish(c);
}

export function leafTexture(seed: number): THREE.CanvasTexture {
  const rand = mulberry32(seed);
  const S = 128;
  const [c, ctx] = canvas(S);
  noiseFill(ctx, S, rand, 150, 230, 10);
  for (let i = 0; i < 500; i++) {
    const g = 120 + rand() * 135;
    ctx.fillStyle = `rgb(${g},${g},${g})`;
    ctx.beginPath();
    ctx.ellipse(rand() * S, rand() * S, 2 + rand() * 3, 1 + rand() * 2, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(c);
}

/** Plaster wall with a timber frame band; tinted per building by material colour. */
export function plasterTexture(seed: number): THREE.CanvasTexture {
  const rand = mulberry32(seed);
  const S = 256;
  const [c, ctx] = canvas(S);
  noiseFill(ctx, S, rand, 215, 250, 14);
  ctx.fillStyle = 'rgba(80,60,45,0.85)';
  ctx.fillRect(0, S - 14, S, 14); // sill beam
  ctx.fillRect(0, 0, 10, S); // corner post
  return finish(c);
}

export function plankTexture(seed: number): THREE.CanvasTexture {
  const rand = mulberry32(seed);
  const S = 256;
  const [c, ctx] = canvas(S);
  const rows = 8;
  for (let r = 0; r < rows; r++) {
    const g = 150 + rand() * 50;
    ctx.fillStyle = `rgb(${g},${g * 0.78},${g * 0.55})`;
    ctx.fillRect(0, (r * S) / rows, S, S / rows);
    ctx.strokeStyle = 'rgba(60,40,25,0.25)';
    for (let k = 0; k < 6; k++) {
      ctx.beginPath();
      const y = (r * S) / rows + rand() * (S / rows);
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(S * 0.3, y + rand() * 4 - 2, S * 0.6, y + rand() * 4 - 2, S, y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(40,25,15,0.8)';
    ctx.fillRect(0, (r * S) / rows, S, 2);
  }
  return finish(c);
}

export function roofTexture(seed: number): THREE.CanvasTexture {
  const rand = mulberry32(seed);
  const S = 256;
  const [c, ctx] = canvas(S);
  ctx.fillStyle = '#ddd';
  ctx.fillRect(0, 0, S, S);
  const rows = 10;
  const h = S / rows;
  for (let r = 0; r < rows; r++) {
    const off = r % 2 ? h / 2 : 0;
    for (let x = -h; x < S + h; x += h) {
      const g = 175 + rand() * 70;
      ctx.fillStyle = `rgb(${g},${g},${g})`;
      ctx.beginPath();
      ctx.roundRect(x + off + 1, r * h + 1, h - 2, h - 1, [0, 0, h / 2, h / 2]);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(0, r * h + h - 3, S, 3);
  }
  return finish(c);
}

export function windowTexture(): THREE.CanvasTexture {
  const S = 64;
  const [c, ctx] = canvas(S);
  ctx.fillStyle = '#e8e1d0';
  ctx.fillRect(0, 0, S, S);
  const grad = ctx.createLinearGradient(0, 0, S, S);
  grad.addColorStop(0, '#2c4a66');
  grad.addColorStop(0.5, '#4d7599');
  grad.addColorStop(1, '#1f3550');
  ctx.fillStyle = grad;
  ctx.fillRect(6, 6, S - 12, S - 12);
  ctx.fillStyle = '#e8e1d0';
  ctx.fillRect(S / 2 - 2, 6, 4, S - 12);
  ctx.fillRect(6, S / 2 - 2, S - 12, 4);
  return finish(c, false);
}

export function doorTexture(): THREE.CanvasTexture {
  const W = 64;
  const [c, ctx] = canvas(W * 2);
  ctx.fillStyle = '#6b4128';
  ctx.fillRect(0, 0, W * 2, W * 2);
  ctx.strokeStyle = '#3e2414';
  ctx.lineWidth = 4;
  for (let x = 16; x < W * 2; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, W * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#d8b25a';
  ctx.beginPath();
  ctx.arc(W * 1.6, W, 5, 0, Math.PI * 2);
  ctx.fill();
  return finish(c, false);
}

/** Soft radial glow for marker halos. */
export function glowTexture(): THREE.CanvasTexture {
  const S = 128;
  const [c, ctx] = canvas(S);
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,240,180,0.75)');
  g.addColorStop(0.6, 'rgba(255,200,90,0.18)');
  g.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return finish(c, false);
}

/** Vertical fade for the marker light beams. */
export function beamTexture(): THREE.CanvasTexture {
  const [c, ctx] = canvas(64);
  const g = ctx.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.5)');
  g.addColorStop(1, 'rgba(255,255,255,1)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return finish(c, false);
}

export function fabricTexture(seed: number): THREE.CanvasTexture {
  const rand = mulberry32(seed);
  const S = 64;
  const [c, ctx] = canvas(S);
  noiseFill(ctx, S, rand, 205, 245, 6);
  ctx.strokeStyle = 'rgba(0,0,0,0.06)';
  for (let i = 0; i < S; i += 3) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, S);
    ctx.stroke();
  }
  return finish(c);
}
