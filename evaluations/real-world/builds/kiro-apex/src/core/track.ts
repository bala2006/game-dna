/**
 * Seeded circuit generation and track queries (projection, ground height).
 * Pure TypeScript, no three.js, so the same code drives physics, rendering and tests.
 */
import { clamp, lerp, wrapAngle } from './math';
import { fbm, smoothstep, type Noise2D } from './noise';
import { Rng, hashString } from './rng';

export const ROAD_HALF_WIDTH = 6;
export const CURB_WIDTH = 1.1;
/** Distance from the centre line to the crash barriers on both sides. */
export const BARRIER_OFFSET = 15;
export const SAMPLE_SPACING = 2;
export const MIN_CORNER_RADIUS = 30;
/** Minimum distance between centre lines of two parts of the circuit that are not neighbours. */
export const MIN_SEPARATION = 2 * BARRIER_OFFSET + 10;
export const MIN_LENGTH = 1100;
export const MAX_LENGTH = 2500;
export const MAX_GRADE = 0.07;
/** Ground is flat (at road level) up to this distance from the centre line... */
export const FLAT_RADIUS = 24;
/** ...then blends into the hills over this distance. */
export const BLEND_RADIUS = 40;
/** The grass verge sits this much below the asphalt. */
export const SHOULDER_DROP = 0.1;

const GRID_CELL = 20;
/** Pairs of samples further apart than this along the loop must respect MIN_SEPARATION. */
const SEPARATION_ARC = 70;
const MAX_ATTEMPTS = 40;

export interface Track {
  seed: string;
  seedNum: number;
  /** Number of centre-line samples (and segments, the loop is closed). */
  count: number;
  length: number;
  spacing: number;
  x: Float64Array;
  z: Float64Array;
  /** Road surface elevation at each sample. */
  y: Float64Array;
  /** Unit tangent at each sample (direction of travel). */
  tx: Float64Array;
  tz: Float64Array;
  /** Signed curvature in 1/m. Positive means the road turns right (heading increases). */
  curvature: Float64Array;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  /** Raw hill height of the landscape, before it is flattened around the road. */
  hills: Noise2D;
  grid: Map<number, number[]>;
  /** True when every random attempt failed and the safe fallback layout was used. */
  fallback: boolean;
}

export interface Projection {
  /** Segment index (from sample `index` to `index + 1`). */
  index: number;
  /** Position along the segment, 0..1. */
  t: number;
  /** Arc length of the projected point, 0..length. */
  s: number;
  /** Unsigned distance to the centre line. */
  dist: number;
  /** Signed distance, positive on the right-hand side of the direction of travel. */
  lateral: number;
  /** Road elevation at the projected point. */
  height: number;
  tx: number;
  tz: number;
  /** Road grade (dy/ds) at the projected point. */
  grade: number;
}

export interface TrackPoint {
  x: number;
  z: number;
  y: number;
  heading: number;
}

// ---------------------------------------------------------------------------
// Polyline helpers (closed loops)

interface Loop {
  x: number[];
  z: number[];
}

function catmullRomClosed(px: number[], pz: number[], perSegment: number): Loop {
  const n = px.length;
  const out: Loop = { x: [], z: [] };
  const knot = (ax: number, az: number, bx: number, bz: number) =>
    Math.max(1e-3, Math.sqrt(Math.hypot(bx - ax, bz - az)));
  for (let i = 0; i < n; i++) {
    const i0 = (i - 1 + n) % n;
    const i2 = (i + 1) % n;
    const i3 = (i + 2) % n;
    const x0 = px[i0], z0 = pz[i0];
    const x1 = px[i], z1 = pz[i];
    const x2 = px[i2], z2 = pz[i2];
    const x3 = px[i3], z3 = pz[i3];
    const t0 = 0;
    const t1 = t0 + knot(x0, z0, x1, z1);
    const t2 = t1 + knot(x1, z1, x2, z2);
    const t3 = t2 + knot(x2, z2, x3, z3);
    for (let k = 0; k < perSegment; k++) {
      const t = t1 + ((t2 - t1) * k) / perSegment;
      const a1x = ((t1 - t) * x0 + (t - t0) * x1) / (t1 - t0);
      const a1z = ((t1 - t) * z0 + (t - t0) * z1) / (t1 - t0);
      const a2x = ((t2 - t) * x1 + (t - t1) * x2) / (t2 - t1);
      const a2z = ((t2 - t) * z1 + (t - t1) * z2) / (t2 - t1);
      const a3x = ((t3 - t) * x2 + (t - t2) * x3) / (t3 - t2);
      const a3z = ((t3 - t) * z2 + (t - t2) * z3) / (t3 - t2);
      const b1x = ((t2 - t) * a1x + (t - t0) * a2x) / (t2 - t0);
      const b1z = ((t2 - t) * a1z + (t - t0) * a2z) / (t2 - t0);
      const b2x = ((t3 - t) * a2x + (t - t1) * a3x) / (t3 - t1);
      const b2z = ((t3 - t) * a2z + (t - t1) * a3z) / (t3 - t1);
      out.x.push(((t2 - t) * b1x + (t - t1) * b2x) / (t2 - t1));
      out.z.push(((t2 - t) * b1z + (t - t1) * b2z) / (t2 - t1));
    }
  }
  return out;
}

function loopLength(loop: Loop): number {
  const n = loop.x.length;
  let len = 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    len += Math.hypot(loop.x[j] - loop.x[i], loop.z[j] - loop.z[i]);
  }
  return len;
}

/** Resamples a closed polyline to `count` points evenly spaced along its length. */
function resample(loop: Loop, spacing: number): Loop {
  const n = loop.x.length;
  const total = loopLength(loop);
  const count = Math.max(8, Math.round(total / spacing));
  const step = total / count;
  const out: Loop = { x: [], z: [] };
  let seg = 0;
  let segStart = 0;
  let segLen = Math.hypot(loop.x[1 % n] - loop.x[0], loop.z[1 % n] - loop.z[0]);
  for (let k = 0; k < count; k++) {
    const target = k * step;
    while (segStart + segLen < target && seg < n - 1) {
      segStart += segLen;
      seg++;
      const j = (seg + 1) % n;
      segLen = Math.hypot(loop.x[j] - loop.x[seg], loop.z[j] - loop.z[seg]);
    }
    const j = (seg + 1) % n;
    const t = segLen > 0 ? clamp((target - segStart) / segLen, 0, 1) : 0;
    out.x.push(lerp(loop.x[seg], loop.x[j], t));
    out.z.push(lerp(loop.z[seg], loop.z[j], t));
  }
  return out;
}

/** Circular moving average, `passes` times, over +-radius samples. */
function boxSmoothClosed(values: number[] | Float64Array, radius: number, passes: number): number[] {
  const n = values.length;
  let cur = Array.from(values);
  const w = 2 * radius + 1;
  for (let p = 0; p < passes; p++) {
    const next = new Array<number>(n);
    let sum = 0;
    for (let k = -radius; k <= radius; k++) sum += cur[((k % n) + n) % n];
    for (let i = 0; i < n; i++) {
      next[i] = sum / w;
      sum += cur[(i + radius + 1) % n] - cur[(((i - radius) % n) + n) % n];
    }
    cur = next;
  }
  return cur;
}

function loopCurvature(x: ArrayLike<number>, z: ArrayLike<number>, span: number): Float64Array {
  const n = x.length;
  const out = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const a = (i - span + n) % n;
    const c = (i + span) % n;
    const ax = x[i] - x[a];
    const az = z[i] - z[a];
    const bx = x[c] - x[i];
    const bz = z[c] - z[i];
    const turn = wrapAngle(Math.atan2(bz, bx) - Math.atan2(az, ax));
    const arc = (Math.hypot(ax, az) + Math.hypot(bx, bz)) / 2;
    out[i] = arc > 0 ? turn / arc : 0;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Validation

export interface LayoutCheck {
  ok: boolean;
  length: number;
  minRadius: number;
  minSeparation: number;
}

/** Checks a closed centre line against the circuit rules (length, corner radius, no overlaps). */
export function checkLayout(x: ArrayLike<number>, z: ArrayLike<number>): LayoutCheck {
  const n = x.length;
  let length = 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    length += Math.hypot(x[j] - x[i], z[j] - z[i]);
  }
  const spacing = length / n;
  const curv = loopCurvature(x, z, Math.max(1, Math.round(6 / spacing)));
  let maxK = 0;
  for (let i = 0; i < n; i++) maxK = Math.max(maxK, Math.abs(curv[i]));
  const minRadius = maxK > 0 ? 1 / maxK : Infinity;

  const skip = Math.ceil(SEPARATION_ARC / spacing);
  let minSep2 = Infinity;
  for (let i = 0; i < n; i++) {
    const xi = x[i];
    const zi = z[i];
    for (let j = i + skip; j < n; j++) {
      // Distance along the loop in the other direction must also exceed the arc.
      if (n - (j - i) < skip) break;
      const dx = x[j] - xi;
      const dz = z[j] - zi;
      const d2 = dx * dx + dz * dz;
      if (d2 < minSep2) minSep2 = d2;
    }
  }
  const minSeparation = Math.sqrt(minSep2);
  const ok =
    length >= MIN_LENGTH &&
    length <= MAX_LENGTH &&
    minRadius >= MIN_CORNER_RADIUS &&
    minSeparation >= MIN_SEPARATION;
  return { ok, length, minRadius, minSeparation };
}

// ---------------------------------------------------------------------------
// Generation

function randomLayout(rng: Rng): Loop {
  const n = rng.int(8, 13);
  const baseR = rng.range(180, 270);
  const px: number[] = [];
  const pz: number[] = [];
  const squash = rng.range(0.7, 1.0);
  const rot = rng.range(0, Math.PI * 2);
  for (let i = 0; i < n; i++) {
    const a = ((i + rng.range(-0.3, 0.3)) / n) * Math.PI * 2;
    // Occasionally pull a point inwards to create a hairpin or chicane-like kink.
    const pinch = rng.chance(0.25) ? rng.range(0.45, 0.65) : rng.range(0.75, 1.15);
    const r = baseR * pinch;
    const lx = Math.cos(a) * r;
    const lz = Math.sin(a) * r * squash;
    px.push(lx * Math.cos(rot) - lz * Math.sin(rot));
    pz.push(lx * Math.sin(rot) + lz * Math.cos(rot));
  }
  let loop = catmullRomClosed(px, pz, 24);
  loop = resample(loop, SAMPLE_SPACING);
  loop = { x: boxSmoothClosed(loop.x, 6, 2), z: boxSmoothClosed(loop.z, 6, 2) };
  return resample(loop, SAMPLE_SPACING);
}

function fallbackLayout(rng: Rng): Loop {
  const px: number[] = [];
  const pz: number[] = [];
  const n = 12;
  const phase = rng.range(0, Math.PI * 2);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 1 + 0.06 * Math.sin(3 * a + phase);
    px.push(Math.cos(a) * 250 * r);
    pz.push(Math.sin(a) * 165 * r);
  }
  return resample(catmullRomClosed(px, pz, 24), SAMPLE_SPACING);
}

function cellKey(cx: number, cz: number): number {
  return (cx + 32768) * 65536 + (cz + 32768);
}

function buildGrid(x: Float64Array, z: Float64Array): Map<number, number[]> {
  const grid = new Map<number, number[]>();
  const n = x.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const c0x = Math.floor(Math.min(x[i], x[j]) / GRID_CELL);
    const c1x = Math.floor(Math.max(x[i], x[j]) / GRID_CELL);
    const c0z = Math.floor(Math.min(z[i], z[j]) / GRID_CELL);
    const c1z = Math.floor(Math.max(z[i], z[j]) / GRID_CELL);
    for (let cx = c0x; cx <= c1x; cx++) {
      for (let cz = c0z; cz <= c1z; cz++) {
        const key = cellKey(cx, cz);
        let list = grid.get(key);
        if (!list) grid.set(key, (list = []));
        list.push(i);
      }
    }
  }
  return grid;
}

/** Builds the circuit for a seed. Same seed, same circuit, on every device. */
export function generateTrack(seed: string): Track {
  const seedNum = hashString(seed);
  const rng = new Rng(seedNum);
  let loop: Loop | null = null;
  for (let attempt = 0; attempt < MAX_ATTEMPTS && !loop; attempt++) {
    const candidate = randomLayout(rng);
    if (checkLayout(candidate.x, candidate.z).ok) loop = candidate;
  }
  const fallback = loop === null;
  if (!loop) loop = fallbackLayout(rng);
  if (rng.chance(0.5)) {
    loop.x.reverse();
    loop.z.reverse();
  }

  const n = loop.x.length;
  // Start/finish on the straightest stretch: low curvature 80 m before and 50 m after the line.
  const rawCurv = loopCurvature(loop.x, loop.z, 3);
  const back = Math.round(80 / SAMPLE_SPACING);
  const ahead = Math.round(50 / SAMPLE_SPACING);
  let bestStart = 0;
  let bestScore = Infinity;
  for (let i = 0; i < n; i++) {
    let score = 0;
    for (let k = -back; k <= ahead; k++) score += Math.abs(rawCurv[(i + k + n) % n]);
    if (score < bestScore) {
      bestScore = score;
      bestStart = i;
    }
  }
  const x = new Float64Array(n);
  const z = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    x[i] = loop.x[(i + bestStart) % n];
    z[i] = loop.z[(i + bestStart) % n];
  }

  let length = 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    length += Math.hypot(x[j] - x[i], z[j] - z[i]);
  }
  const spacing = length / n;

  const tx = new Float64Array(n);
  const tz = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const a = (i - 1 + n) % n;
    const b = (i + 1) % n;
    const dx = x[b] - x[a];
    const dz = z[b] - z[a];
    const len = Math.hypot(dx, dz) || 1;
    tx[i] = dx / len;
    tz[i] = dz / len;
  }
  const curvature = Float64Array.from(boxSmoothClosed(loopCurvature(x, z, 3), 4, 2));

  // Hills: the landscape is raw fractal noise, the road follows a smoothed and grade-limited version.
  const hillNoise = fbm(seedNum ^ 0x2f6b3a1d, 4);
  const hillAmp = 22 + (seedNum % 1000) / 1000 * 14;
  const hills: Noise2D = (hx, hz) => hillAmp * hillNoise(hx / 420 + 31.7, hz / 420 - 12.3);
  const rawY = new Float64Array(n);
  for (let i = 0; i < n; i++) rawY[i] = hills(x[i], z[i]);
  const smoothY = boxSmoothClosed(rawY, Math.round(40 / spacing), 3);
  let mean = 0;
  for (let i = 0; i < n; i++) mean += smoothY[i];
  mean /= n;
  let maxGrade = 0;
  for (let i = 0; i < n; i++) {
    maxGrade = Math.max(maxGrade, Math.abs(smoothY[(i + 1) % n] - smoothY[i]) / spacing);
  }
  const scale = maxGrade > MAX_GRADE ? MAX_GRADE / maxGrade : 1;
  const y = new Float64Array(n);
  for (let i = 0; i < n; i++) y[i] = mean + (smoothY[i] - mean) * scale;

  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < n; i++) {
    minX = Math.min(minX, x[i]);
    maxX = Math.max(maxX, x[i]);
    minZ = Math.min(minZ, z[i]);
    maxZ = Math.max(maxZ, z[i]);
  }

  return {
    seed,
    seedNum,
    count: n,
    length,
    spacing,
    x,
    z,
    y,
    tx,
    tz,
    curvature,
    minX,
    maxX,
    minZ,
    maxZ,
    hills,
    grid: buildGrid(x, z),
    fallback,
  };
}

// ---------------------------------------------------------------------------
// Queries

function segmentDist2(track: Track, i: number, px: number, pz: number): number {
  const j = i + 1 === track.count ? 0 : i + 1;
  const ax = track.x[i];
  const az = track.z[i];
  const dx = track.x[j] - ax;
  const dz = track.z[j] - az;
  const len2 = dx * dx + dz * dz;
  const t = len2 > 0 ? clamp(((px - ax) * dx + (pz - az) * dz) / len2, 0, 1) : 0;
  const cx = ax + dx * t - px;
  const cz = az + dz * t - pz;
  return cx * cx + cz * cz;
}

function makeProjection(track: Track, i: number, px: number, pz: number): Projection {
  const j = i + 1 === track.count ? 0 : i + 1;
  const ax = track.x[i];
  const az = track.z[i];
  const dx = track.x[j] - ax;
  const dz = track.z[j] - az;
  const len = Math.hypot(dx, dz) || 1e-9;
  const t = clamp(((px - ax) * dx + (pz - az) * dz) / (len * len), 0, 1);
  const cx = ax + dx * t;
  const cz = az + dz * t;
  const ux = dx / len;
  const uz = dz / len;
  const ox = px - cx;
  const oz = pz - cz;
  const dist = Math.hypot(ox, oz);
  const side = ox * -uz + oz * ux;
  // Arc length is parametrised by sample index so it matches pointAt() exactly.
  const s = (i + t) * track.spacing;
  return {
    index: i,
    t,
    s: s >= track.length ? s - track.length : s,
    dist,
    lateral: side < 0 ? -dist : dist,
    height: lerp(track.y[i], track.y[j], t),
    tx: ux,
    tz: uz,
    grade: (track.y[j] - track.y[i]) / len,
  };
}

/** Nearest point on the centre line within `maxDist`, or null when the road is further away. */
export function nearestWithin(track: Track, px: number, pz: number, maxDist: number): Projection | null {
  const c0x = Math.floor((px - maxDist) / GRID_CELL);
  const c1x = Math.floor((px + maxDist) / GRID_CELL);
  const c0z = Math.floor((pz - maxDist) / GRID_CELL);
  const c1z = Math.floor((pz + maxDist) / GRID_CELL);
  let best = -1;
  let bestD2 = maxDist * maxDist;
  for (let cx = c0x; cx <= c1x; cx++) {
    for (let cz = c0z; cz <= c1z; cz++) {
      const list = track.grid.get(cellKey(cx, cz));
      if (!list) continue;
      for (let k = 0; k < list.length; k++) {
        const d2 = segmentDist2(track, list[k], px, pz);
        if (d2 <= bestD2) {
          bestD2 = d2;
          best = list[k];
        }
      }
    }
  }
  return best < 0 ? null : makeProjection(track, best, px, pz);
}

/** Nearest point on the whole circuit. */
export function projectGlobal(track: Track, px: number, pz: number): Projection {
  const near = nearestWithin(track, px, pz, 120);
  if (near) return near;
  let best = 0;
  let bestD2 = Infinity;
  for (let i = 0; i < track.count; i++) {
    const d2 = segmentDist2(track, i, px, pz);
    if (d2 < bestD2) {
      bestD2 = d2;
      best = i;
    }
  }
  return makeProjection(track, best, px, pz);
}

/**
 * Projection that only searches around the previous segment. This keeps the car attached
 * to its own part of the circuit, so it can never jump to a neighbouring section.
 */
export function projectLocal(track: Track, px: number, pz: number, hint: number): Projection {
  const n = track.count;
  if (!(hint >= 0 && hint < n) || !Number.isInteger(hint)) return projectGlobal(track, px, pz);
  let best = hint;
  let bestD2 = segmentDist2(track, hint, px, pz);
  const window = 10;
  for (let k = -window; k <= window; k++) {
    const i = (((hint + k) % n) + n) % n;
    const d2 = segmentDist2(track, i, px, pz);
    if (d2 < bestD2) {
      bestD2 = d2;
      best = i;
    }
  }
  for (let guard = 0; guard < n; guard++) {
    const f = (best + 1) % n;
    const b = (best - 1 + n) % n;
    const df = segmentDist2(track, f, px, pz);
    const db = segmentDist2(track, b, px, pz);
    if (df < bestD2) {
      best = f;
      bestD2 = df;
    } else if (db < bestD2) {
      best = b;
      bestD2 = db;
    } else break;
  }
  return makeProjection(track, best, px, pz);
}

/** Terrain height given the distance to the road and the road height there. */
export function blendGround(roadHeight: number, rawHeight: number, dist: number): number {
  const base = roadHeight - SHOULDER_DROP;
  if (dist <= FLAT_RADIUS) return base;
  return lerp(base, rawHeight, smoothstep(FLAT_RADIUS, FLAT_RADIUS + BLEND_RADIUS, dist));
}

/** Height of the landscape (not the asphalt) at any point. */
export function groundHeight(track: Track, px: number, pz: number): number {
  const raw = track.hills(px, pz);
  const p = nearestWithin(track, px, pz, FLAT_RADIUS + BLEND_RADIUS);
  return p ? blendGround(p.height, raw, p.dist) : raw;
}

/** Height of whatever the car drives on, given its projection. */
export function surfaceHeight(p: Projection): number {
  return Math.abs(p.lateral) <= ROAD_HALF_WIDTH + CURB_WIDTH ? p.height : p.height - SHOULDER_DROP;
}

/** Centre-line point and heading at arc length `s` (wraps around the loop). */
export function pointAt(track: Track, s: number): TrackPoint {
  const L = track.length;
  const ss = ((s % L) + L) % L;
  const f = ss / track.spacing;
  const i = Math.min(track.count - 1, Math.floor(f));
  const j = (i + 1) % track.count;
  const t = f - i;
  const dx = track.x[j] - track.x[i];
  const dz = track.z[j] - track.z[i];
  return {
    x: lerp(track.x[i], track.x[j], t),
    z: lerp(track.z[i], track.z[j], t),
    y: lerp(track.y[i], track.y[j], t),
    heading: Math.atan2(dz, dx),
  };
}
