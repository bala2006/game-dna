/**
 * Low-level procedural shape builders for the open-wheel race car. Car-local axes: +Z forward, +Y up, +X left, meters.
 * Every builder returns a fresh BufferGeometry with position, normal and uv.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export type V3 = readonly [number, number, number];
export type P2 = readonly [number, number];

/** One cross-section of a loft: superellipse centered at cx, from y = b to y = t, half width w. */
export interface Station {
  z: number;
  cx?: number;
  w: number;
  b: number;
  t: number;
  /** Superellipse exponent of the upper half (2 = ellipse, larger = boxier). */
  nT?: number;
  /** Superellipse exponent of the lower half. */
  nB?: number;
}
export type FullStation = Required<Station>;

const full = (s: Station): FullStation => ({ z: s.z, cx: s.cx ?? 0, w: s.w, b: s.b, t: s.t, nT: s.nT ?? 2.5, nB: s.nB ?? 2.5 });
const KEYS = ['z', 'cx', 'w', 'b', 't', 'nT', 'nB'] as const;

function catmull(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (3 * p1 - p0 - 3 * p2 + p3) * t3);
}

/** Catmull-Rom resampling of stations, sorted front (high z) to back. */
export function smoothStations(input: readonly Station[], steps: number): FullStation[] {
  const st = input.map(full).sort((a, b) => b.z - a.z);
  if (st.length < 3 || steps <= 1) return st;
  const out: FullStation[] = [];
  for (let i = 0; i < st.length - 1; i++) {
    const p0 = st[Math.max(0, i - 1)]!, p1 = st[i]!, p2 = st[i + 1]!, p3 = st[Math.min(st.length - 1, i + 2)]!;
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      const s = { ...p1 };
      for (const key of KEYS) s[key] = catmull(p0[key], p1[key], p2[key], p3[key], t);
      s.w = Math.max(0.002, s.w);
      if (s.t - s.b < 0.004) s.t = s.b + 0.004;
      out.push(s);
    }
  }
  out.push(st[st.length - 1]!);
  return out;
}

/** Linear sample of a dense station list at z (clamped). */
export function sampleStation(dense: readonly FullStation[], z: number): FullStation {
  for (let i = 0; i < dense.length - 1; i++) {
    const a = dense[i]!, b = dense[i + 1]!;
    if (z <= a.z && z >= b.z) {
      const f = a.z === b.z ? 0 : (a.z - z) / (a.z - b.z);
      const s = { ...a };
      for (const key of KEYS) s[key] = a[key] + (b[key] - a[key]) * f;
      return s;
    }
  }
  return z > dense[0]!.z ? dense[0]! : dense[dense.length - 1]!;
}

function ringPoint(s: FullStation, th: number): P2 {
  const c = Math.cos(th), sn = Math.sin(th);
  const e = 2 / (sn >= 0 ? s.nT : s.nB);
  const cy = (s.b + s.t) / 2, h = (s.t - s.b) / 2;
  return [s.cx + s.w * Math.sign(c) * Math.pow(Math.abs(c), e), cy + h * Math.sign(sn) * Math.pow(Math.abs(sn), e)];
}

/** Closed loft through stations ordered front to back (z decreasing), with flat end caps. */
export function loft(st: readonly FullStation[], radial = 32): THREE.BufferGeometry {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const ring = radial + 1;
  for (const s of st) {
    const h = (s.t - s.b) / 2;
    const perim = 2 * Math.PI * Math.sqrt((s.w * s.w + h * h) / 2);
    for (let i = 0; i <= radial; i++) {
      const [x, y] = ringPoint(s, -Math.PI / 2 + (i / radial) * Math.PI * 2);
      pos.push(x, y, s.z);
      uv.push((i / radial) * perim, -s.z);
    }
  }
  for (let j = 0; j < st.length - 1; j++) {
    for (let i = 0; i < radial; i++) {
      const a = j * ring + i, b = (j + 1) * ring + i, c = a + 1, d = b + 1;
      idx.push(a, b, c, c, b, d);
    }
  }
  const cap = (s: FullStation, front: boolean) => {
    const base = pos.length / 3;
    pos.push(s.cx, (s.b + s.t) / 2, s.z);
    uv.push(0, 0);
    for (let i = 0; i <= radial; i++) {
      const [x, y] = ringPoint(s, -Math.PI / 2 + (i / radial) * Math.PI * 2);
      pos.push(x, y, s.z);
      uv.push(x - s.cx, y);
    }
    for (let i = 0; i < radial; i++) {
      const p = base + 1 + i, q = p + 1;
      if (front) idx.push(base, p, q); else idx.push(base, q, p);
    }
  };
  cap(st[0]!, true);
  cap(st[st.length - 1]!, false);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export const loftStations = (st: readonly Station[], steps = 4, radial = 32) => loft(smoothStations(st, steps), radial);

/** Profile point for a surface of revolution about the X axis: radius r, axial offset a, color slot c. */
export interface Prof { r: number; a: number; c: number }

/**
 * Surface of revolution about +X. Repeat a profile point to get a sharp corner or a crisp color edge.
 * The outward side is to the left of the profile direction in (a, r) space.
 */
export function revolve(prof: readonly Prof[], seg: number, color: (slot: number, u: number) => THREE.Color): THREE.BufferGeometry {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
  const n = prof.length;
  for (let k = 0; k < n; k++) {
    const p = prof[k]!;
    const prev = prof[Math.max(0, k - 1)]!, next = prof[Math.min(n - 1, k + 1)]!;
    let ta = next.a - prev.a, tr = next.r - prev.r;
    let l = Math.hypot(ta, tr);
    if (l < 1e-9) { ta = 0; tr = 1; l = 1; }
    const na = -tr / l, nr = ta / l;
    for (let i = 0; i <= seg; i++) {
      const u = (i / seg) * Math.PI * 2;
      const cu = Math.cos(u), su = Math.sin(u);
      pos.push(p.a, p.r * cu, p.r * su);
      nor.push(na, nr * cu, nr * su);
      uv.push(i / seg, k / (n - 1));
      const c = color(p.c, u);
      col.push(c.r, c.g, c.b);
    }
  }
  const ring = seg + 1;
  for (let k = 0; k < n - 1; k++) {
    for (let i = 0; i < seg; i++) {
      const a = k * ring + i, b = (k + 1) * ring + i, c = a + 1, d = b + 1;
      idx.push(a, c, b, c, d, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}

/** Flat plate in the YZ plane: outline as (z, y) points, extruded along +X from x0 by thickness. */
export function plate(pts: readonly P2[], thickness: number, x0: number): THREE.BufferGeometry {
  const shape = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(-z, y)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 6 });
  g.rotateY(Math.PI / 2);
  g.translate(x0, 0, 0);
  return g;
}

/** Horizontal slab: outline as (x, z) points, from y0 up by thickness. */
export function slab(pts: readonly P2[], thickness: number, y0: number): THREE.BufferGeometry {
  const shape = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  g.translate(0, y0, 0);
  return g;
}

export interface WingSpec {
  chord: number;
  /** Max thickness (m). */
  thick: number;
  /** Angle of attack (rad); positive lifts the trailing edge. */
  aoa: number;
  /** Camber height (m), bulging downward as on an inverted wing. */
  camber: number;
  span: number;
  /** Span center x, leading-edge y and z. */
  x: number;
  y: number;
  z: number;
}

/** Wing element: inverted airfoil extruded along X, leading edge at z, chord running rearward. */
export function wing(o: WingSpec): THREE.BufferGeometry {
  const N = 14;
  const xs = Array.from({ length: N + 1 }, (_, k) => 0.5 - 0.5 * Math.cos((Math.PI * k) / N));
  const ca = Math.cos(o.aoa), sa = Math.sin(o.aoa);
  const surf = (xc: number, upper: boolean) => {
    const yt = 5 * o.thick * (0.2969 * Math.sqrt(xc) - 0.126 * xc - 0.3516 * xc * xc + 0.2843 * xc ** 3 - 0.1015 * xc ** 4);
    const yc = -o.camber * 4 * xc * (1 - xc);
    const s = xc * o.chord, y = yc + (upper ? yt : -yt) + 0.0005;
    return new THREE.Vector2(s * ca - y * sa, s * sa + y * ca);
  };
  const pts: THREE.Vector2[] = [];
  for (let k = N; k >= 0; k--) pts.push(surf(xs[k]!, true));
  for (let k = 1; k < N; k++) pts.push(surf(xs[k]!, false));
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: o.span, bevelEnabled: false });
  g.rotateY(Math.PI / 2);
  g.translate(o.x - o.span / 2, o.y, o.z);
  return g;
}

/** Cylinder between two points. */
export function rod(a: V3, b: V3, r: number, seg = 6): THREE.BufferGeometry {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const dir = vb.clone().sub(va);
  const g = new THREE.CylinderGeometry(r, r, dir.length(), seg, 1, false);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()));
  const m = va.add(vb).multiplyScalar(0.5);
  g.translate(m.x, m.y, m.z);
  return g;
}

export function box(w: number, h: number, d: number, x: number, y: number, z: number): THREE.BufferGeometry {
  return new THREE.BoxGeometry(w, h, d).translate(x, y, z);
}

/** Elliptic disc with its axis along Z. */
export function disc(rx: number, ry: number, depth: number, x: number, y: number, z: number, seg = 24): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(1, 1, depth, seg);
  g.rotateX(Math.PI / 2);
  g.scale(rx, ry, 1);
  g.translate(x, y, z);
  return g;
}

/** Cylinder with its axis along X. */
export function axleCylinder(r: number, len: number, x: number, y: number, z: number, seg = 16): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  g.rotateZ(Math.PI / 2);
  g.translate(x, y, z);
  return g;
}

export function tube(points: readonly V3[], r: number, segments = 48, radial = 8): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return new THREE.TubeGeometry(curve, segments, r, radial, false);
}

function prep(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const out = g.index ? g.toNonIndexed() : g.clone();
  if (!out.getAttribute('normal')) out.computeVertexNormals();
  for (const name of Object.keys(out.attributes)) {
    if (name !== 'position' && name !== 'normal' && name !== 'uv') out.deleteAttribute(name);
  }
  if (!out.getAttribute('uv')) out.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(out.getAttribute('position').count * 2), 2));
  out.clearGroups();
  out.morphAttributes = {};
  return out;
}

/** Merge static parts that share one material into a single geometry (one draw call). */
export function merge(parts: readonly THREE.BufferGeometry[]): THREE.BufferGeometry {
  const prepped = parts.map(prep);
  const g = mergeGeometries(prepped, false);
  if (!g) throw new Error('car: mergeGeometries failed');
  for (const p of parts) p.dispose();
  for (const p of prepped) p.dispose();
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}

/** Build a left/right pair with side = +1 (left, +X) and -1 (right). */
export const pair = (fn: (side: 1 | -1) => THREE.BufferGeometry): THREE.BufferGeometry[] => [fn(1), fn(-1)];
