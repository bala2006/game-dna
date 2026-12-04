import * as THREE from 'three';
import { clamp, smoothstep, type Noise, type Rng } from '../../math/random/implementation.js';

/** A point on the ground plane. 1 unit = 1 m. */
export interface GroundPoint { x: number; z: number }

export interface PathHit {
  distance: number;
  /** Index of the nearest segment, from point `index` to point `index + 1`. */
  index: number;
  /** Position along that segment, 0 to 1. */
  t: number;
}

export interface PathIndex {
  nearest(x: number, z: number): PathHit;
}

/**
 * Exact nearest point on a polyline. Segments are grouped into a bounding-volume tree over runs of
 * consecutive segments, so a far point costs about as much as a near one. Ties go to the lower segment
 * index, which matches a linear scan. `cell` is still accepted so existing calls compile; it has no effect.
 */
export function createPathIndex(points: readonly GroundPoint[], { closed = true }: { closed?: boolean; cell?: number } = {}): PathIndex {
  const n = Math.max(0, closed ? points.length : points.length - 1), LEAF = 8;
  const ax = new Float64Array(n), az = new Float64Array(n), bx = new Float64Array(n), bz = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const a = points[i] as GroundPoint, b = points[(i + 1) % points.length] as GroundPoint;
    ax[i] = a.x; az[i] = a.z; bx[i] = b.x; bz[i] = b.z;
  }
  const cap = 2 * n + 2;
  const box = new Float64Array(4 * cap), from = new Int32Array(cap), to = new Int32Array(cap), left = new Int32Array(cap), right = new Int32Array(cap);
  let nodes = 0;
  const build = (lo: number, hi: number): number => {
    const id = nodes++;
    let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    for (let i = lo; i < hi; i++) {
      x0 = Math.min(x0, ax[i]!, bx[i]!); x1 = Math.max(x1, ax[i]!, bx[i]!);
      z0 = Math.min(z0, az[i]!, bz[i]!); z1 = Math.max(z1, az[i]!, bz[i]!);
    }
    box[4 * id] = x0; box[4 * id + 1] = z0; box[4 * id + 2] = x1; box[4 * id + 3] = z1;
    from[id] = lo; to[id] = hi;
    if (hi - lo <= LEAF) { left[id] = -1; return id; }
    const mid = (lo + hi) >> 1;
    left[id] = build(lo, mid);
    right[id] = build(mid, hi);
    return id;
  };
  build(0, n);
  const gap = (id: number, x: number, z: number): number =>
    Math.hypot(Math.max(box[4 * id]! - x, 0, x - box[4 * id + 2]!), Math.max(box[4 * id + 1]! - z, 0, z - box[4 * id + 3]!));
  const stack = new Int32Array(64);
  return {
    nearest(x, z) {
      let distance = Infinity, index = 0, t = 0, top = 1;
      stack[0] = 0;
      while (top > 0) {
        const id = stack[--top]!;
        if (gap(id, x, z) > distance + 1e-9) continue;
        if (left[id]! < 0) {
          for (let i = from[id]!; i < to[id]!; i++) {
            const dx = bx[i]! - ax[i]!, dz = bz[i]! - az[i]!, len2 = dx * dx + dz * dz || 1;
            const u = clamp(((x - ax[i]!) * dx + (z - az[i]!) * dz) / len2, 0, 1);
            const d = Math.hypot(ax[i]! + dx * u - x, az[i]! + dz * u - z);
            if (d < distance || (d === distance && i < index)) { distance = d; index = i; t = u; }
          }
        } else {
          const l = left[id]!, r = right[id]!;
          if (gap(l, x, z) <= gap(r, x, z)) { stack[top++] = r; stack[top++] = l; } else { stack[top++] = l; stack[top++] = r; }
        }
      }
      return { distance, index, t };
    },
  };
}

/** Tangents and distances along a path, so features can be placed beside it. */
export interface PathFrames {
  points: readonly GroundPoint[];
  tangents: GroundPoint[];
  /** Distance along the path to each point. */
  distance: number[];
  total: number;
  closed: boolean;
  count: number;
  /** The point `side` meters to the left of point `i` (negative: right). */
  offset(i: number, side: number): GroundPoint;
  /** Position, tangent and point index at `s` meters along the path, `side` meters to its left. */
  at(s: number, side?: number): GroundPoint & { tangent: GroundPoint; index: number };
}

export function pathFrames(points: readonly GroundPoint[], { closed = true } = {}): PathFrames {
  const n = points.length;
  if (n < 2) throw new Error('pathFrames needs at least two points');
  const pt = (i: number) => points[closed ? (i + n) % n : clamp(i, 0, n - 1)] as GroundPoint;
  const tangents = points.map((_, i) => {
    const a = pt(i - 1), b = pt(i + 1), dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1;
    return { x: dx / l, z: dz / l };
  });
  const distance = [0];
  for (let i = 1; i < n; i++) distance.push((distance[i - 1] ?? 0) + Math.hypot(pt(i).x - pt(i - 1).x, pt(i).z - pt(i - 1).z));
  const total = (distance[n - 1] ?? 0) + (closed ? Math.hypot(pt(0).x - pt(n - 1).x, pt(0).z - pt(n - 1).z) : 0);
  const offset = (i: number, side: number): GroundPoint => {
    const p = pt(i), t = tangents[closed ? (i + n) % n : clamp(i, 0, n - 1)] as GroundPoint;
    return { x: p.x - t.z * side, z: p.z + t.x * side };
  };
  const at = (s: number, side = 0) => {
    const d = closed ? ((s % total) + total) % total : clamp(s, 0, total);
    let lo = 0, hi = n - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if ((distance[mid] ?? 0) <= d) lo = mid; else hi = mid - 1; }
    const next = closed ? (lo + 1) % n : Math.min(lo + 1, n - 1);
    const segLen = (lo + 1 < n ? distance[lo + 1] ?? total : total) - (distance[lo] ?? 0) || 1;
    const f = clamp((d - (distance[lo] ?? 0)) / segLen, 0, 1), a = offset(lo, side), b = offset(next, side);
    return { x: a.x + (b.x - a.x) * f, z: a.z + (b.z - a.z) * f, tangent: tangents[lo] as GroundPoint, index: lo };
  };
  return { points, tangents, distance, total, closed, count: n, offset, at };
}

/**
 * A strip along a path, between two side offsets and at two heights: road surfaces, lines,
 * curbs, rails (one offset, two heights), trails and rivers. UV v runs along the path every `vTile` meters.
 */
export function ribbonGeometry(frames: PathFrames, { from, to, y0 = 0, y1 = y0, vTile = 3.5, colorOf = null, skip = null, flatColor = false }: {
  from: number;
  to: number;
  y0?: number;
  y1?: number;
  vTile?: number;
  /** Vertex color per path point and side offset. */
  colorOf?: ((index: number, side: number) => THREE.Color) | null;
  /** Leave out segment `i`: dashes, gaps. */
  skip?: ((segment: number) => boolean) | null;
  /** One color per segment instead of blending between points: curb blocks. */
  flatColor?: boolean;
}): THREE.BufferGeometry {
  const { count, closed, distance, total } = frames, pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
  const segments = closed ? count : count - 1;
  let n = 0;
  for (let i = 0; i < segments; i++) {
    if (skip?.(i)) continue;
    for (const j of [i, i + 1]) {
      const k = j % count, a = frames.offset(k, from), b = frames.offset(k, to), v = (j === count ? total : distance[k] ?? 0) / vTile;
      pos.push(a.x, y0, a.z, b.x, y1, b.z);
      uv.push(0, v, 1, v);
      if (colorOf) { const ck = flatColor ? i : k, c = colorOf(ck, from), d = colorOf(ck, to); col.push(c.r, c.g, c.b, d.r, d.g, d.b); }
    }
    idx.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    n += 4;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (colorOf) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export type HeightFn = (x: number, z: number) => number;

/**
 * Pure height function: fractal hills, flat along a path and blended back over `blend` meters,
 * plus an optional ring of far ranges for the horizon.
 */
export function createHeightField({ noise, path = null, flatWidth = 10, blend = 40, hills = { amplitude: 30, scale: 220 }, ranges = null, floor = -2, octaves = 5 }: {
  noise: Noise;
  path?: PathIndex | null;
  flatWidth?: number;
  blend?: number;
  hills?: { amplitude: number; scale: number };
  ranges?: { inner: number; outer: number; height: number; scale: number; cx?: number; cz?: number; stretch?: number } | null;
  floor?: number;
  /** Octaves of the hill and range fractals (default 5). */
  octaves?: number;
}): HeightFn {
  return (x, z) => {
    const keep = path ? smoothstep(flatWidth, flatWidth + blend, path.nearest(x, z).distance) : 1;
    let y = (noise.fbm(x / hills.scale, z / hills.scale, 21, octaves) - 0.45) * 2 * hills.amplitude * keep;
    if (ranges) {
      const r = Math.hypot((x - (ranges.cx ?? 0)) / (ranges.stretch ?? 1), z - (ranges.cz ?? 0));
      y += smoothstep(ranges.inner, ranges.outer, r) * (0.35 + noise.fbm(x / ranges.scale, z / ranges.scale, 33, octaves)) * ranges.height;
    }
    return Math.max(floor, y);
  };
}

/**
 * Poisson-disc style placement: no two points closer than `spacing`, and only where `accept` agrees.
 * When fewer than `count` points fit, `onShortfall` gets the number missing. Random placement jams near 0.7 points
 * per spacing squared, so a crowded area stops short.
 */
export function scatter({ rng, count, bounds, spacing = 1, accept = () => true, maxTries = count * 30, onShortfall }: {
  rng: Rng;
  count: number;
  /** `[minX, minZ, maxX, maxZ]`. */
  bounds: readonly [number, number, number, number];
  spacing?: number;
  accept?: (x: number, z: number) => boolean;
  maxTries?: number;
  onShortfall?: (missing: number) => void;
}): GroundPoint[] {
  const [minX, minZ, maxX, maxZ] = bounds, cell = spacing / Math.SQRT2, grid = new Map<string, GroundPoint>(), out: GroundPoint[] = [];
  for (let tries = 0; tries < maxTries && out.length < count; tries++) {
    const x = rng.range(minX, maxX), z = rng.range(minZ, maxZ);
    const gx = Math.floor(x / cell), gz = Math.floor(z / cell);
    let ok = true;
    for (let i = -2; i <= 2 && ok; i++) for (let j = -2; j <= 2 && ok; j++) {
      const p = grid.get(`${gx + i},${gz + j}`);
      if (p && Math.hypot(p.x - x, p.z - z) < spacing) ok = false;
    }
    if (!ok || !accept(x, z)) continue;
    const p = { x, z };
    grid.set(`${gx},${gz}`, p);
    out.push(p);
  }
  if (out.length < count) onShortfall?.(count - out.length);
  return out;
}

/**
 * A square of terrain centered on `offset` (default: the origin), displaced by `height`, with optional vertex color by rule.
 * Normals come from one extra ring of samples beyond each edge, so chunks with the same spacing share edge normals.
 */
export function heightfieldGeometry({ size, segments, height, color = null, uvTile = 8, offset = { x: 0, z: 0 } }: {
  size: number;
  segments: number;
  height: HeightFn;
  /** Color from position and the normal's up component (1 flat, 0 vertical). */
  color?: ((x: number, y: number, z: number, up: number) => THREE.Color) | null;
  /** Meters per texture repeat. */
  uvTile?: number;
  /** Chunk center in world x and z, in meters. Positions are world coordinates. */
  offset?: { x: number; z: number };
}): THREE.BufferGeometry {
  const s = size / segments, half = size / 2, stride = segments + 3;
  const ring = new THREE.PlaneGeometry(size + 2 * s, size + 2 * s, segments + 2, segments + 2).rotateX(-Math.PI / 2);
  const rp = ring.getAttribute('position');
  for (let i = 0; i < rp.count; i++) rp.setY(i, height(offset.x + rp.getX(i), offset.z + rp.getZ(i)));
  ring.computeVertexNormals();
  const rn = ring.getAttribute('normal');

  const g = new THREE.PlaneGeometry(size, size, segments, segments).rotateX(-Math.PI / 2);
  const p = g.getAttribute('position'), n = g.getAttribute('normal'), uv = g.getAttribute('uv');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), r = (Math.round((z + half) / s) + 1) * stride + Math.round((x + half) / s) + 1;
    p.setXYZ(i, offset.x + x, height(offset.x + x, offset.z + z), offset.z + z);
    n.setXYZ(i, rn.getX(r), rn.getY(r), rn.getZ(r));
  }
  if (color) {
    const c: number[] = [];
    for (let i = 0; i < p.count; i++) { const col = color(p.getX(i), p.getY(i), p.getZ(i), n.getY(i)); c.push(col.r, col.g, col.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  }
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * size + offset.x) / uvTile, (uv.getY(i) * size - offset.z) / uvTile);
  return g;
}

/** Fades a material's color map toward `farColor` between `near` and `far` meters, which hides tiling. */
export function fadeTextureWithDistance<M extends THREE.MeshStandardMaterial>(material: M, farColor: THREE.Color, near = 90, far = 450): M {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.farColor = { value: farColor };
    shader.fragmentShader = 'uniform vec3 farColor;\n' + shader.fragmentShader.replace('#include <map_fragment>', `
      vec4 sampledDiffuseColor = texture2D(map, vMapUv);
      sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, farColor, smoothstep(${near.toFixed(1)}, ${far.toFixed(1)}, length(vViewPosition)));
      diffuseColor *= sampledDiffuseColor;`);
  };
  return material;
}
