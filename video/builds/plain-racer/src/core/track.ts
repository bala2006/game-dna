import { rngFor } from './rng';
import { makeBaseHeight } from './terrain';
import { BARRIER_OFFSET, ROAD_HALF_WIDTH, SAMPLE_SPACING } from './constants';

export interface Vec2 {
  x: number;
  z: number;
}

export interface Projection {
  /** Segment index (sample i to i+1). */
  seg: number;
  /** Distance along the track, in [0, length). */
  s: number;
  /** Signed distance from the centreline; positive is to the right of the driving direction. */
  lateral: number;
  /** Unsigned distance from the centreline. */
  dist: number;
  /** Closest centreline point. */
  cx: number;
  cz: number;
  /** Unit vector from the closest centreline point towards the query point. */
  ox: number;
  oz: number;
  /** Segment tangent. */
  tx: number;
  tz: number;
}

export interface TrackPoint {
  x: number;
  z: number;
  y: number;
  tx: number;
  tz: number;
  heading: number;
}

const MIN_RADIUS = 45;

function catmullRomClosed(ctrl: Vec2[], perSeg: number): Vec2[] {
  const out: Vec2[] = [];
  const n = ctrl.length;
  const f = (a: number, b: number, c: number, d: number, t: number) => {
    const t2 = t * t;
    const t3 = t2 * t;
    return 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  };
  for (let i = 0; i < n; i++) {
    const p0 = ctrl[(i - 1 + n) % n];
    const p1 = ctrl[i];
    const p2 = ctrl[(i + 1) % n];
    const p3 = ctrl[(i + 2) % n];
    for (let k = 0; k < perSeg; k++) {
      const t = k / perSeg;
      out.push({ x: f(p0.x, p1.x, p2.x, p3.x, t), z: f(p0.z, p1.z, p2.z, p3.z, t) });
    }
  }
  return out;
}

function resampleClosed(pts: Vec2[], spacing: number): Vec2[] {
  const n = pts.length;
  const cum = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    cum[i + 1] = cum[i] + Math.hypot(b.x - a.x, b.z - a.z);
  }
  const total = cum[n];
  const m = Math.max(16, Math.round(total / spacing));
  const step = total / m;
  const out: Vec2[] = [];
  let j = 0;
  for (let k = 0; k < m; k++) {
    const target = k * step;
    while (j < n - 1 && cum[j + 1] < target) j++;
    const segL = cum[j + 1] - cum[j];
    const t = segL > 0 ? (target - cum[j]) / segL : 0;
    const a = pts[j];
    const b = pts[(j + 1) % n];
    out.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t });
  }
  return out;
}

function smoothClosed(pts: Vec2[], passes: number): Vec2[] {
  let cur = pts;
  const n = pts.length;
  for (let p = 0; p < passes; p++) {
    const next: Vec2[] = new Array(n);
    for (let i = 0; i < n; i++) {
      const a = cur[(i - 1 + n) % n];
      const b = cur[i];
      const c = cur[(i + 1) % n];
      next[i] = { x: (a.x + 2 * b.x + c.x) / 4, z: (a.z + 2 * b.z + c.z) / 4 };
    }
    cur = next;
  }
  return cur;
}

function vertexCurvature(pts: Vec2[]): Float64Array {
  const n = pts.length;
  const k = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const a = pts[(i - 1 + n) % n];
    const b = pts[i];
    const c = pts[(i + 1) % n];
    const h1 = Math.atan2(b.x - a.x, b.z - a.z);
    const h2 = Math.atan2(c.x - b.x, c.z - b.z);
    let d = h2 - h1;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    const len = (Math.hypot(b.x - a.x, b.z - a.z) + Math.hypot(c.x - b.x, c.z - b.z)) / 2;
    k[i] = Math.abs(d) / Math.max(len, 1e-6);
  }
  return k;
}

/** True when distant parts of the loop come too close (barriers would overlap). */
function hasCloseApproach(pts: Vec2[]): boolean {
  const n = pts.length;
  const skip = Math.ceil(90 / SAMPLE_SPACING);
  const minD2 = (2 * BARRIER_OFFSET + 10) ** 2;
  for (let i = 0; i < n; i += 2) {
    for (let j = i + skip; j < n; j += 2) {
      if (n - (j - i) < skip) continue;
      const dx = pts[i].x - pts[j].x;
      const dz = pts[i].z - pts[j].z;
      if (dx * dx + dz * dz < minD2) return true;
    }
  }
  return false;
}

function generateCenterline(seed: string): Vec2[] {
  for (let attempt = 0; attempt < 12; attempt++) {
    const rng = rngFor(seed, `track${attempt}`);
    const count = 9 + Math.floor(rng() * 5);
    const baseR = 200 + rng() * 80;
    const stretch = 1 + rng() * 0.4;
    const rot = rng() * Math.PI * 2;
    const ctrl: Vec2[] = [];
    for (let i = 0; i < count; i++) {
      const a = ((i + (rng() - 0.5) * 0.5) / count) * Math.PI * 2;
      const r = baseR * (0.7 + rng() * 0.48);
      const x0 = Math.cos(a) * r * stretch;
      const z0 = Math.sin(a) * r;
      ctrl.push({ x: x0 * Math.cos(rot) - z0 * Math.sin(rot), z: x0 * Math.sin(rot) + z0 * Math.cos(rot) });
    }
    let pts = resampleClosed(catmullRomClosed(ctrl, 48), SAMPLE_SPACING);
    for (let iter = 0; iter < 60; iter++) {
      const k = vertexCurvature(pts);
      let maxK = 0;
      for (let i = 0; i < k.length; i++) maxK = Math.max(maxK, k[i]);
      if (1 / maxK >= MIN_RADIUS) break;
      pts = resampleClosed(smoothClosed(pts, 3), SAMPLE_SPACING);
    }
    if (!hasCloseApproach(pts)) return pts;
  }
  // Fallback: a plain ellipse is always valid.
  const pts: Vec2[] = [];
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    pts.push({ x: Math.cos(a) * 300, z: Math.sin(a) * 200 });
  }
  return resampleClosed(pts, SAMPLE_SPACING);
}

/** A closed circuit sampled every ~4 m. Driving direction is increasing sample index. */
export class Track {
  readonly n: number;
  readonly px: Float64Array;
  readonly pz: Float64Array;
  readonly py: Float64Array;
  /** Cumulative distance at sample i; s[n] === length. */
  readonly s: Float64Array;
  readonly segLen: Float64Array;
  readonly tx: Float64Array;
  readonly tz: Float64Array;
  readonly curvature: Float64Array;
  readonly length: number;
  readonly halfWidth = ROAD_HALF_WIDTH;
  readonly barrierOffset = BARRIER_OFFSET;
  /** Track distances of checkpoint 1 and checkpoint 2. The start/finish line is at s = 0. */
  readonly checkpoints: [number, number];
  /** Track distance of the start grid (just behind the line). */
  readonly gridS: number;

  constructor(readonly seed: string, pts: Vec2[], heights: ArrayLike<number>) {
    const n = pts.length;
    this.n = n;
    this.px = new Float64Array(n);
    this.pz = new Float64Array(n);
    this.py = new Float64Array(n);
    this.s = new Float64Array(n + 1);
    this.segLen = new Float64Array(n);
    this.tx = new Float64Array(n);
    this.tz = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      this.px[i] = pts[i].x;
      this.pz[i] = pts[i].z;
      this.py[i] = heights[i];
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const dx = this.px[j] - this.px[i];
      const dz = this.pz[j] - this.pz[i];
      const l = Math.hypot(dx, dz);
      this.segLen[i] = l;
      this.tx[i] = dx / l;
      this.tz[i] = dz / l;
      this.s[i + 1] = this.s[i] + l;
    }
    this.length = this.s[n];
    const raw = vertexCurvature(pts);
    this.curvature = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      this.curvature[i] = (raw[(i - 1 + n) % n] + 2 * raw[i] + raw[(i + 1) % n]) / 4;
    }
    this.checkpoints = [this.length / 3, (this.length * 2) / 3];
    this.gridS = this.length - 12;
  }

  static generate(seed: string): Track {
    const pts = generateCenterline(seed);
    const base = makeBaseHeight(seed);
    const n = pts.length;
    let h = pts.map((p) => base(p.x, p.z));
    const win = 14;
    for (let pass = 0; pass < 4; pass++) {
      const next = new Array<number>(n);
      for (let i = 0; i < n; i++) {
        let sum = 0;
        for (let k = -win; k <= win; k++) sum += h[(i + k + n) % n];
        next[i] = sum / (2 * win + 1);
      }
      h = next;
    }
    return new Track(seed, pts, h);
  }

  wrapS(s: number): number {
    const L = this.length;
    s %= L;
    return s < 0 ? s + L : s;
  }

  segmentAt(s: number): number {
    s = this.wrapS(s);
    let lo = 0;
    let hi = this.n - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (this.s[mid] <= s) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  }

  pointAt(s: number): TrackPoint {
    s = this.wrapS(s);
    const i = this.segmentAt(s);
    const j = (i + 1) % this.n;
    const t = (s - this.s[i]) / this.segLen[i];
    return {
      x: this.px[i] + (this.px[j] - this.px[i]) * t,
      z: this.pz[i] + (this.pz[j] - this.pz[i]) * t,
      y: this.py[i] + (this.py[j] - this.py[i]) * t,
      tx: this.tx[i],
      tz: this.tz[i],
      heading: Math.atan2(this.tx[i], this.tz[i]),
    };
  }

  elevationAt(s: number): number {
    s = this.wrapS(s);
    const i = this.segmentAt(s);
    const j = (i + 1) % this.n;
    const t = (s - this.s[i]) / this.segLen[i];
    return this.py[i] + (this.py[j] - this.py[i]) * t;
  }

  curvatureAt(s: number): number {
    s = this.wrapS(s);
    const i = this.segmentAt(s);
    const j = (i + 1) % this.n;
    const t = (s - this.s[i]) / this.segLen[i];
    return this.curvature[i] + (this.curvature[j] - this.curvature[i]) * t;
  }

  /** World position of a point at track distance s and signed lateral offset (positive = right). */
  offsetPoint(s: number, lateral: number): Vec2 {
    const p = this.pointAt(s);
    return { x: p.x - p.tz * lateral, z: p.z + p.tx * lateral };
  }

  /**
   * Closest point on the centreline. With a segment hint, only nearby segments are searched
   * (falls back to a full search if nothing close is found).
   */
  project(x: number, z: number, hint = -1): Projection {
    const n = this.n;
    let best = -1;
    let bestD2 = Infinity;
    let bestT = 0;
    const test = (i: number) => {
      const ax = this.px[i];
      const az = this.pz[i];
      const l = this.segLen[i];
      let t = ((x - ax) * this.tx[i] + (z - az) * this.tz[i]) / l;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const cx = ax + this.tx[i] * l * t;
      const cz = az + this.tz[i] * l * t;
      const d2 = (x - cx) * (x - cx) + (z - cz) * (z - cz);
      if (d2 < bestD2) {
        bestD2 = d2;
        best = i;
        bestT = t;
      }
    };
    if (hint >= 0) {
      for (let k = -24; k <= 24; k++) test((((hint + k) % n) + n) % n);
    }
    if (hint < 0 || bestD2 > 30 * 30) {
      for (let i = 0; i < n; i++) test(i);
    }
    const i = best;
    const tx = this.tx[i];
    const tz = this.tz[i];
    const cx = this.px[i] + tx * this.segLen[i] * bestT;
    const cz = this.pz[i] + tz * this.segLen[i] * bestT;
    const dist = Math.sqrt(bestD2);
    // Right-hand normal of the segment: (-tz, tx).
    const side = (x - cx) * -tz + (z - cz) * tx >= 0 ? 1 : -1;
    let ox = -tz * side;
    let oz = tx * side;
    if (dist > 1e-6) {
      ox = (x - cx) / dist;
      oz = (z - cz) / dist;
    }
    return {
      seg: i,
      s: this.wrapS(this.s[i] + this.segLen[i] * bestT),
      lateral: side * dist,
      dist,
      cx,
      cz,
      ox,
      oz,
      tx,
      tz,
    };
  }
}

/** Shortest signed difference of two track distances on a loop of length L. */
export function wrapDelta(d: number, L: number): number {
  d = ((d % L) + L) % L;
  return d > L / 2 ? d - L : d;
}
