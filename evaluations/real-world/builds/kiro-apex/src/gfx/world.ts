/** Builds the 3D circuit and scenery for a Track: terrain, road, kerbs, barriers, trees, sky. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { valueNoise } from '../core/noise';
import { Rng } from '../core/rng';
import {
  BARRIER_OFFSET,
  BLEND_RADIUS,
  CURB_WIDTH,
  FLAT_RADIUS,
  ROAD_HALF_WIDTH,
  SHOULDER_DROP,
  blendGround,
  nearestWithin,
  type Track,
} from '../core/track';
import { SKY_HORIZON } from './pixels';
import type { TextureSet } from './textures';

export interface Quality {
  level: 'low' | 'high';
  terrainSegments: number;
  trees: number;
  shadows: boolean;
  antialias: boolean;
  pixelRatioCap: number;
  fogFar: number;
}

export const QUALITY: Record<'low' | 'high', Quality> = {
  low: { level: 'low', terrainSegments: 140, trees: 450, shadows: false, antialias: false, pixelRatioCap: 1.5, fogFar: 750 },
  high: { level: 'high', terrainSegments: 210, trees: 1200, shadows: true, antialias: true, pixelRatioCap: 2, fogFar: 950 },
};

export const FOG_COLOR = new THREE.Color().setRGB(
  SKY_HORIZON[0] / 255,
  SKY_HORIZON[1] / 255,
  SKY_HORIZON[2] / 255,
  THREE.SRGBColorSpace,
);

const ROAD_LIFT = 0.02;
const CURB_LIFT = 0.05;

export class World {
  readonly group = new THREE.Group();
  private readonly owned: { dispose(): void }[] = [];

  constructor(
    private readonly track: Track,
    private readonly tex: TextureSet,
    private readonly quality: Quality,
  ) {
    this.group.name = 'world';
    this.buildTerrain();
    this.buildRoad();
    this.buildCurbs();
    this.buildBarriers();
    this.buildStart();
    this.buildTrees();
    this.buildMountains();
  }

  dispose(): void {
    this.group.removeFromParent();
    for (const d of this.owned) d.dispose();
    this.owned.length = 0;
  }

  private own<T extends { dispose(): void }>(thing: T): T {
    this.owned.push(thing);
    return thing;
  }

  private mesh(geo: THREE.BufferGeometry, mat: THREE.Material, receive = true, cast = false): THREE.Mesh {
    const m = new THREE.Mesh(this.own(geo), this.own(mat));
    m.receiveShadow = receive && this.quality.shadows;
    m.castShadow = cast && this.quality.shadows;
    this.group.add(m);
    return m;
  }

  // -------------------------------------------------------------------------
  /**
   * Terrain grid with fine spacing around the circuit and coarse cells far away,
   * so the flattened verge is accurate and the hills still reach past the fog.
   */
  private buildTerrain(): void {
    const t = this.track;
    const seg = this.quality.terrainSegments;
    const cx = (t.minX + t.maxX) / 2;
    const cz = (t.minZ + t.maxZ) / 2;
    const innerX = (t.maxX - t.minX) / 2 + FLAT_RADIUS + BLEND_RADIUS + 30;
    const innerZ = (t.maxZ - t.minZ) / 2 + FLAT_RADIUS + BLEND_RADIUS + 30;
    const outer = this.quality.fogFar + 250;
    const innerFrac = 0.76;
    const axis = (u: number, inner: number) => {
      const a = Math.abs(u);
      const v = a <= innerFrac ? (a / innerFrac) * inner : inner + Math.pow((a - innerFrac) / (1 - innerFrac), 1.7) * outer;
      return Math.sign(u) * v;
    };
    const n = seg + 1;
    const pos = new Float32Array(n * n * 3);
    const uv = new Float32Array(n * n * 2);
    const col = new Float32Array(n * n * 3);
    const tint = valueNoise(t.seedNum ^ 0x51f15e);
    const maxDist = FLAT_RADIUS + BLEND_RADIUS;
    for (let j = 0; j < n; j++) {
      const z = cz + axis((j / seg) * 2 - 1, innerZ);
      for (let i = 0; i < n; i++) {
        const x = cx + axis((i / seg) * 2 - 1, innerX);
        const raw = t.hills(x, z);
        const p = nearestWithin(t, x, z, maxDist);
        const h = p ? blendGround(p.height, raw, p.dist) : raw;
        const k = j * n + i;
        pos[k * 3] = x;
        pos[k * 3 + 1] = h;
        pos[k * 3 + 2] = z;
        uv[k * 2] = x / 7;
        uv[k * 2 + 1] = z / 7;
        // Colour variation: patches, drier grass on the hilltops, mown verge near the road.
        const patch = tint(x / 55, z / 55) * 0.5 + 0.5;
        const dry = Math.min(1, Math.max(0, (h - 8) / 22));
        let r = 0.85 + patch * 0.25 + dry * 0.35;
        let g = 0.9 + patch * 0.2 + dry * 0.1;
        let b = 0.8 + patch * 0.1 - dry * 0.15;
        if (p && p.dist < FLAT_RADIUS) {
          r *= 1.05;
          g *= 1.1;
        }
        col[k * 3] = r;
        col[k * 3 + 1] = g;
        col[k * 3 + 2] = b;
      }
    }
    const index: number[] = [];
    for (let j = 0; j < seg; j++) {
      for (let i = 0; i < seg; i++) {
        const a = j * n + i;
        const b = (j + 1) * n + i;
        const c = j * n + i + 1;
        const d = (j + 1) * n + i + 1;
        index.push(a, b, c, c, b, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(index);
    geo.computeVertexNormals();
    const mat = new THREE.MeshLambertMaterial({ map: this.tex.grass, vertexColors: true });
    const m = this.mesh(geo, mat, true, false);
    m.name = 'terrain';
  }

  // -------------------------------------------------------------------------
  /**
   * A strip following the centre line between lateral offsets `a` and `b`.
   * `rows` lists sample indices in order (wrapping allowed); `closed` repeats the first row at the end.
   */
  private strip(
    rows: number[],
    a: number,
    b: number,
    heightAt: (i: number, lateral: number) => number,
    vLength: number,
    closed: boolean,
  ): THREE.BufferGeometry {
    const t = this.track;
    const list = closed ? [...rows, rows[0]] : rows;
    const pos = new Float32Array(list.length * 2 * 3);
    const uv = new Float32Array(list.length * 2 * 2);
    let sAcc = 0;
    for (let r = 0; r < list.length; r++) {
      const i = list[r];
      if (r > 0) sAcc += t.spacing;
      const nx = -t.tz[i];
      const nz = t.tx[i];
      const offs = [a, b];
      for (let k = 0; k < 2; k++) {
        const o = offs[k];
        const v = r * 2 + k;
        pos[v * 3] = t.x[i] + nx * o;
        pos[v * 3 + 1] = heightAt(i, o);
        pos[v * 3 + 2] = t.z[i] + nz * o;
        uv[v * 2] = k;
        uv[v * 2 + 1] = sAcc / vLength;
      }
    }
    const index: number[] = [];
    for (let r = 0; r < list.length - 1; r++) {
      const l0 = r * 2;
      const r0 = r * 2 + 1;
      const l1 = r * 2 + 2;
      const r1 = r * 2 + 3;
      index.push(l0, r0, l1, r0, r1, l1);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(index);
    geo.computeVertexNormals();
    return geo;
  }

  private allRows(): number[] {
    return Array.from({ length: this.track.count }, (_, i) => i);
  }

  /** Texture repeat length adjusted so the pattern closes seamlessly around the loop. */
  private loopRepeat(approx: number): number {
    return this.track.length / Math.max(1, Math.round(this.track.length / approx));
  }

  private buildRoad(): void {
    const t = this.track;
    const geo = this.strip(this.allRows(), -ROAD_HALF_WIDTH, ROAD_HALF_WIDTH, (i) => t.y[i] + ROAD_LIFT, this.loopRepeat(16), true);
    const mat = new THREE.MeshLambertMaterial({ map: this.tex.asphalt });
    this.mesh(geo, mat).name = 'road';
  }

  private buildCurbs(): void {
    const t = this.track;
    const n = t.count;
    const raw = Array.from(t.curvature, (k) => Math.abs(k) > 1 / 170);
    const dilate = 8;
    const mask = raw.map((_, i) => {
      for (let k = -dilate; k <= dilate; k++) if (raw[(i + k + n) % n]) return true;
      return false;
    });
    const runs: number[][] = [];
    if (mask.every(Boolean)) runs.push(this.allRows());
    else if (mask.some(Boolean)) {
      const start = mask.indexOf(false);
      let cur: number[] = [];
      for (let k = 0; k <= n; k++) {
        const i = (start + k) % n;
        if (mask[i] && k < n) cur.push(i);
        else if (cur.length) {
          runs.push(cur);
          cur = [];
        }
      }
    }
    if (!runs.length) return;
    const geos: THREE.BufferGeometry[] = [];
    const lift = (i: number) => t.y[i] + CURB_LIFT;
    const inner = ROAD_HALF_WIDTH - 0.25;
    const outer = ROAD_HALF_WIDTH + CURB_WIDTH - 0.25;
    for (const run of runs) {
      const closed = run.length === n;
      if (run.length < 2) continue;
      geos.push(this.strip(run, inner, outer, lift, 3, closed));
      geos.push(this.strip(run, -outer, -inner, lift, 3, closed));
    }
    if (!geos.length) return;
    const merged = mergeGeometries(geos);
    geos.forEach((g) => g.dispose());
    if (!merged) return;
    const mat = new THREE.MeshLambertMaterial({ map: this.tex.curb, polygonOffset: true, polygonOffsetFactor: -1 });
    this.mesh(merged, mat).name = 'curbs';
  }

  private buildBarriers(): void {
    const t = this.track;
    const base = (i: number) => t.y[i] - SHOULDER_DROP;
    const rows = this.allRows();
    const geos: THREE.BufferGeometry[] = [];
    for (const side of [-1, 1]) {
      const o = side * (BARRIER_OFFSET + 0.05);
      // A vertical wall: both edges at the same lateral offset, different heights.
      const g = this.strip(rows, o, o, () => 0, this.loopRepeat(4), true);
      const pos = g.getAttribute('position') as THREE.BufferAttribute;
      const list = [...rows, rows[0]];
      for (let r = 0; r < list.length; r++) {
        pos.setY(r * 2, base(list[r]));
        pos.setY(r * 2 + 1, base(list[r]) + 0.95);
      }
      g.computeVertexNormals();
      geos.push(g);
    }
    const merged = mergeGeometries(geos);
    geos.forEach((g) => g.dispose());
    if (!merged) return;
    const mat = new THREE.MeshLambertMaterial({ map: this.tex.barrier, side: THREE.DoubleSide });
    this.mesh(merged, mat, true, true).name = 'barriers';
  }

  private buildStart(): void {
    const t = this.track;
    const heading = Math.atan2(t.tz[0], t.tx[0]);
    const g = new THREE.Group();
    g.position.set(t.x[0], t.y[0], t.z[0]);
    g.rotation.y = -heading; // local +x = direction of travel, local +z = right
    this.group.add(g);

    // Chequered line across the road.
    const lineGeo = this.own(new THREE.PlaneGeometry(1.6, ROAD_HALF_WIDTH * 2));
    lineGeo.rotateX(-Math.PI / 2);
    const uv = lineGeo.getAttribute('uv') as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.5, uv.getY(i) * 7.5);
    const line = new THREE.Mesh(
      lineGeo,
      this.own(new THREE.MeshLambertMaterial({ map: this.tex.checker, polygonOffset: true, polygonOffsetFactor: -2 })),
    );
    line.position.y = ROAD_LIFT + 0.01;
    line.receiveShadow = this.quality.shadows;
    g.add(line);

    // Gantry with the banner.
    const postMat = this.own(new THREE.MeshLambertMaterial({ color: 0x9aa3ad }));
    const postGeo = this.own(new THREE.BoxGeometry(0.5, 7.4, 0.5));
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(postGeo, postMat);
      post.position.set(0, 3.7 - SHOULDER_DROP, side * (ROAD_HALF_WIDTH + 2));
      post.castShadow = this.quality.shadows;
      g.add(post);
    }
    const span = ROAD_HALF_WIDTH * 2 + 4.5;
    const bannerMat = this.own(new THREE.MeshBasicMaterial({ map: this.tex.banner }));
    const sideMat = this.own(new THREE.MeshLambertMaterial({ color: 0x111418 }));
    const banner = new THREE.Mesh(this.own(new THREE.BoxGeometry(0.35, 1.5, span)), [
      bannerMat,
      bannerMat,
      sideMat,
      sideMat,
      sideMat,
      sideMat,
    ]);
    banner.position.set(0, 6.6, 0);
    banner.castShadow = this.quality.shadows;
    g.add(banner);

    // Grid box where the car waits.
    const box = new THREE.Mesh(
      this.own(new THREE.PlaneGeometry(5.2, 2.6)),
      this.own(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, polygonOffset: true, polygonOffsetFactor: -2 })),
    );
    box.rotation.x = -Math.PI / 2;
    box.position.set(-4, ROAD_LIFT + 0.01, 0);
    const inner = new THREE.Mesh(
      this.own(new THREE.PlaneGeometry(4.8, 2.2)),
      this.own(new THREE.MeshBasicMaterial({ color: 0x3a3d42, polygonOffset: true, polygonOffsetFactor: -3 })),
    );
    inner.rotation.x = -Math.PI / 2;
    inner.position.set(-4, ROAD_LIFT + 0.012, 0);
    g.add(box, inner);
  }

  // -------------------------------------------------------------------------
  private buildTrees(): void {
    const t = this.track;
    const rng = new Rng(t.seedNum ^ 0x7ee5);
    const forest = valueNoise(t.seedNum ^ 0xf0e57);

    const pine = this.treeGeometry('pine');
    const leafy = this.treeGeometry('leafy');
    const mat = this.own(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
    const want = this.quality.trees;
    const pines = new THREE.InstancedMesh(pine, mat, want);
    const leafs = new THREE.InstancedMesh(leafy, mat, want);
    let np = 0;
    let nl = 0;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const c = new THREE.Color();
    const clear = BARRIER_OFFSET + 4;
    const startX = t.x[0];
    const startZ = t.z[0];
    for (let attempt = 0; attempt < want * 8 && np + nl < want; attempt++) {
      let x: number;
      let z: number;
      if (attempt % 3 !== 2) {
        // Near the circuit, where the driver sees them.
        const i = rng.int(0, t.count - 1);
        const side = rng.chance(0.5) ? 1 : -1;
        const off = side * (clear + Math.pow(rng.next(), 1.6) * 140);
        x = t.x[i] - t.tz[i] * off;
        z = t.z[i] + t.tx[i] * off;
      } else {
        x = rng.range(t.minX - 500, t.maxX + 500);
        z = rng.range(t.minZ - 500, t.maxZ + 500);
      }
      if (forest(x / 90, z / 90) < -0.25 && rng.chance(0.75)) continue;
      if (Math.hypot(x - startX, z - startZ) < 30) continue;
      const near = nearestWithin(t, x, z, FLAT_RADIUS + BLEND_RADIUS);
      if (near && near.dist < clear) continue;
      const y = near ? blendGround(near.height, t.hills(x, z), near.dist) : t.hills(x, z);
      const scale = rng.range(0.75, 1.45);
      p.set(x, y - 0.2, z);
      q.setFromAxisAngle(up, rng.range(0, Math.PI * 2));
      s.set(scale, scale * rng.range(0.85, 1.2), scale);
      m.compose(p, q, s);
      c.setHSL(rng.range(0.22, 0.32), rng.range(0.35, 0.6), rng.range(0.75, 1.05));
      if (rng.chance(0.55)) {
        pines.setMatrixAt(np, m);
        pines.setColorAt(np, c);
        np++;
      } else {
        leafs.setMatrixAt(nl, m);
        leafs.setColorAt(nl, c);
        nl++;
      }
    }
    for (const [mesh, count] of [
      [pines, np],
      [leafs, nl],
    ] as const) {
      mesh.count = count;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.castShadow = this.quality.shadows;
      mesh.receiveShadow = false;
      mesh.computeBoundingSphere();
      mesh.frustumCulled = false;
      this.group.add(mesh);
      this.owned.push(mesh);
    }
  }

  private treeGeometry(kind: 'pine' | 'leafy'): THREE.BufferGeometry {
    const paint = (g: THREE.BufferGeometry, hex: number) => {
      const color = new THREE.Color(hex);
      const n = g.getAttribute('position').count;
      const arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        arr[i * 3] = color.r;
        arr[i * 3 + 1] = color.g;
        arr[i * 3 + 2] = color.b;
      }
      g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
      return g;
    };
    const parts: THREE.BufferGeometry[] = [];
    const trunk = new THREE.CylinderGeometry(0.22, 0.34, 2.4, 5);
    trunk.translate(0, 1.2, 0);
    parts.push(paint(trunk, 0x6b4a2f));
    if (kind === 'pine') {
      const c1 = new THREE.ConeGeometry(2.3, 4.6, 7);
      c1.translate(0, 4.2, 0);
      const c2 = new THREE.ConeGeometry(1.7, 3.6, 7);
      c2.translate(0, 6.3, 0);
      const c3 = new THREE.ConeGeometry(1.0, 2.4, 7);
      c3.translate(0, 8.0, 0);
      parts.push(paint(c1, 0x2f6b34), paint(c2, 0x347339), paint(c3, 0x3b7c3f));
    } else {
      const crown = new THREE.IcosahedronGeometry(2.6, 1);
      crown.scale(1, 0.85, 1);
      crown.translate(0, 4.4, 0);
      const crown2 = new THREE.IcosahedronGeometry(1.7, 0);
      crown2.translate(0.9, 5.6, 0.4);
      parts.push(paint(crown, 0x4f8a3a), paint(crown2, 0x5b9741));
    }
    // mergeGeometries needs matching attributes: drop indices so all parts are non-indexed.
    const flat = parts.map((g) => {
      const ni = g.index ? g.toNonIndexed() : g;
      if (ni !== g) g.dispose();
      return ni;
    });
    const merged = mergeGeometries(flat) ?? flat[0];
    flat.forEach((g) => g !== merged && g.dispose());
    return this.own(merged);
  }

  // -------------------------------------------------------------------------
  /** Hazy mountain ring on the horizon, beyond the fog. */
  private buildMountains(): void {
    const t = this.track;
    const cx = (t.minX + t.maxX) / 2;
    const cz = (t.minZ + t.maxZ) / 2;
    const radius = Math.max(t.maxX - t.minX, t.maxZ - t.minZ) / 2 + this.quality.fogFar + 700;
    const segs = 160;
    const noise = valueNoise(t.seedNum ^ 0xa11e);
    const pos = new Float32Array((segs + 1) * 2 * 3);
    const col = new Float32Array((segs + 1) * 2 * 3);
    const low = new THREE.Color(0x7f9aa6);
    const high = new THREE.Color(0xb3c6d4);
    const fog = FOG_COLOR;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      // Periodic noise: sample around a circle in noise space.
      const nx = Math.cos(a) * 4;
      const nz = Math.sin(a) * 4;
      const h = 90 + (noise(nx, nz) * 0.5 + 0.5) * 220 + (noise(nx * 3.1, nz * 3.1) * 0.5 + 0.5) * 70;
      const x = cx + Math.cos(a) * radius;
      const z = cz + Math.sin(a) * radius;
      const k = i * 2;
      pos.set([x, -40, z], k * 3);
      pos.set([x, h, z], (k + 1) * 3);
      const bottom = low.clone().lerp(fog, 0.6);
      const top = high.clone().lerp(fog, 0.25);
      col.set([bottom.r, bottom.g, bottom.b], k * 3);
      col.set([top.r, top.g, top.b], (k + 1) * 3);
    }
    const index: number[] = [];
    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(index);
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide });
    const m = this.mesh(geo, mat, false, false);
    m.name = 'mountains';
    m.renderOrder = -1;
  }
}

/** Sky dome that follows the camera. */
export function createSky(tex: TextureSet): THREE.Mesh {
  const geo = new THREE.SphereGeometry(4000, 32, 16);
  const mat = new THREE.MeshBasicMaterial({ map: tex.sky, side: THREE.BackSide, fog: false, depthWrite: false });
  const sky = new THREE.Mesh(geo, mat);
  sky.renderOrder = -2;
  sky.frustumCulled = false;
  return sky;
}
