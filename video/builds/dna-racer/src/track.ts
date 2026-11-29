/**
 * The circuit as seeded data: a closed centerline every 2 m, road and barrier widths, curvature,
 * elevation profile and checkpoint positions. Pure (no three.js objects, no DOM); the simulation,
 * the scenery and the auto driver all read the same `Track`.
 */
import { CONTRACTS } from './contracts.js';
import { createRng, deriveSeed, normalizeSeed, wrapAngle, type Rng } from './kit/random.js';
import { createPathIndex, pathFrames, type GroundPoint, type PathFrames, type PathHit, type PathIndex } from './kit/world.js';

export const ROAD_WIDTH = CONTRACTS.spatial.scales.roadWidth;
export const ROAD_HALF = ROAD_WIDTH / 2;
/** Distance from the centerline to the barrier face, in meters (road half width plus run-off). */
export const BARRIER = ROAD_HALF + CONTRACTS.spatial.scales.runOff;
/** Centerline sample spacing, meters. */
export const SPACING = 2;
/** Tightest allowed centerline radius, meters. */
export const MIN_RADIUS = 34;
/** Closest two non-neighboring parts of the track may come, center to center, meters. */
export const MIN_SEPARATION = 2 * BARRIER + 30;
export const LENGTH_BAND: readonly [number, number] = [2300, 3800];

export interface Track {
  seed: number;
  /** Centerline points, closed loop, about `SPACING` apart. Index 0 is the start line. */
  points: GroundPoint[];
  frames: PathFrames;
  index: PathIndex;
  length: number;
  /** Signed curvature per point, 1/m, positive turning left. */
  curvature: number[];
  /** Arc positions of the two checkpoints, in driving order. */
  checkpoints: readonly [number, number];
  /** Arc position of the start grid (behind the line). */
  gridS: number;
  /** Elevation profile parameters (presentation reads them through `elevation`). */
  elevation(s: number): number;
  /** How many generator attempts this seed needed (1 = first try). */
  attempts: number;
  /** Arc position of a nearest-segment hit. */
  progress(hit: PathHit): number;
  /** Curvature at arc position `s`. */
  curvatureAt(s: number): number;
}

/** Turns a `?seed=` value into a 32-bit seed: digits are used as a number, any other text is hashed. */
export function parseSeed(value: string | null | undefined): number | null {
  if (value === null || value === undefined) return null;
  const v = value.trim();
  if (v === '') return null;
  if (/^\d+$/.test(v)) return normalizeSeed(Number(v) % 4294967296);
  let h = 0x811c9dc5;
  for (let i = 0; i < v.length; i++) { h ^= v.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}

/** Closed centripetal Catmull-Rom through `ctrl`, `perSegment` samples per span. */
function catmullRom(ctrl: readonly GroundPoint[], perSegment: number): GroundPoint[] {
  const n = ctrl.length, out: GroundPoint[] = [];
  const P = (i: number) => ctrl[((i % n) + n) % n] as GroundPoint;
  const knot = (a: GroundPoint, b: GroundPoint) => Math.max(1e-6, Math.sqrt(Math.hypot(b.x - a.x, b.z - a.z)));
  for (let i = 0; i < n; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const t0 = 0, t1 = t0 + knot(p0, p1), t2 = t1 + knot(p1, p2), t3 = t2 + knot(p2, p3);
    for (let k = 0; k < perSegment; k++) {
      const t = t1 + ((t2 - t1) * k) / perSegment;
      const mix = (a: GroundPoint, b: GroundPoint, ta: number, tb: number): GroundPoint => {
        const wa = (tb - t) / (tb - ta), wb = (t - ta) / (tb - ta);
        return { x: a.x * wa + b.x * wb, z: a.z * wa + b.z * wb };
      };
      const a1 = mix(p0, p1, t0, t1), a2 = mix(p1, p2, t1, t2), a3 = mix(p2, p3, t2, t3);
      const b1 = mix(a1, a2, t0, t2), b2 = mix(a2, a3, t1, t3);
      out.push(mix(b1, b2, t1, t2));
    }
  }
  return out;
}

/** Points every `step` meters along a closed polyline. */
function resample(dense: readonly GroundPoint[], step: number): GroundPoint[] {
  const n = dense.length, out: GroundPoint[] = [];
  let total = 0;
  for (let i = 0; i < n; i++) { const a = dense[i] as GroundPoint, b = dense[(i + 1) % n] as GroundPoint; total += Math.hypot(b.x - a.x, b.z - a.z); }
  const count = Math.max(8, Math.round(total / step)), spacing = total / count;
  let seg = 0, segStart = 0, segLen = 0;
  const segLength = (i: number) => { const a = dense[i % n] as GroundPoint, b = dense[(i + 1) % n] as GroundPoint; return Math.hypot(b.x - a.x, b.z - a.z); };
  segLen = segLength(0);
  for (let k = 0; k < count; k++) {
    const d = k * spacing;
    while (segStart + segLen < d && seg < n - 1) { segStart += segLen; seg++; segLen = segLength(seg); }
    const a = dense[seg] as GroundPoint, b = dense[(seg + 1) % n] as GroundPoint, f = segLen > 0 ? (d - segStart) / segLen : 0;
    out.push({ x: a.x + (b.x - a.x) * f, z: a.z + (b.z - a.z) * f });
  }
  return out;
}

/** Signed curvature per point from the turn over ±`k` samples, then smoothed. */
function curvatureOf(points: readonly GroundPoint[], k = 3, smooth = 3): number[] {
  const n = points.length, P = (i: number) => points[((i % n) + n) % n] as GroundPoint;
  const raw = points.map((_, i) => {
    const a = P(i - k), b = P(i), c = P(i + k);
    const h1 = Math.atan2(b.x - a.x, b.z - a.z), h2 = Math.atan2(c.x - b.x, c.z - b.z);
    const len = Math.hypot(b.x - a.x, b.z - a.z) + Math.hypot(c.x - b.x, c.z - b.z);
    // The two chord headings sit at the chords' midpoints, len / 2 apart along the path.
    return wrapAngle(h2 - h1) / (len / 2 || 1);
  });
  return raw.map((_, i) => {
    let sum = 0;
    for (let j = -smooth; j <= smooth; j++) sum += raw[((i + j) % n + n) % n] ?? 0;
    return sum / (2 * smooth + 1);
  });
}

/** Smallest center-to-center distance between parts of the loop more than `arcGap` meters apart along it. */
export function minSeparation(points: readonly GroundPoint[], spacing: number, arcGap = 160): number {
  const stride = 5, n = points.length, total = n * spacing;
  let best = Infinity;
  for (let i = 0; i < n; i += stride) for (let j = i + stride; j < n; j += stride) {
    const arc = Math.min((j - i) * spacing, total - (j - i) * spacing);
    if (arc < arcGap) continue;
    const a = points[i] as GroundPoint, b = points[j] as GroundPoint;
    best = Math.min(best, Math.hypot(a.x - b.x, a.z - b.z));
  }
  return best;
}

interface Candidate { points: GroundPoint[]; curvature: number[]; length: number }

function candidate(rng: Rng, jitter: number): Candidate {
  const n = rng.int(11, 15), r0 = 420;
  const sx = 1 + rng.range(-0.2, 0.22) * jitter, sz = 1 + rng.range(-0.2, 0.22) * jitter;
  const radii = Array.from({ length: n }, () => r0 * (1 + rng.range(-0.42, 0.3) * jitter));
  // One or two deep pinches make the hairpins that ask for braking.
  for (let k = rng.int(1, 2); k > 0; k--) { const i = rng.int(0, n - 1); radii[i] = (radii[i] ?? r0) * (1 - 0.5 * jitter); }
  const smooth = radii.map((r, i) => 0.6 * r + 0.2 * ((radii[(i + n - 1) % n] ?? r) + (radii[(i + 1) % n] ?? r)));
  const ctrl = smooth.map((r, i) => {
    const a = ((i + rng.range(-0.32, 0.32) * jitter) / n) * Math.PI * 2;
    return { x: Math.sin(a) * r * sx, z: Math.cos(a) * r * sz };
  });
  if (rng.bool()) ctrl.reverse();
  const points = resample(catmullRom(ctrl, 48), SPACING);
  const curvature = curvatureOf(points);
  return { points, curvature, length: points.length * SPACING };
}

const valid = (c: Candidate): boolean => {
  const kMax = Math.max(...c.curvature.map(Math.abs));
  return 1 / kMax >= MIN_RADIUS && c.length >= LENGTH_BAND[0] && c.length <= LENGTH_BAND[1] && minSeparation(c.points, SPACING) >= MIN_SEPARATION;
};

/** Rotates the loop so index 0 sits in the middle of its straightest 120 m. */
function startOnStraight(c: Candidate): Candidate {
  const n = c.points.length, w = Math.round(60 / SPACING);
  let best = 0, bestCost = Infinity;
  for (let i = 0; i < n; i++) {
    let cost = 0;
    for (let j = -w; j <= w; j++) cost += Math.abs(c.curvature[((i + j) % n + n) % n] ?? 0);
    if (cost < bestCost) { bestCost = cost; best = i; }
  }
  const rot = <T>(a: T[]) => a.slice(best).concat(a.slice(0, best));
  return { points: rot(c.points), curvature: rot(c.curvature), length: c.length };
}

/** Builds the circuit for `seed`. Same seed, same track. */
export function buildTrack(seed: number): Track {
  const s = normalizeSeed(seed);
  let chosen: Candidate | null = null, attempts = 0;
  for (let a = 0; a < 40 && !chosen; a++) {
    attempts = a + 1;
    const c = candidate(createRng(deriveSeed(s, `track:${a}`)), a < 30 ? 1 : 0.5);
    if (valid(c)) chosen = c;
  }
  // Fallback that always passes: a gently jittered oval.
  chosen ??= candidate(createRng(deriveSeed(s, 'track:oval')), 0.05);
  const c = startOnStraight(chosen);
  const frames = pathFrames(c.points, { closed: true });
  const index = createPathIndex(c.points, { closed: true, cell: 24 });
  const length = frames.total;
  const er = createRng(deriveSeed(s, 'elevation'));
  const a1 = er.range(4, 8), a2 = er.range(1.5, 3.5), p1 = er.range(0, Math.PI * 2), p2 = er.range(0, Math.PI * 2);
  const elevation = (arc: number) => {
    const u = (arc / length) * Math.PI * 2;
    return a1 * (Math.sin(2 * u + p1) - Math.sin(p1)) + a2 * (Math.sin(3 * u + p2) - Math.sin(p2));
  };
  const n = c.points.length;
  const segLen = (i: number) => (i + 1 < n ? (frames.distance[i + 1] ?? length) : length) - (frames.distance[i] ?? 0);
  return {
    seed: s,
    points: c.points,
    frames,
    index,
    length,
    curvature: c.curvature,
    checkpoints: [length / 3, (2 * length) / 3],
    gridS: length - 10,
    elevation,
    attempts,
    progress: (hit) => (frames.distance[hit.index] ?? 0) + hit.t * segLen(hit.index),
    curvatureAt: (arc) => c.curvature[frames.at(arc).index] ?? 0,
  };
}

/** Wraps an arc difference into (-length/2, length/2]. */
export function arcDelta(track: Pick<Track, 'length'>, from: number, to: number): number {
  const L = track.length;
  let d = (to - from) % L;
  if (d > L / 2) d -= L;
  if (d <= -L / 2) d += L;
  return d;
}

/** Heading (atan2(x, z)) of the track tangent at arc position `s`. */
export function tangentHeading(track: Track, s: number): number {
  const t = track.frames.at(s).tangent;
  return Math.atan2(t.x, t.z);
}
