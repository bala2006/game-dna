/**
 * Geometry helpers for the circuit world: static batches merged per material, local frames for
 * structures beside the track, a variable-offset band builder along the centerline, and the
 * placement guard that keeps scenery away from the track.
 * Units: meters. Track lateral offset `lat` is positive to the LEFT of the race direction (src/track).
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createPathIndex, type PathIndex } from '../kit/world/world/implementation.js';
import type { Track } from '../track/track.js';

const UP = new THREE.Vector3(0, 1, 0);
const KEEP = new Set(['position', 'normal', 'uv', 'color']);

export const color = (c: THREE.ColorRepresentation): THREE.Color => new THREE.Color(c);

/** Matrix from position, yaw about +Y (local +Z maps to (sin yaw, cos yaw)), optional pitch about local X and scale. */
export function mat(x: number, y: number, z: number, yaw = 0, sx = 1, sy = 1, sz = 1, pitch = 0): THREE.Matrix4 {
  const q = new THREE.Quaternion().setFromAxisAngle(UP, yaw);
  if (pitch !== 0) q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), pitch));
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
}

/** Gives a geometry the attribute set every batch shares: indexed position, normal, uv, color. */
export function prepare(g: THREE.BufferGeometry, tint?: THREE.Color, m?: THREE.Matrix4): THREE.BufferGeometry {
  if (m) g.applyMatrix4(m);
  const n = g.getAttribute('position').count;
  if (!g.index) {
    const idx: number[] = [];
    for (let i = 0; i < n; i++) idx.push(i);
    g.setIndex(idx);
  }
  if (!g.getAttribute('normal')) g.computeVertexNormals();
  if (!g.getAttribute('uv')) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
  if (tint || !g.getAttribute('color')) {
    const c = tint ?? new THREE.Color(1, 1, 1), arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.Float32BufferAttribute(arr, 3));
  }
  for (const name of Object.keys(g.attributes)) if (!KEEP.has(name)) g.deleteAttribute(name);
  g.clearGroups();
  return g;
}

/** Static geometry collected for one material and merged into a single mesh (one draw call). */
export class Batch {
  private parts: THREE.BufferGeometry[] = [];
  /** Bounding-box centers (x, z pairs) of every placed piece: whole objects, or single segments of strips. */
  private pieces: number[] = [];
  get size(): number { return this.parts.length; }
  add(g: THREE.BufferGeometry | null, tint?: THREE.ColorRepresentation, m?: THREE.Matrix4): void {
    if (!g) return;
    const p = prepare(g, tint === undefined ? undefined : new THREE.Color(tint), m);
    const piece = p.userData.piece as { step: number; size: number } | undefined, pos = p.getAttribute('position');
    const span = (from: number, count: number) => {
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let i = from; i < from + count && i < pos.count; i++) {
        const x = pos.getX(i), z = pos.getZ(i);
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z);
      }
      this.pieces.push((x0 + x1) / 2, (z0 + z1) / 2);
    };
    if (piece) for (let i = 0; i + piece.size <= pos.count; i += piece.step) span(i, piece.size);
    else span(0, pos.count);
    this.parts.push(p);
  }
  box(w: number, h: number, d: number, m: THREE.Matrix4, tint: THREE.ColorRepresentation): void {
    this.add(new THREE.BoxGeometry(w, h, d), tint, m);
  }
  cylinder(rTop: number, rBottom: number, h: number, seg: number, m: THREE.Matrix4, tint: THREE.ColorRepresentation): void {
    this.add(new THREE.CylinderGeometry(rTop, rBottom, h, seg), tint, m);
  }
  mesh(material: THREE.Material, name: string, part: WorldPart): THREE.Mesh | null {
    if (this.parts.length === 0) return null;
    const g = mergeGeometries(this.parts, false);
    for (const p of this.parts) p.dispose();
    this.parts = [];
    if (!g) throw new Error(`merge failed for ${name}`);
    g.computeBoundingBox();
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, material);
    mesh.name = name;
    mesh.userData.worldPart = part;
    mesh.userData.pieces = new Float32Array(this.pieces);
    this.pieces = [];
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    return mesh;
  }
}

/**
 * What a mesh is, for placement rules. `surface`: drawn on the ground (road, paint, kerbs, gravel, terrain).
 * `gantry` and `bridge` span the track by design. `scenery`: everything else, kept at or beyond the barrier faces.
 */
export type WorldPart = 'surface' | 'gantry' | 'bridge' | 'scenery';

/** A local frame on the ground: local +Z points away from the track (or along it), local +X sideways. */
export interface Frame { x: number; z: number; yaw: number; m: THREE.Matrix4 }

export function frame(x: number, z: number, yaw: number): Frame {
  return { x, z, yaw, m: mat(x, 0, z, yaw) };
}

/** World XZ of a local point. */
export function toWorld(f: Frame, lx: number, lz: number): { x: number; z: number } {
  const c = Math.cos(f.yaw), s = Math.sin(f.yaw);
  return { x: f.x + lx * c + lz * s, z: f.z - lx * s + lz * c };
}

/** Matrix of a local transform inside a frame. */
export function local(f: Frame, x: number, y: number, z: number, yaw = 0, sx = 1, sy = 1, sz = 1, pitch = 0): THREE.Matrix4 {
  return f.m.clone().multiply(mat(x, y, z, yaw, sx, sy, sz, pitch));
}

/** A frame beside the track at sample `index`, `lat` meters to the side, local +Z pointing away from the track. */
export function sideFrame(track: Track, index: number, lat: number): Frame {
  const s = track.at(index), side = Math.sign(lat) || 1;
  return frame(s.x + s.nx * lat, s.z + s.nz * lat, Math.atan2(s.nx * side, s.nz * side));
}

/** Local rectangle `[x0, x1] x [z0, z1]` in a frame. */
interface Rect { f: Frame; x0: number; x1: number; z0: number; z1: number }

/** Keeps placed objects off the track and off each other. Distance is to the centerline polyline (exact). */
export class Placement {
  readonly index: PathIndex;
  private rects: Rect[] = [];
  constructor(readonly track: Track) {
    this.index = createPathIndex(track.samples.map((s) => ({ x: s.x, z: s.z })), { closed: true });
  }
  dist(x: number, z: number): number { return this.index.nearest(x, z).distance; }
  /** Smallest track distance over a local footprint, sampled every 2 m or less. */
  footprintDist(f: Frame, x0: number, x1: number, z0: number, z1: number): number {
    const nx = Math.max(1, Math.ceil((x1 - x0) / 2)), nz = Math.max(1, Math.ceil((z1 - z0) / 2));
    let best = Infinity;
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) {
      const p = toWorld(f, x0 + ((x1 - x0) * i) / nx, z0 + ((z1 - z0) * j) / nz);
      best = Math.min(best, this.dist(p.x, p.z));
    }
    return best;
  }
  reserve(f: Frame, x0: number, x1: number, z0: number, z1: number, margin = 3): void {
    this.rects.push({ f, x0: x0 - margin, x1: x1 + margin, z0: z0 - margin, z1: z1 + margin });
  }
  blocked(x: number, z: number): boolean {
    for (const r of this.rects) {
      const dx = x - r.f.x, dz = z - r.f.z, c = Math.cos(r.f.yaw), s = Math.sin(r.f.yaw);
      const lx = dx * c - dz * s, lz = dx * s + dz * c;
      if (lx >= r.x0 && lx <= r.x1 && lz >= r.z0 && lz <= r.z1) return true;
    }
    return false;
  }
  /** True when a local footprint touches any reserved rectangle (sampled every 2 m). */
  overlaps(f: Frame, x0: number, x1: number, z0: number, z1: number): boolean {
    const nx = Math.max(1, Math.ceil((x1 - x0) / 2)), nz = Math.max(1, Math.ceil((z1 - z0) / 2));
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) {
      const p = toWorld(f, x0 + ((x1 - x0) * i) / nx, z0 + ((z1 - z0) * j) / nz);
      if (this.blocked(p.x, p.z)) return true;
    }
    return false;
  }
  /**
   * Moves a side frame away from the track until its footprint clears `min` meters. Returns null when it
   * cannot within `maxShift` meters. `away` is the unit direction of local +Z.
   */
  clear(f: Frame, x0: number, x1: number, z0: number, z1: number, min: number, maxShift = 30): Frame | null {
    const ax = Math.sin(f.yaw), az = Math.cos(f.yaw);
    for (let shift = 0; shift <= maxShift; shift += 1) {
      const g = frame(f.x + ax * shift, f.z + az * shift, f.yaw);
      if (this.footprintDist(g, x0, x1, z0, z1) >= min && !this.overlaps(g, x0, x1, z0, z1)) return g;
    }
    return null;
  }
}

export interface BandOptions {
  /** Lateral offsets (positive left) of the two edges at sample i. */
  lat0: (i: number) => number;
  lat1: (i: number) => number;
  y0: number;
  y1: number;
  /** Vertex color at sample i for edge 0 or 1. With `flatColor`, i is the segment index. */
  color: (i: number, edge: 0 | 1) => THREE.Color;
  /** Build segment i (from sample i to i + 1). */
  include?: (segment: number) => boolean;
  /** Meters per texture repeat along the track. */
  vTile?: number;
  /** Which way the faces look: up, toward the centerline, or away from it. */
  facing: 'up' | 'in' | 'out';
  flatColor?: boolean;
}

/**
 * A strip along the track between two per-sample lateral offsets and heights: walls, rails, gravel,
 * fences. UV u is 0 on edge 0 and 1 on edge 1; v runs along the track every `vTile` meters.
 */
export function bandGeometry(track: Track, o: BandOptions): THREE.BufferGeometry | null {
  const S = track.samples, n = S.length, pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
  const vTile = o.vTile ?? 4;
  let v = 0;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), nrm = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    if (o.include && !o.include(i)) continue;
    const j = (i + 1) % n, si = S[i], sj = S[j];
    const vi = si.s / vTile, vj = (j === 0 ? track.length : sj.s) / vTile;
    const pts: number[][] = [];
    for (const [k, sm, vv] of [[i, si, vi], [j, sj, vj]] as const) {
      const l0 = o.lat0(k), l1 = o.lat1(k);
      pts.push([sm.x + sm.nx * l0, o.y0, sm.z + sm.nz * l0], [sm.x + sm.nx * l1, o.y1, sm.z + sm.nz * l1]);
      uv.push(0, vv, 1, vv);
      const ck = o.flatColor ? i : k, c0 = o.color(ck, 0), c1 = o.color(ck, 1);
      col.push(c0.r, c0.g, c0.b, c1.r, c1.g, c1.b);
    }
    for (const p of pts) pos.push(p[0], p[1], p[2]);
    // triangle (a0, b0, a1); flip when its normal looks the wrong way
    a.set(pts[0][0], pts[0][1], pts[0][2]);
    b.set(pts[1][0], pts[1][1], pts[1][2]);
    c.set(pts[2][0], pts[2][1], pts[2][2]);
    nrm.subVectors(b, a).cross(c.sub(a));
    const midLat = (o.lat0(i) + o.lat1(i)) / 2, side = Math.sign(midLat) || 1;
    const want = o.facing === 'up' ? nrm.y : (nrm.x * si.nx + nrm.z * si.nz) * side * (o.facing === 'out' ? 1 : -1);
    const base = v;
    if (want >= 0) idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    else idx.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    v += 4;
  }
  if (v === 0) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.userData.piece = { step: 4, size: 4 };
  return g;
}

/**
 * A vertical panel through ground points `pts` (ordered), from y0 to y1, facing `face` (unit XZ, toward the
 * viewer). UVs map into `rect` [u0, v0, u1, v1] so text reads left to right for that viewer.
 */
export function panelGeometry(pts: { x: number; z: number }[], y0: number, y1: number, face: { x: number; z: number }, rect: readonly [number, number, number, number]): THREE.BufferGeometry {
  const [u0, v0, u1, v1] = rect;
  // viewer's right = (face.z, -face.x)
  const first = pts[0], last = pts[pts.length - 1];
  const dirDot = (last.x - first.x) * face.z + (last.z - first.z) * -face.x;
  const ordered = dirDot >= 0 ? pts : pts.slice().reverse();
  const len: number[] = [0];
  for (let i = 1; i < ordered.length; i++) len.push(len[i - 1] + Math.hypot(ordered[i].x - ordered[i - 1].x, ordered[i].z - ordered[i - 1].z));
  const total = len[len.length - 1] || 1, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  ordered.forEach((p, i) => {
    const u = u0 + ((u1 - u0) * len[i]) / total;
    pos.push(p.x, y0, p.z, p.x, y1, p.z);
    uv.push(u, v0, u, v1);
  });
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i + 1 < ordered.length; i++) {
    const k = i * 2;
    a.set(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]);
    b.set(pos[(k + 1) * 3], pos[(k + 1) * 3 + 1], pos[(k + 1) * 3 + 2]);
    c.set(pos[(k + 2) * 3], pos[(k + 2) * 3 + 1], pos[(k + 2) * 3 + 2]);
    const nrm = b.clone().sub(a).cross(c.clone().sub(a));
    if (nrm.x * face.x + nrm.z * face.z >= 0) idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    else idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.userData.piece = { step: 2, size: 4 };
  return g;
}

/** A flat quad on the ground: `across` wide, `along` long, centered at (x, z), long axis along `yaw`. */
export function groundQuad(x: number, z: number, yaw: number, across: number, along: number, y: number): THREE.BufferGeometry {
  return new THREE.PlaneGeometry(across, along).rotateX(-Math.PI / 2).applyMatrix4(mat(x, y, z, yaw));
}

/** Overwrites UVs with world-planar coordinates, `tile` meters per repeat. */
export function planarUv(g: THREE.BufferGeometry, tile: number): THREE.BufferGeometry {
  const p = g.getAttribute('position'), uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / tile; uv[i * 2 + 1] = -p.getZ(i) / tile; }
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

/** `true` at i when any entry within `r` samples (wrapping) is true. */
export function dilate(a: readonly boolean[], r: number): boolean[] {
  const n = a.length, out = new Array<boolean>(n).fill(false);
  for (let i = 0; i < n; i++) if (a[i]) for (let k = -r; k <= r; k++) out[(i + k + n) % n] = true;
  return out;
}

/** Instanced mesh from matrices and colors, with a bounding sphere for culling. */
export function instanced(geometry: THREE.BufferGeometry, material: THREE.Material, matrices: THREE.Matrix4[], colors: THREE.Color[] | null, name: string, part: WorldPart = 'scenery'): THREE.InstancedMesh | null {
  if (matrices.length === 0) { geometry.dispose(); return null; }
  const m = new THREE.InstancedMesh(geometry, material, matrices.length);
  matrices.forEach((mx, i) => m.setMatrixAt(i, mx));
  if (colors) colors.forEach((c, i) => m.setColorAt(i, c));
  m.instanceMatrix.needsUpdate = true;
  if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.computeBoundingBox();
  m.computeBoundingSphere();
  m.name = name;
  m.userData.worldPart = part;
  m.matrixAutoUpdate = false;
  m.updateMatrix();
  return m;
}
