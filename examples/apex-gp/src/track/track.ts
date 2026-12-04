/**
 * Track data: the single source of the circuit for sim, AI, race, world and HUD. No three.js.
 * Closed centripetal Catmull-Rom centerline, resampled every SAMPLE_STEP meters by arc length.
 * Sample 0 is the start/finish line; s increases in the race direction.
 * Left normal = (tz, -tx): at heading 0 (tangent +Z) left is +X, matching src/contracts.ts.
 */

export const SAMPLE_STEP = 2;

export interface TrackSample {
  x: number;
  z: number;
  /** Unit tangent (race direction). */
  tx: number;
  tz: number;
  /** Unit left normal. */
  nx: number;
  nz: number;
  /** Distance from start line. */
  s: number;
  /** Signed curvature 1/m, positive turning left. Smoothed. */
  curvature: number;
  /** Heading of the tangent: atan2(tx, tz). */
  heading: number;
}

export interface TrackProjection {
  index: number;
  s: number;
  /** Signed lateral offset, positive = left of travel direction. */
  lat: number;
  /** Distance from centerline point (abs lat, roughly). */
  dist: number;
}

export interface GridSlot { x: number; z: number; heading: number }

export interface Track {
  samples: TrackSample[];
  length: number;
  /** Half the asphalt width (road edge = centerline +- halfWidth). */
  halfWidth: number;
  /** Kerb strip width outside each road edge. */
  kerbWidth: number;
  /** Lateral distance of barrier faces from the centerline, each side. */
  barrierOffset: number;
  /** Sample indices of checkpoints in race order; checkpoints[0] === 0 is the start/finish line. */
  checkpoints: number[];
  /** Grid slots, pole first, behind the start line. */
  grid: GridSlot[];
  /** Nearest centerline sample. `hint` (previous index) makes it O(window). */
  project(x: number, z: number, hint?: number): TrackProjection;
  /** Sample by index with wrap-around. */
  at(index: number): TrackSample;
  /** Interpolated point/tangent at distance s (wraps). */
  pointAt(s: number): { x: number; z: number; tx: number; tz: number; nx: number; nz: number };
  /** Wrapped forward distance from s0 to s1 in [0, length). */
  ahead(s0: number, s1: number): number;
}

/** Circuit control points (m), race direction. First point is the start/finish line on the main straight. */
export const CONTROL_POINTS: ReadonlyArray<readonly [number, number]> = [
  [0, 0], [0, 200], [0, 380], [18, 520], [110, 592], [260, 582], [378, 500], [420, 380],
  [382, 262], [300, 205], [258, 105], [298, 4], [400, -58], [520, -64], [598, -140], [592, -282],
  [500, -362], [380, -384], [298, -462], [200, -560], [80, -582], [8, -500], [0, -360], [0, -180],
];

function catmull(p0: readonly number[], p1: readonly number[], p2: readonly number[], p3: readonly number[], t: number): [number, number] {
  // centripetal Catmull-Rom (alpha = 0.5)
  const d = (a: readonly number[], b: readonly number[]) => Math.pow(Math.hypot(b[0] - a[0], b[1] - a[1]), 0.5) || 1e-4;
  const t0 = 0, t1 = t0 + d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
  const u = t1 + (t2 - t1) * t;
  const out: [number, number] = [0, 0];
  for (let k = 0; k < 2; k++) {
    const a1 = ((t1 - u) / (t1 - t0)) * p0[k] + ((u - t0) / (t1 - t0)) * p1[k];
    const a2 = ((t2 - u) / (t2 - t1)) * p1[k] + ((u - t1) / (t2 - t1)) * p2[k];
    const a3 = ((t3 - u) / (t3 - t2)) * p2[k] + ((u - t2) / (t3 - t2)) * p3[k];
    const b1 = ((t2 - u) / (t2 - t0)) * a1 + ((u - t0) / (t2 - t0)) * a2;
    const b2 = ((t3 - u) / (t3 - t1)) * a2 + ((u - t1) / (t3 - t1)) * a3;
    out[k] = ((t2 - u) / (t2 - t1)) * b1 + ((u - t1) / (t2 - t1)) * b2;
  }
  return out;
}

export function createTrack(points: ReadonlyArray<readonly [number, number]> = CONTROL_POINTS): Track {
  const n = points.length;
  // dense polyline
  const dense: [number, number][] = [];
  const SUB = 60;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n], p1 = points[i], p2 = points[(i + 1) % n], p3 = points[(i + 2) % n];
    for (let j = 0; j < SUB; j++) dense.push(catmull(p0, p1, p2, p3, j / SUB));
  }
  const cum: number[] = [0];
  for (let i = 1; i <= dense.length; i++) {
    const a = dense[i - 1], b = dense[i % dense.length];
    cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const total = cum[dense.length];
  const count = Math.round(total / SAMPLE_STEP);
  const step = total / count;
  const xs: number[] = [], zs: number[] = [];
  let seg = 0;
  for (let i = 0; i < count; i++) {
    const s = i * step;
    while (cum[seg + 1] < s) seg++;
    const f = (s - cum[seg]) / (cum[seg + 1] - cum[seg] || 1);
    const a = dense[seg], b = dense[(seg + 1) % dense.length];
    xs.push(a[0] + (b[0] - a[0]) * f);
    zs.push(a[1] + (b[1] - a[1]) * f);
  }
  const samples: TrackSample[] = [];
  for (let i = 0; i < count; i++) {
    const ip = (i - 1 + count) % count, inx = (i + 1) % count;
    let tx = xs[inx] - xs[ip], tz = zs[inx] - zs[ip];
    const l = Math.hypot(tx, tz) || 1;
    tx /= l; tz /= l;
    samples.push({ x: xs[i], z: zs[i], tx, tz, nx: tz, nz: -tx, s: i * step, curvature: 0, heading: Math.atan2(tx, tz) });
  }
  // curvature from heading change over +-3 samples, then smoothed
  const raw: number[] = [];
  for (let i = 0; i < count; i++) {
    const a = samples[(i - 3 + count) % count], b = samples[(i + 3) % count];
    let dh = b.heading - a.heading;
    while (dh > Math.PI) dh -= 2 * Math.PI;
    while (dh < -Math.PI) dh += 2 * Math.PI;
    raw.push(dh / (6 * step));
  }
  for (let i = 0; i < count; i++) {
    let acc = 0;
    for (let k = -4; k <= 4; k++) acc += raw[(i + k + count) % count];
    samples[i].curvature = acc / 9;
  }

  const length = total;
  const halfWidth = 7;
  const kerbWidth = 1.2;
  const barrierOffset = 18;
  const CHECKPOINTS = 8;
  const checkpoints = Array.from({ length: CHECKPOINTS }, (_, k) => Math.round((k * count) / CHECKPOINTS) % count);

  const at = (i: number) => samples[((i % count) + count) % count];

  const grid: GridSlot[] = [];
  for (let k = 0; k < 12; k++) {
    const back = 10 + k * 8; // meters behind the line
    const idx = count - Math.round(back / step);
    const sm = at(idx);
    const side = k % 2 === 0 ? 2.6 : -2.6; // pole on the left
    grid.push({ x: sm.x + sm.nx * side, z: sm.z + sm.nz * side, heading: sm.heading });
  }

  function project(x: number, z: number, hint?: number): TrackProjection {
    let best = -1, bestD = Infinity;
    if (hint !== undefined && hint >= 0) {
      for (let k = -30; k <= 30; k++) {
        const i = ((hint + k) % count + count) % count;
        const d = (samples[i].x - x) ** 2 + (samples[i].z - z) ** 2;
        if (d < bestD) { bestD = d; best = i; }
      }
    }
    if (best < 0 || bestD > 40 * 40) {
      for (let i = 0; i < count; i++) {
        const d = (samples[i].x - x) ** 2 + (samples[i].z - z) ** 2;
        if (d < bestD) { bestD = d; best = i; }
      }
    }
    const sm = samples[best];
    const dx = x - sm.x, dz = z - sm.z;
    const along = dx * sm.tx + dz * sm.tz;
    const lat = dx * sm.nx + dz * sm.nz;
    let s = sm.s + along;
    if (s < 0) s += length;
    if (s >= length) s -= length;
    return { index: best, s, lat, dist: Math.abs(lat) };
  }

  function pointAt(sIn: number) {
    let s = sIn % length;
    if (s < 0) s += length;
    const f = s / step;
    const i0 = Math.floor(f) % count, i1 = (i0 + 1) % count, u = f - Math.floor(f);
    const a = samples[i0], b = samples[i1];
    let tx = a.tx + (b.tx - a.tx) * u, tz = a.tz + (b.tz - a.tz) * u;
    const l = Math.hypot(tx, tz) || 1;
    tx /= l; tz /= l;
    return { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, tx, tz, nx: tz, nz: -tx };
  }

  const ahead = (s0: number, s1: number) => { let d = (s1 - s0) % length; if (d < 0) d += length; return d; };

  return { samples, length, halfWidth, kerbWidth, barrierOffset, checkpoints, grid, project, at, pointAt, ahead };
}
