/**
 * Every texture in Last Light, generated from seeded noise at load. Colour maps are sRGB, roughness and
 * normal maps linear (the Kit's `proceduralSurface` tags them). Each set is made once and shared.
 */
import * as THREE from 'three';
import { createNoise, clamp, smoothstep } from './kit/random.js';
import { canvasTexture, proceduralSurface, type Surface } from './kit/stage.js';

export interface SurfaceSet {
  plaster: Surface;
  timber: Surface;
  roof: Surface;
  stone: Surface;
  ground: Surface;
  bark: Surface;
  glow: THREE.CanvasTexture;
}

const frac = (v: number) => v - Math.floor(v);

/** Lime plaster: soft blotches, fine grain, a few hairline cracks. Neutral warm white, tinted per material. */
function plaster(seed: number, size: number): Surface {
  const n = createNoise(seed);
  return proceduralSurface({ size, normalStrength: 1.6, sample: (x, y, u, v) => {
    const blotch = n.fbm(u * 5, v * 5, 1, 4, 5), grain = n.hash(x, y, 2), crack = Math.abs(n.fbm(u * 9, v * 9, 3, 3, 9) - 0.5);
    const line = smoothstep(0.012, 0, crack) * 0.5;
    const g = 0.8 + 0.09 * (blotch - 0.5) + 0.03 * (grain - 0.5) - 0.12 * line;
    return { h: 0.5 * blotch + 0.25 * grain - line, r: g * 1.02, g: g * 0.99, b: g * 0.94, rough: 0.9 + 0.06 * grain };
  } });
}

/** Weathered planks running along u, about four boards per repeat. */
function timber(seed: number, size: number): Surface {
  const n = createNoise(seed);
  return proceduralSurface({ size, normalStrength: 2.2, sample: (x, y, u, v) => {
    const board = Math.floor(v * 4), within = frac(v * 4);
    const seam = smoothstep(0.04, 0, within) + smoothstep(0.96, 1, within);
    const grain = n.fbm(u * 2, v * 40 + board * 3.1, 4 + board, 3, 0);
    const streak = n.value(u * 64, v * 4 + board * 7, 6, 64);
    const g = 0.42 + 0.12 * (grain - 0.5) + 0.06 * (streak - 0.5) + 0.04 * (n.hash(board, 0, 7) - 0.5) - 0.18 * seam;
    return { h: grain * 0.6 - seam, r: g * 1.08, g: g * 0.86, b: g * 0.66, rough: 0.82 + 0.1 * grain };
  } });
}

/** Clay roof tiles in staggered rows; colour is tinted per material. */
function roofTiles(seed: number, size: number): Surface {
  const n = createNoise(seed);
  return proceduralSurface({ size, normalStrength: 2.6, sample: (x, y, u, v) => {
    const rows = 8, row = Math.floor(v * rows), cols = 6, shift = (row % 2) * 0.5;
    const cu = frac(u * cols + shift), cv = frac(v * rows);
    const edge = smoothstep(0.08, 0, cu) + smoothstep(0.92, 1, cu);
    const lip = cv; // each tile rises toward its lower edge
    const tile = n.hash(Math.floor(u * cols + shift), row, 9);
    const moss = smoothstep(0.62, 0.8, n.fbm(u * 3, v * 3, 10, 3, 3)) * 0.35;
    const g = 0.55 + 0.12 * (tile - 0.5) - 0.2 * edge - 0.08 * (1 - lip);
    return { h: lip * 0.8 - edge, r: g * (1 - moss * 0.4), g: g * (0.98 + moss * 0.2), b: g * (0.95 - moss * 0.3), rough: 0.78 + 0.15 * moss };
  } });
}

/** Rough fieldstone with mortar joints. */
function stone(seed: number, size: number): Surface {
  const n = createNoise(seed);
  return proceduralSurface({ size, normalStrength: 2.4, sample: (x, y, u, v) => {
    const rows = 5, row = Math.floor(v * rows), shift = n.hash(row, 1, 11) * 0.5;
    const cols = 3 + Math.floor(n.hash(row, 2, 12) * 2), cu = frac(u * cols + shift), cv = frac(v * rows);
    const mortar = Math.max(smoothstep(0.06, 0, cu) + smoothstep(0.94, 1, cu), smoothstep(0.08, 0, cv) + smoothstep(0.92, 1, cv));
    const id = n.hash(Math.floor(u * cols + shift), row, 13), bump = n.fbm(u * 16, v * 16, 14, 3, 16);
    const g = clamp(0.46 + 0.14 * (id - 0.5) + 0.08 * (bump - 0.5) - 0.18 * mortar, 0.15, 0.9);
    return { h: (1 - mortar) * (0.6 + 0.4 * bump), r: g * 1.02, g: g, b: g * 0.95, rough: 0.86 + 0.1 * mortar };
  } });
}

/** Neutral ground detail that multiplies the vertex colours: clods, tufts and pebbles at 4 m per repeat. */
function ground(seed: number, size: number): Surface {
  const n = createNoise(seed);
  return proceduralSurface({ size, normalStrength: 2, sample: (x, y, u, v) => {
    const clod = n.fbm(u * 8, v * 8, 15, 4, 8), tuft = n.fbm(u * 48, v * 48, 16, 2, 48), grain = n.hash(x, y, 17);
    const pebble = smoothstep(0.93, 0.97, n.value(u * 96, v * 96, 18, 96));
    const g = 0.82 + 0.12 * (clod - 0.5) + 0.08 * (tuft - 0.5) + 0.05 * (grain - 0.5) + 0.12 * pebble;
    return { h: 0.5 * clod + 0.3 * tuft + 0.4 * pebble, r: g, g: g, b: g * 0.97, rough: 0.92 - 0.2 * pebble };
  } });
}

/** Furrowed bark running along v. */
function bark(seed: number, size: number): Surface {
  const n = createNoise(seed);
  return proceduralSurface({ size, normalStrength: 2.8, sample: (x, y, u, v) => {
    const furrow = n.fbm(u * 12, v * 3, 19, 4, 12), g = 0.2 + 0.1 * furrow + 0.03 * (n.hash(x, y, 20) - 0.5);
    return { h: furrow, r: g * 1.1, g: g * 0.92, b: g * 0.78, rough: 0.95 };
  } });
}

/** Soft round dot for sparks and fireflies. */
function glowDot(): THREE.CanvasTexture {
  return canvasTexture(64, 64, (g, w, h) => {
    const grad = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.25, 'rgba(255,240,200,0.8)');
    grad.addColorStop(1, 'rgba(255,200,120,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  });
}

export function createSurfaces(seed: number, low: boolean): SurfaceSet {
  const s = low ? 128 : 256;
  return {
    plaster: plaster(seed + 1, s),
    timber: timber(seed + 2, s),
    roof: roofTiles(seed + 3, s),
    stone: stone(seed + 4, s),
    ground: ground(seed + 5, low ? 256 : 512),
    bark: bark(seed + 6, low ? 64 : 128),
    glow: glowDot(),
  };
}

/** Standard material over a surface set, with the maps' repeats in metres handled by the geometry's UVs. */
export function surfaceMaterial(s: Surface, params: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ map: s.map, roughnessMap: s.roughnessMap, normalMap: s.normalMap, roughness: 1, metalness: 0, ...params });
}
