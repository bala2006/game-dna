/**
 * The circuit as seeded data: centerline, checkpoints, start grid, height function, tree spots,
 * landmarks and corner boards. Pure (no renderer, no DOM): the simulation and the scenery both
 * read this one module, so the car drives on exactly the road that is drawn.
 *
 * Side convention: `side` values follow `pathFrames` from the Kit, where a positive side is
 * `frames.offset(i, +side)`. Heading is `atan2(dx, dz)`, as in the Kit's handling module.
 */
import { createNoise, createRng, deriveSeed, normalizeSeed, shuffle, wrapAngle, type Rng } from './kit/random.js';
import { createHeightField, createPathIndex, pathFrames, scatter, type GroundPoint, type HeightFn, type PathFrames, type PathIndex } from './kit/world.js';
import { TRACK } from './tuning.js';

export interface TrackProgress {
  /** Distance along the centerline from the start line, in [0, length). */
  s: number;
  /** Signed distance from the centerline (pathFrames side convention). */
  side: number;
  /** Unsigned distance from the centerline. */
  distance: number;
  /** Unit tangent of the nearest segment, in the direction of travel. */
  tx: number;
  tz: number;
}

export type LandmarkKind = 'turbine' | 'tower' | 'mast';
export interface Landmark { kind: LandmarkKind; x: number; z: number; yaw: number }
export interface TreeSpot { x: number; z: number; kind: 'pine' | 'broadleaf'; scale: number; yaw: number; tint: number }
export interface CornerBoard { s: number; side: number }

export interface Track {
  seed: number;
  /** Generation attempts used before the layout passed every check (1 = first try). */
  attempts: number;
  points: GroundPoint[];
  frames: PathFrames;
  index: PathIndex;
  length: number;
  /** Signed curvature per point, 1/m; positive where the heading increases. */
  curvature: number[];
  minRadius: number;
  roadHalf: number;
  curb: number;
  barrier: number;
  laps: number;
  /** Checkpoint distances along the track; `checkpoints[0]` is the start and finish line at s = 0. */
  checkpoints: number[];
  start: { x: number; z: number; heading: number };
  /** Half size of the detailed terrain square, centered at `center`. */
  terrainHalf: number;
  center: GroundPoint;
  /** Road-level elevation: smooth everywhere, the only height inside the flat band. */
  elevation: HeightFn;
  /** Terrain height everywhere: elevation plus hills that rise beyond the flat band. */
  height: HeightFn;
  progress(x: number, z: number): TrackProgress;
  landmarks: Landmark[];
  boards: CornerBoard[];
}

/** Any `?seed=` text to a 32-bit seed: integers stay as they are, other text is hashed. */
export function parseSeed(text: string | null | undefined): number | null {
  if (text === null || text === undefined) return null;
  const t = text.trim();
  if (t === '') return null;
  if (/^\d+$/.test(t)) return normalizeSeed(Number(t) % 4294967296);
  return deriveSeed(0, t);
}

/** Centripetal Catmull-Rom through a closed loop of control points, `per` samples per span. */
export function centripetalLoop(ctrl: readonly GroundPoint[], per = 48): GroundPoint[] {
  const n = ctrl.length, out: GroundPoint[] = [];
  const at = (i: number) => ctrl[((i % n) + n) % n] as GroundPoint;
  const knot = (a: GroundPoint, b: GroundPoint) => Math.max(1e-6, Math.sqrt(Math.hypot(b.x - a.x, b.z - a.z)));
  for (let i = 0; i < n; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const t0 = 0, t1 = t0 + knot(p0, p1), t2 = t1 + knot(p1, p2), t3 = t2 + knot(p2, p3);
    for (let k = 0; k < per; k++) {
      const t = t1 + ((t2 - t1) * k) / per;
      const mix = (a: GroundPoint, b: GroundPoint, ta: number, tb: number) => {
        const u = (t - ta) / (tb - ta);
        return { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u };
      };
      const a1 = mix(p0, p1, t0, t1), a2 = mix(p1, p2, t1, t2), a3 = mix(p2, p3, t2, t3);
      const b1 = mix(a1, a2, t0, t2), b2 = mix(a2, a3, t1, t3);
      out.push(mix(b1, b2, t1, t2));
    }
  }
  return out;
}

/** Points every `spacing` meters (adjusted to divide the loop evenly) along a closed polyline. */
export function resampleLoop(pts: readonly GroundPoint[], spacing: number): GroundPoint[] {
  const n = pts.length, cum = [0];
  for (let i = 1; i <= n; i++) {
    const a = pts[i - 1] as GroundPoint, b = pts[i % n] as GroundPoint;
    cum.push((cum[i - 1] ?? 0) + Math.hypot(b.x - a.x, b.z - a.z));
  }
  const total = cum[n] ?? 0, count = Math.max(8, Math.round(total / spacing)), step = total / count, out: GroundPoint[] = [];
  let seg = 0;
  for (let k = 0; k < count; k++) {
    const d = k * step;
    while (seg < n - 1 && (cum[seg + 1] ?? 0) < d) seg++;
    const a = pts[seg] as GroundPoint, b = pts[(seg + 1) % n] as GroundPoint, len = (cum[seg + 1] ?? 0) - (cum[seg] ?? 0) || 1;
    const u = (d - (cum[seg] ?? 0)) / len;
    out.push({ x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u });
  }
  return out;
}

/** Signed curvature per point of a closed, evenly spaced loop, smoothed over ±`window` points. */
export function loopCurvature(pts: readonly GroundPoint[], window = 4): number[] {
  const n = pts.length, heading: number[] = [], raw: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i] as GroundPoint, b = pts[(i + 1) % n] as GroundPoint;
    heading.push(Math.atan2(b.x - a.x, b.z - a.z));
  }
  for (let i = 0; i < n; i++) {
    const a = pts[(i - 1 + n) % n] as GroundPoint, b = pts[i] as GroundPoint, c = pts[(i + 1) % n] as GroundPoint;
    const ds = (Math.hypot(b.x - a.x, b.z - a.z) + Math.hypot(c.x - b.x, c.z - b.z)) / 2 || 1;
    raw.push(wrapAngle((heading[i] ?? 0) - (heading[(i - 1 + n) % n] ?? 0)) / ds);
  }
  return raw.map((_, i) => {
    let sum = 0;
    for (let k = -window; k <= window; k++) sum += raw[(i + k + n) % n] ?? 0;
    return sum / (2 * window + 1);
  });
}

/** Smallest distance between two points of the loop more than `minArc` meters apart along it. */
export function closestApproach(pts: readonly GroundPoint[], spacing: number, minArc: number): number {
  const n = pts.length, stride = Math.max(1, Math.round(6 / spacing)), skip = Math.ceil(minArc / spacing);
  let best = Infinity;
  for (let i = 0; i < n; i += stride) {
    for (let j = i + skip; j < n; j += stride) {
      if (n - (j - i) < skip) break;
      const a = pts[i] as GroundPoint, b = pts[j] as GroundPoint, d = Math.hypot(a.x - b.x, a.z - b.z);
      if (d < best) best = d;
    }
  }
  return best;
}

function controlPoints(rng: Rng): GroundPoint[] {
  const n = rng.int(10, 14), base = rng.range(310, 385), pts: GroundPoint[] = [];
  for (let i = 0; i < n; i++) {
    const a = ((i + rng.range(-0.32, 0.32)) / n) * Math.PI * 2, r = base * rng.range(0.6, 1.22);
    pts.push({ x: Math.cos(a) * r, z: Math.sin(a) * r });
  }
  return rng.bool() ? pts.reverse() : pts;
}

function smoothLoop(pts: GroundPoint[], iterations: number): GroundPoint[] {
  let cur = pts;
  const n = pts.length;
  for (let it = 0; it < iterations; it++) {
    cur = cur.map((p, i) => {
      const a = cur[(i - 1 + n) % n] as GroundPoint, b = cur[(i + 1) % n] as GroundPoint;
      return { x: p.x + 0.5 * ((a.x + b.x) / 2 - p.x), z: p.z + 0.5 * ((a.z + b.z) / 2 - p.z) };
    });
  }
  return cur;
}

const loopLength = (pts: readonly GroundPoint[]) => pts.reduce((t, p, i) => {
  const q = pts[(i + 1) % pts.length] as GroundPoint;
  return t + Math.hypot(q.x - p.x, q.z - p.z);
}, 0);

/** A centerline that passes every layout check, or null. */
function tryCenterline(seed: number, attempt: number): GroundPoint[] | null {
  const rng = createRng(deriveSeed(seed, `centerline-${attempt}`));
  const pts = resampleLoop(smoothLoop(resampleLoop(centripetalLoop(controlPoints(rng)), TRACK.spacing), 12), TRACK.spacing);
  const length = loopLength(pts);
  if (length < TRACK.minLength || length > TRACK.maxLength) return null;
  const k = loopCurvature(pts);
  if (Math.max(...k.map(Math.abs)) > 1 / TRACK.minRadius) return null;
  if (closestApproach(pts, TRACK.spacing, 150) < TRACK.minSeparation) return null;
  return pts;
}

/** A plain rounded loop for the rare seed whose every attempt fails the checks. */
function fallbackCenterline(seed: number): GroundPoint[] {
  const rng = createRng(deriveSeed(seed, 'fallback')), a = rng.range(300, 360), b = rng.range(180, 240), ctrl: GroundPoint[] = [];
  for (let i = 0; i < 12; i++) {
    const t = (i / 12) * Math.PI * 2;
    ctrl.push({ x: Math.cos(t) * a, z: Math.sin(t) * b });
  }
  return resampleLoop(centripetalLoop(ctrl), TRACK.spacing);
}

/** Index of the start line: the straightest stretch, judged 80 m behind and 120 m ahead. */
function startIndex(curv: readonly number[], spacing: number): number {
  const n = curv.length, behind = Math.round(80 / spacing), ahead = Math.round(120 / spacing);
  let best = 0, bestScore = Infinity;
  for (let i = 0; i < n; i += 2) {
    let score = 0;
    for (let k = -behind; k <= ahead; k++) score = Math.max(score, Math.abs(curv[(i + k + n) % n] ?? 0));
    if (score < bestScore) { bestScore = score; best = i; }
  }
  return best;
}

/** Builds the circuit for a seed. Same seed, same track, on every JavaScript engine. */
export function buildTrack(seedInput: number): Track {
  const seed = normalizeSeed(seedInput);
  let raw: GroundPoint[] | null = null, attempts = 0;
  while (!raw && attempts < 60) raw = tryCenterline(seed, attempts++);
  raw ??= fallbackCenterline(seed);

  const curv0 = loopCurvature(raw), first = startIndex(curv0, TRACK.spacing);
  const points = raw.slice(first).concat(raw.slice(0, first));
  const curvature = curv0.slice(first).concat(curv0.slice(0, first));
  const frames = pathFrames(points, { closed: true });
  const index = createPathIndex(points, { closed: true });
  const length = frames.total;
  const n = points.length;

  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of points) { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z); }
  const center = { x: Math.round((minX + maxX) / 2 / 40) * 40, z: Math.round((minZ + maxZ) / 2 / 40) * 40 };
  let extent = 0;
  for (const p of points) extent = Math.max(extent, Math.abs(p.x - center.x), Math.abs(p.z - center.z));
  const terrainHalf = Math.ceil((extent + 360) / 40) * 40;

  const elevNoise = createNoise(deriveSeed(seed, 'elevation'));
  const elevation: HeightFn = (x, z) => (elevNoise.fbm(x / 650, z / 650, 3, 3) - 0.5) * 2 * 20;
  const hills = createHeightField({
    noise: createNoise(deriveSeed(seed, 'hills')),
    path: index,
    flatWidth: TRACK.flatBand,
    blend: 110,
    hills: { amplitude: 34, scale: 240 },
    ranges: { inner: extent + 260, outer: extent + 900, height: 190, scale: 420, cx: center.x, cz: center.z },
    floor: -3,
    octaves: 5,
  });
  const height: HeightFn = (x, z) => elevation(x, z) + hills(x, z);

  const progress = (x: number, z: number): TrackProgress => {
    const hit = index.nearest(x, z), i = hit.index, a = points[i] as GroundPoint, b = points[(i + 1) % n] as GroundPoint;
    const dx = b.x - a.x, dz = b.z - a.z, len = Math.hypot(dx, dz) || 1, tx = dx / len, tz = dz / len;
    const px = x - (a.x + dx * hit.t), pz = z - (a.z + dz * hit.t);
    const s = ((frames.distance[i] ?? 0) + len * hit.t) % length;
    return { s, side: -px * tz + pz * tx, distance: hit.distance, tx, tz };
  };

  const checkpoints = Array.from({ length: TRACK.checkpoints }, (_, k) => (k * length) / TRACK.checkpoints);
  const grid = frames.at(length - 12);
  const start = { x: grid.x, z: grid.z, heading: Math.atan2(grid.tangent.x, grid.tangent.z) };

  // Landmarks: one every 380-520 m, 32-48 m beyond a barrier, clear of every part of the road.
  const lmRng = createRng(deriveSeed(seed, 'landmarks'));
  const count = Math.max(3, Math.round(length / 450));
  const kinds = shuffle(lmRng, ['turbine', 'tower', 'mast'] as const);
  const landmarks: Landmark[] = [];
  for (let j = 0; j < count; j++) {
    const s = ((j + 0.5 + lmRng.range(-0.15, 0.15)) * length) / count;
    for (const sign of lmRng.bool() ? [1, -1] : [-1, 1]) {
      const p = frames.at(s, sign * (TRACK.barrier + lmRng.range(32, 48)));
      if (index.nearest(p.x, p.z).distance < TRACK.barrier + 26) continue;
      landmarks.push({ kind: kinds[j % kinds.length] as LandmarkKind, x: p.x, z: p.z, yaw: lmRng.range(0, Math.PI * 2) });
      break;
    }
  }

  // Corner boards on the outside of tight corners (radius under 75 m), every 12 m.
  const boards: CornerBoard[] = [];
  const boardStride = Math.round(12 / TRACK.spacing);
  for (let i = 0; i < n; i += boardStride) {
    const k = curvature[i] ?? 0;
    if (Math.abs(k) > 1 / 75) boards.push({ s: frames.distance[i] ?? 0, side: k > 0 ? 1 : -1 });
  }

  return {
    seed, attempts, points, frames, index, length, curvature,
    minRadius: 1 / Math.max(1e-9, ...curvature.map(Math.abs)),
    roadHalf: TRACK.roadHalf, curb: TRACK.curb, barrier: TRACK.barrier, laps: 3,
    checkpoints, start, terrainHalf, center, elevation, height, progress, landmarks, boards,
  };
}

/** Seeded tree placement: forest patches beyond the flat band, clear of landmarks and the start area. */
export function treeSpots(track: Track, { count = 2600, spacing = 4.6 }: { count?: number; spacing?: number } = {}): TreeSpot[] {
  const rng = createRng(deriveSeed(track.seed, 'trees'));
  const mask = createNoise(deriveSeed(track.seed, 'forest'));
  const half = track.terrainHalf - 20, { center } = track;
  const clearOf = track.landmarks.map((l) => ({ x: l.x, z: l.z }));
  const startPos = track.frames.at(0);
  const spots = scatter({
    rng, count, spacing,
    bounds: [center.x - half, center.z - half, center.x + half, center.z + half],
    accept: (x, z) => {
      if (mask.fbm(x / 90, z / 90, 1, 3) < 0.47) return false;
      if (Math.hypot(x - startPos.x, z - startPos.z) < 60) return false;
      for (const c of clearOf) if (Math.hypot(x - c.x, z - c.z) < 16) return false;
      return track.index.nearest(x, z).distance > TRACK.flatBand + 5;
    },
  });
  return spots.map((p) => {
    const pine = mask.fbm(p.x / 160, p.z / 160, 9, 2) > 0.48;
    return { x: p.x, z: p.z, kind: pine ? 'pine' : 'broadleaf', scale: rng.range(0.75, 1.3), yaw: rng.range(0, Math.PI * 2), tint: rng.range(0, 1) };
  });
}

/** A stable fingerprint of the layout, for determinism tests. */
export function trackHash(track: Track): string {
  let h = 0x811c9dc5;
  const mix = (v: number) => { h ^= Math.round(v * 1000) | 0; h = Math.imul(h, 0x01000193) >>> 0; };
  for (const p of track.points) { mix(p.x); mix(p.z); }
  for (const c of track.checkpoints) mix(c);
  for (const l of track.landmarks) { mix(l.x); mix(l.z); }
  return `${track.points.length}:${h.toString(16)}`;
}
