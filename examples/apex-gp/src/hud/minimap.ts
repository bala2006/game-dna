/**
 * Minimap: a static track layer drawn on resize and a car layer redrawn per frame.
 * Top-down view with +Z up on screen. Seen from above, +X is screen-left (contracts: +X is the driver's
 * left at heading 0), so a left turn on track is a left turn on the map.
 */
import type { CarState } from '../contracts';
import type { Track } from '../track/track';
import { cssColor } from './format';

export interface MapBounds { minX: number; maxX: number; minZ: number; maxZ: number }

export interface MapTransform {
  scale: number;
  /** World (x, z) to canvas pixels. */
  toScreen(x: number, z: number): [number, number];
}

export function trackBounds(track: Pick<Track, 'samples'>): MapBounds {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const s of track.samples) {
    if (s.x < minX) minX = s.x;
    if (s.x > maxX) maxX = s.x;
    if (s.z < minZ) minZ = s.z;
    if (s.z > maxZ) maxZ = s.z;
  }
  return { minX, maxX, minZ, maxZ };
}

/** Fits the bounds into w x h pixels with `pad` pixels on every side, centered. */
export function mapTransform(b: MapBounds, w: number, h: number, pad: number): MapTransform {
  const ww = Math.max(1, b.maxX - b.minX), wh = Math.max(1, b.maxZ - b.minZ);
  const scale = Math.max(1e-6, Math.min((w - 2 * pad) / ww, (h - 2 * pad) / wh));
  const offX = (w - ww * scale) / 2, offY = (h - wh * scale) / 2;
  return {
    scale,
    toScreen: (x, z) => [offX + (b.maxX - x) * scale, offY + (b.maxZ - z) * scale],
  };
}

export interface Minimap {
  el: HTMLElement;
  draw(cars: readonly CarState[]): void;
  dispose(): void;
}

export function createMinimap(track: Track): Minimap {
  const bounds = trackBounds(track);
  const el = document.createElement('div');
  el.className = 'ah-mm hud';
  el.id = 'ah-minimap';
  el.setAttribute('aria-hidden', 'true');
  // Plate keeps the world aspect so the track fills it.
  el.style.aspectRatio = `${(bounds.maxX - bounds.minX + 120).toFixed(0)} / ${(bounds.maxZ - bounds.minZ + 120).toFixed(0)}`;
  const base = document.createElement('canvas');
  const dots = document.createElement('canvas');
  base.className = 'ah-mm-c';
  dots.className = 'ah-mm-c';
  el.append(base, dots);
  const bctx = base.getContext('2d');
  const dctx = dots.getContext('2d');

  let w = 0, h = 0, dpr = 1, k = 1;
  let tf: MapTransform | null = null;

  function resize(cssW: number, cssH: number): void {
    dpr = Math.min(2, globalThis.devicePixelRatio || 1);
    w = Math.max(1, Math.round(cssW * dpr));
    h = Math.max(1, Math.round(cssH * dpr));
    base.width = dots.width = w;
    base.height = dots.height = h;
    k = Math.max(0.6, cssH / 200) * dpr;
    tf = mapTransform(bounds, w, h, 10 * k);
    drawBase();
  }

  function drawBase(): void {
    if (!bctx || !tf) return;
    bctx.clearRect(0, 0, w, h);
    bctx.lineJoin = 'round';
    bctx.lineCap = 'round';
    bctx.beginPath();
    const ss = track.samples;
    for (let i = 0; i < ss.length; i += 2) {
      const [px, py] = tf.toScreen(ss[i].x, ss[i].z);
      if (i === 0) bctx.moveTo(px, py); else bctx.lineTo(px, py);
    }
    bctx.closePath();
    bctx.strokeStyle = 'rgba(0,0,0,0.8)';
    bctx.lineWidth = 8 * k;
    bctx.stroke();
    bctx.strokeStyle = '#d9dde3';
    bctx.lineWidth = 4 * k;
    bctx.stroke();
    // start/finish line across the track
    const s0 = ss[0];
    const half = 7 * k / tf.scale; // world meters giving ~7 px half-length
    const [ax, ay] = tf.toScreen(s0.x + s0.nx * half, s0.z + s0.nz * half);
    const [bx, by] = tf.toScreen(s0.x - s0.nx * half, s0.z - s0.nz * half);
    bctx.beginPath();
    bctx.moveTo(ax, ay);
    bctx.lineTo(bx, by);
    bctx.strokeStyle = '#000';
    bctx.lineWidth = 4.5 * k;
    bctx.lineCap = 'butt';
    bctx.stroke();
    bctx.strokeStyle = '#fff';
    bctx.lineWidth = 2.2 * k;
    bctx.stroke();
  }

  let ro: ResizeObserver | null = null;
  let measured = false;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver((entries) => {
      const r = entries[0]?.contentRect;
      if (r && r.width > 0 && r.height > 0) { measured = true; resize(r.width, r.height); }
    });
    ro.observe(el);
  }

  const colors = new Map<number, string>();
  const colorOf = (c: CarState) => {
    let s = colors.get(c.livery.primary);
    if (!s) { s = cssColor(c.livery.primary); colors.set(c.livery.primary, s); }
    return s;
  };

  function draw(cars: readonly CarState[]): void {
    if (!measured) {
      // No ResizeObserver: measure once when attached.
      if (ro || !el.isConnected) return;
      const cw = el.clientWidth, ch = el.clientHeight;
      if (cw <= 0 || ch <= 0) return;
      measured = true;
      resize(cw, ch);
    }
    if (!dctx || !tf) return;
    dctx.clearRect(0, 0, w, h);
    dctx.lineWidth = 1.2 * k;
    dctx.strokeStyle = '#fff';
    let player: CarState | null = null;
    for (const c of cars) {
      if (c.isPlayer) { player = c; continue; }
      const [px, py] = tf.toScreen(c.x, c.z);
      dctx.beginPath();
      dctx.arc(px, py, 3.4 * k, 0, Math.PI * 2);
      dctx.fillStyle = colorOf(c);
      dctx.fill();
      dctx.stroke();
    }
    if (player) {
      const [px, py] = tf.toScreen(player.x, player.z);
      // forward in world (sin h, cos h) maps to screen (-sin h, -cos h)
      const fx = -Math.sin(player.heading), fy = -Math.cos(player.heading);
      const L = 7.5 * k, W = 4.8 * k;
      dctx.beginPath();
      dctx.moveTo(px + fx * L, py + fy * L);
      dctx.lineTo(px - fx * L * 0.6 - fy * W, py - fy * L * 0.6 + fx * W);
      dctx.lineTo(px - fx * L * 0.25, py - fy * L * 0.25);
      dctx.lineTo(px - fx * L * 0.6 + fy * W, py - fy * L * 0.6 - fx * W);
      dctx.closePath();
      dctx.fillStyle = colorOf(player);
      dctx.lineWidth = 2 * k;
      dctx.fill();
      dctx.stroke();
    }
  }

  return {
    el,
    draw,
    dispose() { ro?.disconnect(); el.remove(); },
  };
}
