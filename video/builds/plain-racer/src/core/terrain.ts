import { fbm, hashString, makeNoise2D, smoothstep } from './rng';
import type { Track } from './track';
import { BARRIER_OFFSET } from './constants';

/** Raw rolling-hill height field for a seed (before the road is cut in). */
export function makeBaseHeight(seed: string): (x: number, z: number) => number {
  const big = makeNoise2D(hashString(`${seed}|hills`));
  const small = makeNoise2D(hashString(`${seed}|bumps`));
  return (x: number, z: number) =>
    (fbm(big, x / 340, z / 340, 4) - 0.5) * 70 + (small(x / 55, z / 55) - 0.5) * 5;
}

export interface TerrainSample {
  /** Ground height in metres. */
  h: number;
  /** Distance from the track centreline in metres. */
  d: number;
}

/** Final ground: base hills, steeper ridges away from the road, flattened under the road. */
export class Terrain {
  readonly base: (x: number, z: number) => number;
  readonly bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  private readonly ridge: (x: number, z: number) => number;
  private readonly forestNoise: (x: number, z: number) => number;

  constructor(readonly track: Track, margin = 420) {
    this.base = makeBaseHeight(track.seed);
    this.ridge = makeNoise2D(hashString(`${track.seed}|ridge`));
    this.forestNoise = makeNoise2D(hashString(`${track.seed}|forest`));
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (let i = 0; i < track.n; i++) {
      minX = Math.min(minX, track.px[i]);
      maxX = Math.max(maxX, track.px[i]);
      minZ = Math.min(minZ, track.pz[i]);
      maxZ = Math.max(maxZ, track.pz[i]);
    }
    this.bounds = { minX: minX - margin, maxX: maxX + margin, minZ: minZ - margin, maxZ: maxZ + margin };
  }

  sample(x: number, z: number): TerrainSample {
    const p = this.track.project(x, z);
    const d = p.dist;
    const roadY = this.track.elevationAt(p.s);
    const hills = this.base(x, z) + smoothstep(30, 280, d) * fbm(this.ridge, x / 170, z / 170, 3) * 55;
    const blend = smoothstep(BARRIER_OFFSET + 3, BARRIER_OFFSET + 45, d);
    return { h: roadY - 0.3 + (hills - (roadY - 0.3)) * blend, d };
  }

  height(x: number, z: number): number {
    return this.sample(x, z).h;
  }

  /** 0..1 tree density. */
  forest(x: number, z: number): number {
    return fbm(this.forestNoise, x / 120, z / 120, 3);
  }
}
