/**
 * Meshes from the layout. Every static part is built from the same records the simulation collides with,
 * merged per material so the whole village costs a few dozen draw calls.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createResourceTracker, type ResourceTracker } from './kit/dispose.js';
import { createNoise, createRng, deriveSeed, smoothstep, clamp } from './kit/random.js';
import { hsv } from './kit/stage.js';
import { buildCar } from './kit/vehicle.js';
import { gridSize, NAV_CELL, toWorld, type House, type Layout, type Tree } from './layout.js';
import { surfaceMaterial, type SurfaceSet } from './textures.js';
import { TUNING } from './tuning.js';

export const STOREY = 3;
export const PLINTH = 0.4;
export const ROOF_PITCH = (38 * Math.PI) / 180;
const EAVE = 0.45;

export interface LanternView {
  index: number;
  /** World position of the lantern glass, for prompts, light and effects. */
  head: THREE.Vector3;
  glass: THREE.MeshStandardMaterial;
  flame: THREE.Mesh;
  light: THREE.PointLight;
  lit: boolean;
  litAt: number;
}

export interface Scenery {
  root: THREE.Group;
  lanterns: LanternView[];
  /** Simplified house and car volumes for camera obstruction rays. Not in the scene. */
  occluders: THREE.Object3D[];
  treeMeshes: THREE.InstancedMesh[];
  tracker: ResourceTracker;
  setLit(index: number, lit: boolean, time: number): void;
  update(time: number): void;
}

/** Box-projected UVs in metres: each face takes the two axes it spans, divided by `repeat`. */
function meterUVs(geo: THREE.BufferGeometry, repeat: number): THREE.BufferGeometry {
  const p = geo.getAttribute('position'), n = geo.getAttribute('normal'), uv = geo.getAttribute('uv');
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (ax >= ay && ax >= az) uv.setXY(i, z / repeat, y / repeat);
    else if (ay >= az) uv.setXY(i, x / repeat, z / repeat);
    else uv.setXY(i, x / repeat, y / repeat);
  }
  uv.needsUpdate = true;
  return geo;
}

const box = (w: number, h: number, d: number, repeat = 2) => meterUVs(new THREE.BoxGeometry(w, h, d), repeat);

type PartKey = 'wall0' | 'wall1' | 'wall2' | 'roof0' | 'roof1' | 'roof2' | 'stone' | 'timber' | 'door' | 'glass' | 'candle' | 'iron';

class Parts {
  private readonly map = new Map<PartKey, THREE.BufferGeometry[]>();
  private readonly m = new THREE.Matrix4();
  private readonly e = new THREE.Euler();
  /** Adds `geo` posed at (x, y, z) with Euler (rx, ry, rz) in the frame `frame`. */
  add(key: PartKey, geo: THREE.BufferGeometry, frame: THREE.Matrix4, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): void {
    const g = geo.index ? geo.toNonIndexed() : geo;
    if (g !== geo) geo.dispose();
    this.m.makeRotationFromEuler(this.e.set(rx, ry, rz)).setPosition(x, y, z).premultiply(frame);
    g.applyMatrix4(this.m);
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    let list = this.map.get(key);
    if (!list) this.map.set(key, (list = []));
    list.push(g);
  }
  merged(): [PartKey, THREE.BufferGeometry][] {
    const out: [PartKey, THREE.BufferGeometry][] = [];
    for (const [key, list] of this.map) {
      const merged = mergeGeometries(list, false);
      for (const g of list) g.dispose();
      if (merged) out.push([key, merged]);
    }
    return out;
  }
}

function gablePrism(depth: number, rise: number, length: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(-depth / 2, 0);
  s.lineTo(depth / 2, 0);
  s.lineTo(0, rise);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: length, bevelEnabled: false });
  // Shape x is the house's local z, extrusion runs along the house's local x.
  g.rotateY(Math.PI / 2);
  g.translate(-length / 2, 0, 0);
  return meterUVs(g, 3);
}

function buildHouse(parts: Parts, h: House, rng: () => number): void {
  const frame = new THREE.Matrix4().makeRotationY(h.rot).setPosition(h.x, 0, h.z);
  const H = h.storeys * STOREY, w = h.w, d = h.d, wall = `wall${h.wall}` as PartKey, roof = `roof${h.roof}` as PartKey;
  const rise = (d / 2) * Math.tan(ROOF_PITCH), ridge = H + rise;
  parts.add('stone', box(w + 0.14, PLINTH, d + 0.14, 1.2), frame, 0, PLINTH / 2, 0);
  parts.add(wall, box(w, H - PLINTH, d, 3), frame, 0, PLINTH + (H - PLINTH) / 2, 0);
  parts.add(wall, gablePrism(d, rise, w), frame, 0, H, 0);
  // Roof slabs on both slopes, with eaves.
  const span = d / 2 + EAVE, L = span / Math.cos(ROOF_PITCH) + 0.12, t = 0.14;
  for (const side of [1, -1]) {
    const zc = side * (span / 2) - side * 0.05, yc = ridge - (span / 2) * Math.tan(ROOF_PITCH);
    const nz = side * Math.sin(ROOF_PITCH) * (t / 2), ny = Math.cos(ROOF_PITCH) * (t / 2);
    parts.add(roof, box(w + 0.7, t, L, 2), frame, 0, yc + ny, zc + nz, side * ROOF_PITCH);
  }
  parts.add('timber', box(w + 0.8, 0.16, 0.22, 2), frame, 0, ridge + 0.1, 0);
  // Fascia boards along the gable ends.
  for (const sx of [1, -1]) for (const side of [1, -1]) {
    const len = span / Math.cos(ROOF_PITCH);
    parts.add('timber', box(0.06, 0.2, len, 2), frame, sx * (w / 2 + 0.36), ridge - (span / 2) * Math.tan(ROOF_PITCH) - 0.06, side * (span / 2), side * ROOF_PITCH);
  }
  if (h.chimney !== null) {
    const cz = -d * 0.22, base = ridge - Math.abs(cz) * Math.tan(ROOF_PITCH) - 0.5, top = ridge + 0.8;
    parts.add('stone', box(0.6, top - base, 0.6, 1.2), frame, h.chimney, (base + top) / 2, cz);
    parts.add('stone', box(0.72, 0.1, 0.72, 1.2), frame, h.chimney, top, cz);
  }
  // Corner posts and, on two-storey houses, a floor beam: the timber frame.
  for (const [cx, cz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]] as const) parts.add('timber', box(0.2, H - PLINTH, 0.2, 2), frame, cx * (w / 2 - 0.07), PLINTH + (H - PLINTH) / 2, cz * (d / 2 - 0.07));
  if (h.storeys === 2) {
    parts.add('timber', box(w + 0.04, 0.2, 0.08, 2), frame, 0, STOREY, d / 2 + 0.02);
    parts.add('timber', box(w + 0.04, 0.2, 0.08, 2), frame, 0, STOREY, -d / 2 - 0.02);
    parts.add('timber', box(0.08, 0.2, d + 0.04, 2), frame, w / 2 + 0.02, STOREY, 0);
    parts.add('timber', box(0.08, 0.2, d + 0.04, 2), frame, -w / 2 - 0.02, STOREY, 0);
  }
  // Front door, 0.95 x 2.1 m, with frame and a stone step.
  const doorBottom = 0.3;
  parts.add('door', box(0.95, 2.1, 0.08, 1), frame, h.door, doorBottom + 1.05, d / 2 + 0.03);
  parts.add('timber', box(1.25, 0.16, 0.14, 1), frame, h.door, doorBottom + 2.18, d / 2 + 0.05);
  for (const s of [1, -1]) parts.add('timber', box(0.14, 2.2, 0.14, 1), frame, h.door + s * 0.545, doorBottom + 1.1, d / 2 + 0.05);
  parts.add('stone', box(1.4, doorBottom, 0.7, 1.2), frame, h.door, doorBottom / 2, d / 2 + 0.35);

  // Windows: glass, frame, sill and shutters, on every wall.
  let candleLeft = h.candle;
  const windowAt = (lx: number, y: number, face: 'front' | 'back' | 'left' | 'right') => {
    const ry = face === 'front' ? 0 : face === 'back' ? Math.PI : face === 'right' ? Math.PI / 2 : -Math.PI / 2;
    const out = face === 'front' || face === 'back' ? d / 2 : w / 2;
    const place = (key: PartKey, g: THREE.BufferGeometry, ax: number, ay: number, az: number) => {
      // (ax, az) in the wall's frame: x along the wall, z out of it.
      const c = Math.cos(ry), s = Math.sin(ry);
      parts.add(key, g, frame, ax * c + az * s, ay, -ax * s + az * c, 0, ry);
    };
    const candle = candleLeft && face === 'front' && rng() < 0.6;
    if (candle) candleLeft = false;
    place(candle ? 'candle' : 'glass', box(0.9, 1.1, 0.04, 1), lx, y, out + 0.005);
    place('timber', box(1.04, 0.08, 0.1, 1), lx, y + 0.59, out + 0.03);
    place('timber', box(1.04, 0.08, 0.1, 1), lx, y - 0.59, out + 0.03);
    place('timber', box(0.08, 1.1, 0.1, 1), lx - 0.48, y, out + 0.03);
    place('timber', box(0.08, 1.1, 0.1, 1), lx + 0.48, y, out + 0.03);
    place('timber', box(0.06, 1.1, 0.06, 1), lx, y, out + 0.03);
    place('stone', box(1.15, 0.07, 0.2, 1), lx, y - 0.66, out + 0.08);
    if (rng() < 0.7) for (const s of [1, -1]) place('door', box(0.46, 1.16, 0.04, 1), lx + s * 0.76, y, out + 0.04);
  };
  for (let k = 0; k < h.storeys; k++) {
    const y = PLINTH + 1.55 + k * STOREY;
    const front = [-(w / 2 - 1.3), w / 2 - 1.3, ...(w > 8.4 ? [-(w / 2 - 3.1), w / 2 - 3.1] : [])];
    for (const lx of front) if (k > 0 || Math.abs(lx - h.door) > 1.35) windowAt(lx, y, 'front');
    if (k > 0 && Math.abs(h.door) < w / 2 - 2.2 && front.every((lx) => Math.abs(lx - h.door) > 1.3)) windowAt(h.door, y, 'front');
    for (const lx of [-w / 4, w / 4]) windowAt(lx, y, 'back');
    for (const lz of d > 7 ? [-d / 4, d / 4] : [0]) {
      windowAt(-lz, y, 'right');
      windowAt(lz, y, 'left');
    }
  }
}

function buildWell(parts: Parts): void {
  const frame = new THREE.Matrix4();
  const profile = [[0.82, 0], [1.1, 0], [1.1, 0.82], [1.04, 0.9], [0.82, 0.9], [0.82, 0.02]].map(([x, y]) => new THREE.Vector2(x, y));
  const ring = new THREE.LatheGeometry(profile, 28);
  const uv = ring.getAttribute('uv');
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 5, uv.getY(i) * 1.2);
  parts.add('stone', ring, frame, 0, 0, 0);
  parts.add('iron', new THREE.CircleGeometry(0.82, 24).rotateX(-Math.PI / 2), frame, 0, 0.35, 0);
  for (const s of [1, -1]) parts.add('timber', box(0.14, 2.3, 0.14, 1), frame, s * 0.96, 1.15, 0);
  parts.add('timber', box(2.1, 0.12, 0.12, 1), frame, 0, 2.05, 0);
  for (const s of [1, -1]) parts.add('roof0', box(2.5, 0.08, 1.0, 1), frame, 0, 2.45 - 0.18, s * 0.38, s * 0.62);
  parts.add('timber', new THREE.CylinderGeometry(0.16, 0.13, 0.3, 12), frame, 0, 1.3, 0);
}

function buildFence(parts: Parts, half: number, material: THREE.Material): THREE.InstancedMesh {
  const frame = new THREE.Matrix4();
  for (const s of [1, -1]) for (const y of [0.45, 0.95]) {
    parts.add('timber', box(2 * half + 0.2, 0.1, 0.06, 2), frame, 0, y, s * (half + 0.05));
    parts.add('timber', box(0.06, 0.1, 2 * half + 0.2, 2), frame, s * (half + 0.05), y, 0);
  }
  const spacing = 2.4, per = Math.round((2 * half) / spacing), count = per * 4;
  const posts = new THREE.InstancedMesh(box(0.12, 1.15, 0.12, 1), material, count);
  const m = new THREE.Matrix4();
  let i = 0;
  for (let k = 0; k < per; k++) {
    const t = -half + k * spacing;
    for (const [x, z] of [[t, -half], [half, t], [-t, half], [-half, -t]] as const) posts.setMatrixAt(i++, m.makeTranslation(x * 1.0012, 0.575, z * 1.0012));
  }
  posts.castShadow = true;
  posts.receiveShadow = true;
  return posts;
}

/** Normalised tree models, 10 m tall, trunk base radius 0.27 m. */
function treeModels(seed: number) {
  const noise = createNoise(seed);
  const displaced = (r: number, cx: number, cy: number, cz: number, dark: number, light: number, ch: number) => {
    const g = new THREE.IcosahedronGeometry(r, 2);
    const p = g.getAttribute('position'), colors: number[] = [];
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), len = Math.hypot(x, y, z);
      const k = 0.8 + 0.42 * noise.fbm(x * 0.9 + ch, y * 0.9, z * 0.9 + ch * 3, 3);
      p.setXYZ(i, cx + (x / len) * r * k, cy + (y / len) * r * k * 0.9, cz + (z / len) * r * k);
      const shade = clamp(dark + (light - dark) * smoothstep(-r, r, y), 0, 1.3);
      colors.push(shade, shade, shade);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    g.deleteAttribute('uv');
    g.computeVertexNormals();
    return g;
  };
  const broadCrown = mergeGeometries([
    displaced(2.7, 0, 6.6, 0, 0.5, 1.05, 1), displaced(1.9, 1.3, 7.8, 0.6, 0.55, 1.1, 2),
    displaced(1.8, -1.2, 7.4, -0.8, 0.5, 1.05, 3), displaced(1.6, 0.2, 8.6, -0.9, 0.6, 1.12, 4), displaced(1.7, -0.4, 5.6, 1.2, 0.45, 0.95, 5),
  ].map((g) => (g.index ? g.toNonIndexed() : g)), false) as THREE.BufferGeometry;
  const coneCrown = mergeGeometries([0, 1, 2, 3].map((k) => {
    const r = 2.3 - k * 0.48, h = 3.6 - k * 0.45, y = 2.6 + k * 2.0 + h / 2;
    const g = new THREE.ConeGeometry(r, h, 10, 2);
    g.translate(0, y, 0);
    const p = g.getAttribute('position'), colors: number[] = [];
    for (let i = 0; i < p.count; i++) {
      const jitter = 0.85 + 0.3 * noise.hash(i, k, 7);
      p.setX(i, p.getX(i) * jitter);
      p.setZ(i, p.getZ(i) * jitter);
      const shade = 0.5 + 0.55 * smoothstep(y - h / 2, y + h / 2, p.getY(i));
      colors.push(shade, shade, shade);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    g.deleteAttribute('uv');
    g.computeVertexNormals();
    return g.index ? g.toNonIndexed() : g;
  }), false) as THREE.BufferGeometry;
  const trunk = (height: number) => {
    const g = new THREE.CylinderGeometry(0.16, 0.27, height, 9, 3);
    g.translate(0, height / 2, 0);
    const uv = g.getAttribute('uv');
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i) * height / 1.5);
    return g;
  };
  return { broadCrown, coneCrown, broadTrunk: trunk(6.2), coneTrunk: trunk(9.5) };
}

function buildTrees(trees: readonly Tree[], models: ReturnType<typeof treeModels>, mats: { bark: THREE.Material; leaf: THREE.Material; needle: THREE.Material }, shadows: boolean): THREE.InstancedMesh[] {
  const broad = trees.filter((t) => t.kind === 'broadleaf'), cone = trees.filter((t) => t.kind === 'conifer');
  const out: THREE.InstancedMesh[] = [];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), sc = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const make = (list: readonly Tree[], trunkGeo: THREE.BufferGeometry, crownGeo: THREE.BufferGeometry, leaf: THREE.Material, hue: number) => {
    if (list.length === 0) return;
    const trunk = new THREE.InstancedMesh(trunkGeo, mats.bark, list.length), crown = new THREE.InstancedMesh(crownGeo, leaf, list.length);
    list.forEach((t, i) => {
      const s = t.height / 10, r = t.trunk / 0.27;
      q.setFromAxisAngle(up, t.yaw);
      trunk.setMatrixAt(i, m.compose(pos.set(t.x, -0.25, t.z), q, sc.set(r, s, r)));
      crown.setMatrixAt(i, m.compose(pos.set(t.x, -0.25, t.z), q, sc.set(s, s, s)));
      crown.setColorAt(i, hsv(hue + (t.tint - 0.5) * 22, 0.42 + 0.12 * t.tint, 0.34 + 0.12 * t.tint));
      trunk.setColorAt(i, new THREE.Color().setScalar(0.85 + 0.3 * t.tint));
    });
    for (const mesh of [trunk, crown]) {
      mesh.castShadow = shadows;
      mesh.receiveShadow = true;
      mesh.computeBoundingSphere();
      out.push(mesh);
    }
  };
  make(broad, models.broadTrunk, models.broadCrown, mats.leaf, 78);
  make(cone, models.coneTrunk, models.coneCrown, mats.needle, 118);
  return out;
}

/** Trodden earth from the street cells, softened over about a metre. */
function streetField(layout: Layout): (x: number, z: number) => number {
  const n = gridSize(layout.half), src = layout.streets, blur = new Float32Array(n * n), R = 2;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let sum = 0, cnt = 0;
    for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
      const xx = x + dx, yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= n || yy >= n) continue;
      sum += src[yy * n + xx] ?? 0;
      cnt++;
    }
    blur[y * n + x] = sum / cnt;
  }
  return (x, z) => {
    const fx = (x + layout.half) / NAV_CELL - 0.5, fz = (z + layout.half) / NAV_CELL - 0.5;
    const ix = Math.floor(fx), iz = Math.floor(fz), tx = fx - ix, tz = fz - iz;
    const at = (a: number, b: number) => (a < 0 || b < 0 || a >= n || b >= n ? 0 : blur[b * n + a] ?? 0);
    const v = at(ix, iz) * (1 - tx) * (1 - tz) + at(ix + 1, iz) * tx * (1 - tz) + at(ix, iz + 1) * (1 - tx) * tz + at(ix + 1, iz + 1) * tx * tz;
    return smoothstep(0.05, 0.45, v);
  };
}

function buildGround(layout: Layout, surfaces: SurfaceSet, seed: number): THREE.Mesh {
  const size = 240, seg = 240;
  const g = new THREE.PlaneGeometry(size, size, seg, seg).rotateX(-Math.PI / 2);
  const p = g.getAttribute('position'), uv = g.getAttribute('uv'), colors: number[] = [];
  const noise = createNoise(deriveSeed(seed, 'ground')), streets = streetField(layout);
  const grass = hsv(72, 0.36, 0.33), dry = hsv(48, 0.3, 0.38), dirt = hsv(28, 0.3, 0.33), forest = hsv(80, 0.32, 0.22), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    uv.setXY(i, x / 4, z / 4);
    const edge = Math.max(Math.abs(x), Math.abs(z)) - layout.half;
    c.copy(grass).lerp(dry, smoothstep(0.55, 0.75, noise.fbm(x / 23, z / 23, 1, 3)));
    let trodden = streets(x, z);
    for (const b of layout.boxes) {
      const dx = Math.abs((x - b.x) * Math.cos(b.yaw) - (z - b.z) * Math.sin(b.yaw)) - b.hx;
      const dz = Math.abs((x - b.x) * Math.sin(b.yaw) + (z - b.z) * Math.cos(b.yaw)) - b.hz;
      trodden = Math.max(trodden, 0.7 * smoothstep(1.6, 0.2, Math.hypot(Math.max(dx, 0), Math.max(dz, 0))));
    }
    c.lerp(dirt, trodden * (0.75 + 0.25 * noise.fbm(x / 3, z / 3, 2, 2)));
    c.lerp(forest, smoothstep(0, 6, edge));
    colors.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const mat = surfaceMaterial(surfaces.ground, { vertexColors: true, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 });
  const mesh = new THREE.Mesh(g, mat);
  mesh.receiveShadow = true;
  return mesh;
}

function buildPlaza(layout: Layout, surfaces: SurfaceSet): THREE.Mesh {
  const r = TUNING.world.plazaRadius, g = new THREE.CircleGeometry(r, 48).rotateX(-Math.PI / 2), p = g.getAttribute('position'), uv = g.getAttribute('uv');
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 1.4, p.getZ(i) / 1.4);
  const mat = surfaceMaterial(surfaces.stone, { color: hsv(30, 0.08, 0.72), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
  const mesh = new THREE.Mesh(g, mat);
  mesh.position.y = 0.01;
  mesh.receiveShadow = true;
  return mesh;
}

/** Lantern posts: wood and iron merge with the village parts; glass, flame and light stay per lantern. */
function buildLanterns(layout: Layout, parts: Parts, root: THREE.Group): LanternView[] {
  const flameGeo = new THREE.SphereGeometry(1, 10, 8), glassGeo = new THREE.BoxGeometry(0.2, 0.28, 0.2);
  return layout.lanterns.map((l, index) => {
    const yaw = Math.atan2(-l.x, -l.z) - Math.PI / 2;
    const frame = new THREE.Matrix4().makeRotationY(yaw).setPosition(l.x, 0, l.z);
    const hx = 0.44, hy = 1.97;
    parts.add('timber', box(0.13, 2.4, 0.13, 1), frame, 0, 1.2, 0);
    parts.add('timber', box(0.55, 0.07, 0.07, 1), frame, 0.24, 2.3, 0);
    parts.add('iron', new THREE.ConeGeometry(0.2, 0.16, 4), frame, hx, hy + 0.22, 0, 0, Math.PI / 4);
    parts.add('iron', box(0.26, 0.04, 0.26, 1), frame, hx, hy - 0.16, 0);
    parts.add('iron', box(0.02, 0.12, 0.02, 1), frame, hx, 2.22, 0);
    for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]] as const) parts.add('iron', box(0.025, 0.32, 0.025, 1), frame, hx + x * 0.11, hy, z * 0.11);
    const head = new THREE.Vector3(hx, hy, 0).applyMatrix4(frame);
    const glass = new THREE.MeshStandardMaterial({ color: 0x1d2430, emissive: new THREE.Color(0x8fb4ff), emissiveIntensity: 0.18, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.85 });
    const pane = new THREE.Mesh(glassGeo, glass);
    pane.position.copy(head);
    pane.rotation.y = yaw;
    const flame = new THREE.Mesh(flameGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.2, 0.8) }));
    flame.position.copy(head);
    // Kept in the scene at zero size while unlit, so its shader compiles with the rest before play.
    flame.scale.setScalar(0);
    const light = new THREE.PointLight(0xffa860, 0, 18, 2);
    light.position.copy(head);
    root.add(pane, flame, light);
    return { index, head, glass, flame, light, lit: false, litAt: 0 };
  });
}

/** Bakes a static hierarchy into one mesh per material. Multi-material meshes are kept, posed in world space. */
function mergeStatic(src: THREE.Object3D, tracker: ResourceTracker): THREE.Group {
  src.updateMatrixWorld(true);
  const buckets = new Map<THREE.Material, THREE.BufferGeometry[]>(), out = new THREE.Group();
  src.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    if (Array.isArray(mesh.material)) {
      const keep = new THREE.Mesh(mesh.geometry, mesh.material);
      keep.matrixAutoUpdate = false;
      keep.matrix.copy(mesh.matrixWorld);
      keep.castShadow = mesh.castShadow;
      keep.receiveShadow = true;
      out.add(keep);
      return;
    }
    const g = (mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone()).applyMatrix4(mesh.matrixWorld);
    for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
    let list = buckets.get(mesh.material);
    if (!list) buckets.set(mesh.material, (list = []));
    list.push(g);
  });
  for (const [material, list] of buckets) {
    const merged = mergeGeometries(list, false);
    for (const g of list) g.dispose();
    if (!merged) continue;
    const mesh = new THREE.Mesh(tracker.track(merged), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    out.add(mesh);
  }
  return out;
}

export function buildScenery(layout: Layout, surfaces: SurfaceSet, { low }: { low: boolean }): Scenery {
  const tracker = createResourceTracker(), root = new THREE.Group(), rng = createRng(deriveSeed(layout.seed, 'scenery'));
  const tint = (h: number, s: number, v: number) => hsv(h, s, v);
  const mats: Record<PartKey, THREE.MeshStandardMaterial> = {
    wall0: surfaceMaterial(surfaces.plaster, { color: tint(38, 0.14, 0.86) }),
    wall1: surfaceMaterial(surfaces.plaster, { color: tint(28, 0.22, 0.78) }),
    wall2: surfaceMaterial(surfaces.plaster, { color: tint(48, 0.1, 0.72) }),
    roof0: surfaceMaterial(surfaces.roof, { color: tint(14, 0.55, 0.62) }),
    roof1: surfaceMaterial(surfaces.roof, { color: tint(220, 0.12, 0.4) }),
    roof2: surfaceMaterial(surfaces.roof, { color: tint(24, 0.4, 0.42) }),
    stone: surfaceMaterial(surfaces.stone, { color: tint(30, 0.06, 0.82) }),
    timber: surfaceMaterial(surfaces.timber, { color: tint(25, 0.25, 0.55) }),
    door: surfaceMaterial(surfaces.timber, { color: tint(20, 0.35, 0.42) }),
    glass: new THREE.MeshStandardMaterial({ color: 0x10151c, roughness: 0.08, metalness: 0.0, envMapIntensity: 1.4 }),
    candle: new THREE.MeshStandardMaterial({ color: 0x2a1a0c, emissive: new THREE.Color(0xffa040), emissiveIntensity: 0.9, roughness: 0.3 }),
    iron: new THREE.MeshStandardMaterial({ color: 0x2b2b2d, roughness: 0.55, metalness: 0.7 }),
  };
  for (const m of Object.values(mats)) tracker.track(m);

  const parts = new Parts();
  for (const h of layout.houses) buildHouse(parts, h, () => rng.next());
  buildWell(parts);
  root.add(tracker.track(buildFence(parts, layout.half, mats.timber)));
  const lanterns = buildLanterns(layout, parts, root);
  for (const l of lanterns) tracker.track(l.glass);
  for (const [key, geo] of parts.merged()) {
    const mesh = new THREE.Mesh(tracker.track(geo), mats[key]);
    mesh.castShadow = key !== 'glass' && key !== 'candle';
    mesh.receiveShadow = true;
    root.add(mesh);
  }

  root.add(tracker.track(buildGround(layout, surfaces, layout.seed)), tracker.track(buildPlaza(layout, surfaces)));

  // The parked hatchback: Kit car at its real size, lights off, dusty paint.
  const car = buildCar({ preset: 'hatch', paint: hsv(layout.car.hue, 0.32, 0.42) });
  car.root.position.set(layout.car.x, 0, layout.car.z);
  car.root.rotation.y = layout.car.rot;
  car.materials.head.emissiveIntensity = 0;
  car.materials.head.color.set(0x9a9a96);
  car.materials.tail.emissiveIntensity = 0.05;
  car.body.rotation.z = 0.004;
  root.add(mergeStatic(car.root, tracker));
  for (const m of Object.values(car.materials)) tracker.track(m);

  const models = treeModels(deriveSeed(layout.seed, 'trees'));
  const bark = tracker.track(surfaceMaterial(surfaces.bark, { color: tint(24, 0.2, 0.9) }));
  const leaf = tracker.track(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }));
  const needle = tracker.track(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 }));
  const treeMeshes = buildTrees(layout.trees, models, { bark, leaf, needle }, true);
  const border = buildTrees(layout.borderTrees, models, { bark, leaf, needle }, !low);
  for (const m of [...treeMeshes, ...border]) root.add(tracker.track(m));


  // Camera obstruction: one box per house up to the ridge, and the car body.
  const occMat = tracker.track(new THREE.MeshBasicMaterial());
  const occluders: THREE.Object3D[] = layout.houses.map((h) => {
    const H = h.storeys * STOREY + (h.d / 2) * Math.tan(ROOF_PITCH);
    const o = new THREE.Mesh(tracker.track(new THREE.BoxGeometry(h.w, H, h.d)), occMat);
    o.position.set(h.x, H / 2, h.z);
    o.rotation.y = h.rot;
    o.updateMatrixWorld(true);
    return o;
  });
  const carOcc = new THREE.Mesh(tracker.track(new THREE.BoxGeometry(layout.car.width, layout.car.height, layout.car.length)), occMat);
  carOcc.position.set(layout.car.x, layout.car.height / 2, layout.car.z);
  carOcc.rotation.y = layout.car.rot;
  carOcc.updateMatrixWorld(true);
  occluders.push(carOcc);

  const flicker = createNoise(deriveSeed(layout.seed, 'flicker'));
  const unlitGlow = new THREE.Color(0x8fb4ff), litGlow = new THREE.Color(0xff8a30);
  return {
    root, lanterns, occluders, treeMeshes, tracker,
    setLit(index, lit, time) {
      const l = lanterns[index];
      if (!l) return;
      l.lit = lit;
      l.litAt = time;
      if (!lit) l.flame.scale.setScalar(0);
      l.glass.emissive.copy(lit ? litGlow : unlitGlow);
      l.glass.emissiveIntensity = lit ? 1.9 : 0.18;
      l.light.intensity = 0;
    },
    update(time) {
      for (const l of lanterns) {
        if (!l.lit) {
          // A faint cold glint, pulsing slowly, so unlit lanterns can be found in the dusk.
          l.glass.emissiveIntensity = 0.14 + 0.1 * (0.5 + 0.5 * Math.sin(time * 1.7 + l.index * 1.3));
          continue;
        }
        const f = 0.85 + 0.3 * flicker.value(time * 7, l.index * 13, 1);
        const ramp = smoothstep(0, 0.5, time - l.litAt);
        l.light.intensity = 9 * f * ramp + 30 * Math.max(0, 1 - (time - l.litAt) / 0.25);
        l.glass.emissiveIntensity = 1.9 * f;
        l.flame.scale.set(0.035 * f, 0.07 * (0.8 + 0.4 * f), 0.035 * f);
      }
    },
  };
}

export { toWorld };
