/**
 * The land around the circuit as a pure height function: the road follows the track's gentle
 * elevation profile, the ground stays level with it out past the barriers, then blends into seeded
 * hills and a ring of far ridges. Scenery, trees and the camera all sample this one function.
 */
import { createNoise, deriveSeed, smoothstep } from './kit/random.js';
import { createPathIndex, type GroundPoint } from './kit/world.js';
import { BARRIER, type Track } from './track.js';

/** Ground stays level with the road this far from the centerline, meters. */
export const FLAT_WIDTH = BARRIER + 4;
/** Then blends into the hills over this distance, meters. */
export const BLEND = 70;

export interface Terrain {
  height(x: number, z: number): number;
  /** Distance from the centerline, using a coarse copy of it (good to about 0.1 m). */
  roadDistance(x: number, z: number): number;
  /** Half size of the terrain square, meters. */
  extent: number;
  /** Fractal mask for forest density, 0 to 1. */
  forest(x: number, z: number): number;
}

export function createTerrain(track: Track): Terrain {
  const noise = createNoise(deriveSeed(track.seed, 'terrain'));
  const coarse: GroundPoint[] = track.points.filter((_, i) => i % 3 === 0);
  const coarseS = coarse.map((_, i) => track.frames.distance[i * 3] ?? 0);
  const index = createPathIndex(coarse, { closed: true, cell: 48 });
  let reach = 0;
  for (const p of track.points) reach = Math.max(reach, Math.abs(p.x), Math.abs(p.z));
  const extent = Math.ceil((reach + 520) / 100) * 100;
  const n = coarse.length, L = track.length;
  // Cells within two cells (96 m) of the road; outside them the road is too far to matter, which
  // skips the path index's brute-force fallback for most of the map.
  const CELL = 48, nearCells = new Set<string>();
  for (const p of track.points) {
    const cx = Math.floor(p.x / CELL), cz = Math.floor(p.z / CELL);
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) nearCells.add(`${cx + i},${cz + j}`);
  }
  const FAR = { d: 1e4, s: 0 };
  const near = (x: number, z: number) => {
    if (!nearCells.has(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`)) return FAR;
    const hit = index.nearest(x, z);
    const s0 = coarseS[hit.index] ?? 0, s1 = hit.index + 1 < n ? coarseS[hit.index + 1] ?? L : L;
    return { d: hit.distance, s: s0 + (s1 - s0) * hit.t };
  };
  const hills = (x: number, z: number) => {
    const h = (noise.fbm(x / 230, z / 230, 21, 5) - 0.42) * 2 * 34;
    const r = Math.hypot(x, z), ring = smoothstep(reach + 120, extent - 60, r);
    return h + ring * (0.4 + noise.fbm(x / 420, z / 420, 33, 4)) * 150;
  };
  return {
    extent,
    roadDistance: (x, z) => near(x, z).d,
    height(x, z) {
      const { d, s } = near(x, z), road = track.elevation(s);
      const k = smoothstep(FLAT_WIDTH, FLAT_WIDTH + BLEND, d);
      return k === 0 ? road : road + (hills(x, z) - road) * k;
    },
    forest: (x, z) => noise.fbm(x / 95, z / 95, 51, 3),
  };
}
