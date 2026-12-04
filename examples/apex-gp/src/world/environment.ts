/**
 * Surroundings: one polar terrain mesh (flat grass around the circuit, rolling hills from ~1 km, a ring of
 * mountains from ~1.9 km), instanced trees in three species split into culling cells, a town of office
 * blocks and an airfield with hangars. All placement is seeded and kept off the track and structures.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createNoise, createRng, deriveSeed, smoothstep, type Noise } from '../kit/math/random/implementation.js';
import { scatter } from '../kit/world/world/implementation.js';
import type { WorldContext } from './context.js';
import { color, frame, groundQuad, instanced, local, planarUv, prepare } from './util.js';

export type HeightFn = (x: number, z: number) => number;

/** Ground height around a circuit centered at (cx, cz). Flat (y = -0.02) within 1 km of the center. */
export function terrainHeight(noise: Noise, cx: number, cz: number): HeightFn {
  return (x, z) => {
    const r = Math.hypot(x - cx, z - cz);
    const hill = smoothstep(1000, 1650, r) * (30 + 150 * noise.fbm(x / 700, z / 700, 5, 4));
    const mount = smoothstep(1900, 2700, r) * (160 + 440 * noise.fbm(x / 1100, z / 1100, 9, 5));
    return -0.02 + hill + mount;
  };
}

function terrain(ctx: WorldContext, h: HeightFn, noise: Noise, cx: number, cz: number): THREE.Mesh {
  const radii: number[] = [];
  for (let r = 0; r < 1000; r += 25) radii.push(r);
  for (let r = 1000; r < 2000; r += 50) radii.push(r);
  for (let r = 2000; r <= 3300; r += 100) radii.push(r);
  const A = 200, pos: number[] = [], idx: number[] = [];
  for (const r of radii) for (let a = 0; a < A; a++) {
    const t = (a / A) * Math.PI * 2, x = cx + r * Math.cos(t), z = cz + r * Math.sin(t);
    pos.push(x, h(x, z), z);
  }
  for (let k = 0; k + 1 < radii.length; k++) for (let a = 0; a < A; a++) {
    const v00 = k * A + a, v01 = k * A + ((a + 1) % A), v10 = v00 + A, v11 = v01 + A;
    idx.push(v00, v01, v10, v01, v11, v10);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  planarUv(g, 8);
  const avg = ctx.mats.grassAverage, nrm = g.getAttribute('normal'), col = new Float32Array((pos.length / 3) * 3);
  const target = new THREE.Color(), forest = color(0x1f3a1c), meadow = color(0x5b7a3a), rock = color(0x6d6a66), snow = color(0xf2f4f7);
  for (let i = 0; i < pos.length / 3; i++) {
    const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], up = nrm.getY(i), r = Math.hypot(x - cx, z - cz);
    const patch = noise.fbm(x / 140, z / 140, 41, 3), dry = smoothstep(0.58, 0.7, noise.fbm(x / 60, z / 60, 42, 3));
    const l = 0.82 + 0.34 * patch;
    const near = new THREE.Color(l * (1 + 0.15 * dry), l * (1 + 0.05 * dry), l * (1 - 0.3 * dry));
    target.copy(meadow).lerp(forest, smoothstep(0.42, 0.6, noise.fbm(x / 220, z / 220, 43, 3)));
    target.lerp(rock, smoothstep(0.93, 0.78, up) * smoothstep(60, 200, y));
    target.lerp(snow, smoothstep(380, 470, y + 60 * noise.fbm(x / 90, z / 90, 44, 2)) * smoothstep(0.7, 0.85, up));
    const far = new THREE.Color(target.r / Math.max(avg.r, 0.01), target.g / Math.max(avg.g, 0.01), target.b / Math.max(avg.b, 0.01));
    near.lerp(far, smoothstep(950, 1400, r));
    col.set([near.r, near.g, near.b], i * 3);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeBoundingBox();
  g.computeBoundingSphere();
  const mesh = new THREE.Mesh(g, ctx.mats.ground);
  mesh.name = 'terrain';
  mesh.receiveShadow = true;
  mesh.userData.worldPart = 'surface';
  mesh.matrixAutoUpdate = false;
  return mesh;
}

function treeGeometries(): THREE.BufferGeometry[] {
  const trunk = 0x5a3d26;
  const part = (g: THREE.BufferGeometry, c: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) =>
    prepare(g, color(c), new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(sx, sy, sz)));
  const merge = (parts: THREE.BufferGeometry[]) => {
    const g = mergeGeometries(parts, false);
    for (const p of parts) p.dispose();
    if (!g) throw new Error('tree merge failed');
    g.computeBoundingSphere();
    return g;
  };
  const conifer = merge([
    part(new THREE.CylinderGeometry(0.18, 0.28, 2.4, 6), trunk, 0, 1.2, 0),
    part(new THREE.ConeGeometry(2.5, 4.4, 7), 0x2c5530, 0, 3.8, 0),
    part(new THREE.ConeGeometry(1.95, 3.8, 7), 0x326036, 0, 5.9, 0),
    part(new THREE.ConeGeometry(1.3, 3.2, 7), 0x3a6c3d, 0, 7.8, 0),
  ]);
  const broadleaf = merge([
    part(new THREE.CylinderGeometry(0.22, 0.34, 3.4, 6), trunk, 0, 1.7, 0),
    part(new THREE.IcosahedronGeometry(3.0, 0), 0x4b7a34, 0, 5.4, 0, 1, 0.85, 1),
    part(new THREE.IcosahedronGeometry(2.1, 0), 0x598a3b, 1.3, 6.6, 0.6),
    part(new THREE.IcosahedronGeometry(1.9, 0), 0x436d2f, -1.2, 6.0, -0.9),
  ]);
  const poplar = merge([
    part(new THREE.CylinderGeometry(0.15, 0.24, 2.2, 6), trunk, 0, 1.1, 0),
    part(new THREE.IcosahedronGeometry(1.0, 1), 0x4a7b38, 0, 6.6, 0, 1.5, 5.0, 1.5),
  ]);
  return [conifer, broadleaf, poplar];
}

function trees(ctx: WorldContext, h: HeightFn, noise: Noise, cx: number, cz: number): number {
  const rng = createRng(deriveSeed(ctx.seed, 'trees')), bo = ctx.track.barrierOffset, place = ctx.place;
  const pts = scatter({
    rng, count: 3800, spacing: 5.5, bounds: [cx - 1550, cz - 1550, cx + 1550, cz + 1550], maxTries: 3800 * 40,
    accept: (x, z) => {
      const r = Math.hypot(x - cx, z - cz);
      if (r > 1750) return false;
      const m = noise.fbm(x / 110, z / 110, 31, 3);
      const forest = r > 1000 ? m > 0.47 : m > 0.57;
      if (!forest && noise.hash(Math.floor(x), Math.floor(z), 77) < 0.992) return false;
      if (place.blocked(x, z) || h(x, z) > 170) return false;
      return place.dist(x, z) >= bo + 7;
    },
  });
  const geos = treeGeometries(), CELL = 700, cells = new Map<string, { m: THREE.Matrix4[]; c: THREE.Color[] }[]>();
  for (const p of pts) {
    const y = h(p.x, p.z) - 0.3;
    const pick = rng.next(), species = y > 12 || pick < 0.45 ? 0 : pick < 0.85 ? 1 : 2;
    const s = rng.range(0.75, 1.3), key = `${Math.floor((p.x - cx) / CELL)},${Math.floor((p.z - cz) / CELL)}`;
    let cell = cells.get(key);
    if (!cell) { cell = [0, 1, 2].map(() => ({ m: [], c: [] })); cells.set(key, cell); }
    const entry = cell[species];
    entry.m.push(new THREE.Matrix4().compose(new THREE.Vector3(p.x, y, p.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng.range(0, Math.PI * 2)), new THREE.Vector3(s, s * rng.range(0.9, 1.15), s)));
    const tint = rng.range(0.78, 1.12);
    entry.c.push(new THREE.Color(tint * rng.range(0.95, 1.1), tint, tint * rng.range(0.85, 1.0)));
  }
  for (const [key, cell] of cells) cell.forEach((e, species) => {
    if (e.m.length === 0) return;
    const mesh = instanced(geos[species], ctx.mats.tree, e.m, e.c, `trees-${['conifer', 'broadleaf', 'poplar'][species]}-${key}`);
    if (mesh) { mesh.userData.minClearance = bo + 6; ctx.objects.push(mesh); }
  });
  return pts.length;
}

function town(ctx: WorldContext, h: HeightFn, tx: number, tz: number): void {
  const rng = createRng(deriveSeed(ctx.seed, 'town')), B = ctx.batches, placed: { x: number; z: number; r: number }[] = [];
  const glass = [0x6a8aa5, 0x55708a, 0x8aa0b0, 0x4d6275, 0x9fb3c2];
  for (let tries = 0; tries < 400 && placed.length < 34; tries++) {
    const x = tx + rng.range(-170, 170), z = tz + rng.range(-240, 240), w = rng.range(16, 36), d = rng.range(16, 36);
    const r = Math.hypot(w, d) / 2 + 6;
    if (placed.some((p) => Math.hypot(p.x - x, p.z - z) < p.r + r)) continue;
    if (ctx.place.blocked(x, z) || ctx.place.dist(x, z) < 150) continue;
    const central = 1 - Math.min(1, Math.hypot(x - tx, (z - tz) * 0.7) / 220);
    const height = 10 + rng.range(0, 25) + central * rng.range(10, 60), yaw = rng.range(-0.2, 0.2), y0 = h(x, z) - 0.5;
    const f = frame(x, z, yaw);
    B.glass.box(w, height, d, local(f, 0, y0 + height / 2, 0), rng.pick(glass));
    for (let y = 3.6; y < height; y += 3.6) B.concrete.box(w + 0.5, 0.4, d + 0.5, local(f, 0, y0 + y, 0), 0xdad8d2);
    B.concrete.box(w + 0.6, 0.8, d + 0.6, local(f, 0, y0 + height, 0), 0xc9c7c0);
    B.metal.box(w * 0.5, 2.6, d * 0.4, local(f, 0, y0 + height + 1.7, 0), 0x8f969c);
    ctx.place.reserve(f, -w / 2, w / 2, -d / 2, d / 2, 6);
    placed.push({ x, z, r });
  }
}

function airfield(ctx: WorldContext, ax: number, az: number): void {
  const B = ctx.batches;
  const runway = frame(ax, az, 0);
  B.road.add(planarUv(new THREE.PlaneGeometry(45, 900).rotateX(-Math.PI / 2).applyMatrix4(local(runway, 0, 0.002, 0)), 6), 0xbdbdbd);
  for (let z = -420; z <= 400; z += 40) B.paint.add(groundQuad(ax, az + z, 0, 0.9, 20, 0.008), 0xf2f2f2);
  for (const end of [-1, 1]) for (let k = -4; k <= 4; k++) if (k !== 0) B.paint.add(groundQuad(ax + k * 4.2, az + end * 435, 0, 1.8, 22, 0.008), 0xf2f2f2);
  ctx.place.reserve(runway, -23, 23, -450, 450, 10);
  // hangars along the runway's west side, doors facing it (+X)
  for (let k = 0; k < 4; k++) {
    const f = frame(ax - 110, az - 260 + k * 70, Math.PI / 2); // local +Z points to +X (toward the runway)
    const shell = new THREE.CylinderGeometry(16, 16, 50, 20, 1, true, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(Math.PI / 2);
    B.metal.add(shell, k % 2 ? 0xb8bec4 : 0xa9b0b6, local(f, 0, 0, 0));
    B.concrete.add(new THREE.CircleGeometry(16, 20, 0, Math.PI).rotateY(Math.PI), 0x9da3a8, local(f, 0, 0, -25));
    B.concrete.add(new THREE.CircleGeometry(16, 20, 0, Math.PI), 0x2a2d31, local(f, 0, 0, 25));
    B.road.add(planarUv(new THREE.PlaneGeometry(34, 40).rotateX(-Math.PI / 2).applyMatrix4(local(f, 0, 0.003, 45)), 6), 0xcfcfcf);
    ctx.place.reserve(f, -17, 17, -26, 66, 6);
  }
  const tower = frame(ax - 90, az + 60, 0);
  B.concrete.cylinder(3, 3.4, 24, 12, local(tower, 0, 12, 0), 0xe6e4df);
  B.glass.cylinder(5.2, 4.4, 4, 12, local(tower, 0, 26, 0), 0x3d5a73);
  B.metal.cylinder(5.6, 5.6, 0.6, 12, local(tower, 0, 28.3, 0), 0x8f969c);
  ctx.place.reserve(tower, -6, 6, -6, 6, 6);
}

export function buildEnvironment(ctx: WorldContext): { treeCount: number; height: HeightFn } {
  const S = ctx.track.samples;
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const s of S) { x0 = Math.min(x0, s.x); x1 = Math.max(x1, s.x); z0 = Math.min(z0, s.z); z1 = Math.max(z1, s.z); }
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const noise = createNoise(deriveSeed(ctx.seed, 'terrain'));
  const h = terrainHeight(noise, cx, cz);
  ctx.objects.push(terrain(ctx, h, noise, cx, cz));
  town(ctx, h, x0 - 520, cz + 260);
  airfield(ctx, x1 + 340, cz - 150);
  const treeCount = trees(ctx, h, noise, cx, cz);
  return { treeCount, height: h };
}
