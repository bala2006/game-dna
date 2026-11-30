/**
 * Every texture in the game, generated from the seed at load. Color maps are sRGB; roughness and
 * normal maps stay linear (`proceduralSurface` and `canvasTexture({ srgb: false })` handle both).
 * Tileable noise passes `period` equal to its frequency, so repeats have no seam.
 */
import type * as THREE from 'three';
import { createNoise, clamp } from './kit/random.js';
import { canvasTexture, proceduralSurface, type Surface } from './kit/stage.js';

/** Grey asphalt with blotches, aggregate grain and sparse light stones. */
export function asphaltSurface(seed: number, size = 512): Surface {
  const n = createNoise(seed ^ 0xa5a5);
  return proceduralSurface({
    size, normalStrength: 1.6,
    sample: (x, y, u, v) => {
      const grain = n.hash(x, y, 3), blotch = n.fbm(u * 6, v * 6, 5, 4, 6), mid = n.fbm(u * 24, v * 24, 9, 3, 24);
      const stone = grain > 0.955 ? 0.09 : 0;
      const g = 0.25 + 0.06 * (blotch - 0.5) + 0.035 * (mid - 0.5) + 0.05 * (grain - 0.5) + stone;
      return { h: 0.55 * mid + 0.45 * grain, r: g * 0.98, g, b: g * 1.03, rough: clamp(0.8 + 0.12 * grain - 0.14 * (blotch - 0.5), 0.55, 0.95) };
    },
  });
}

/** Light, nearly neutral grass detail: vertex colors on the terrain carry the hue and multiply this. */
export function grassSurface(seed: number, size = 512): Surface {
  const n = createNoise(seed ^ 0x5a5a);
  return proceduralSurface({
    size, normalStrength: 2.2,
    sample: (x, y, u, v) => {
      const blade = n.hash(x, y, 7), clump = n.fbm(u * 16, v * 16, 11, 3, 16), patch = n.fbm(u * 4, v * 4, 13, 3, 4);
      const g = 0.78 + 0.16 * (clump - 0.5) + 0.12 * (blade - 0.5) + 0.08 * (patch - 0.5);
      return { h: 0.6 * blade + 0.4 * clump, r: g * (0.97 + 0.06 * patch), g: g * 1.0, b: g * 0.86, rough: clamp(0.9 + 0.08 * blade, 0, 1) };
    },
  });
}

/** Black and white squares for the start and finish line: `cols` across the road, two rows along it. */
export function checkerTexture(cols = 13, rows = 2): THREE.CanvasTexture {
  return canvasTexture(cols * 32, rows * 32, (g, w, h) => {
    const s = w / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      g.fillStyle = (r + c) % 2 === 0 ? '#f2f2ee' : '#1b1b1d';
      g.fillRect(c * s, (r * h) / rows, s, h / rows);
    }
  }, { anisotropy: 4 });
}

/** A red corner board with white chevrons pointing left (flip the mesh for right-hand corners). */
export function chevronTexture(): THREE.CanvasTexture {
  return canvasTexture(256, 96, (g, w, h) => {
    g.fillStyle = '#c3221c';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#f4f1ea';
    for (let k = 0; k < 3; k++) {
      const x = 40 + k * 70;
      g.beginPath();
      g.moveTo(x + 34, 10);
      g.lineTo(x, h / 2);
      g.lineTo(x + 34, h - 10);
      g.lineTo(x + 56, h - 10);
      g.lineTo(x + 22, h / 2);
      g.lineTo(x + 56, 10);
      g.closePath();
      g.fill();
    }
    g.strokeStyle = '#f4f1ea';
    g.lineWidth = 6;
    g.strokeRect(3, 3, w - 6, h - 6);
  }, { anisotropy: 4 });
}

/** The gantry banner. */
export function bannerTexture(text: string): THREE.CanvasTexture {
  return canvasTexture(1024, 128, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1d2230');
    grad.addColorStop(1, '#0f121a');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffb648';
    g.fillRect(0, h - 12, w, 12);
    g.font = '900 78px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#f5f3ee';
    g.fillText(text, w / 2, h / 2 - 4);
  }, { anisotropy: 4 });
}

/** A soft tire-mark strip: dark in the middle, fading at the edges. */
export function skidTexture(): THREE.CanvasTexture {
  return canvasTexture(32, 64, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, 'rgba(18,18,18,0)');
    grad.addColorStop(0.25, 'rgba(18,18,18,0.85)');
    grad.addColorStop(0.75, 'rgba(18,18,18,0.85)');
    grad.addColorStop(1, 'rgba(18,18,18,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  }, { anisotropy: 1 });
}

/** A radial blur disc that stands in for wheel spokes at speed. */
export function wheelBlurTexture(): THREE.CanvasTexture {
  return canvasTexture(128, 128, (g, w) => {
    const c = w / 2;
    const grad = g.createRadialGradient(c, c, 4, c, c, c);
    grad.addColorStop(0, 'rgba(225,228,232,0.95)');
    grad.addColorStop(0.25, 'rgba(160,165,172,0.75)');
    grad.addColorStop(0.8, 'rgba(70,74,80,0.7)');
    grad.addColorStop(1, 'rgba(40,42,46,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(c, c, c, 0, Math.PI * 2);
    g.fill();
  }, { anisotropy: 1 });
}
