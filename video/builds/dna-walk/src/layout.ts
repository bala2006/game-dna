/**
 * Trail Walk's world as seeded data, in meters (+y up, +z forward, ground XZ). The simulation collides
 * with exactly the height function, boxes and trunks that scenery.ts draws. Pure: no direct three.js
 * import, no DOM, no clocks; every random draw comes from a stream derived from the seed.
 */
import { MARKER_COUNT, SCALES } from './contracts.js';
import { SpatialHash, circleVsCircle, pushCircleOutOfBox, type OrientedBox, type PointXZ } from './kit/collision.js';
import { clamp, createNoise, createRng, deriveSeed, smoothstep, type Rng } from './kit/random.js';
import { fnv1a } from './kit/save.js';
import { CAR_PRESETS } from './kit/vehicle.js';
import { createHeightField, createPathIndex, pathFrames, scatter, type GroundPoint, type HeightFn, type PathFrames, type PathIndex } from './kit/world.js';

/** A solid oriented box on the ground plane. `top` is its height above the ground in meters. */
export interface Solid extends OrientedBox {
  kind: 'house' | 'barnWall' | 'car';
  top: number;
}

export interface Building {
  id: number;
  x: number;
  z: number;
  /** Heading of the building's local +Z, which faces the trail. */
  yaw: number;
  /** Half sizes: `hx` along the trail, `hz` toward it. */
  hx: number;
  hz: number;
  wallHeight: number;
  roofHeight: number;
  storeys: number;
  barn: boolean;
  hue: number;
  roofHue: number;
}

/** The barn: a hollow building whose front wall has a doorway. */
export interface Barn {
  building: Building;
  /** Wall boxes: back, left, right, front left of the door, front right of the door. */
  walls: Solid[];
  door: {
    /** Door center on the outer face of the front wall. */
    x: number;
    z: number;
    /** Unit normal pointing out of the barn through the doorway. */
    nx: number;
    nz: number;
    /** Door center along the building's local X. */
    localX: number;
    width: number;
    height: number;
  };
}

export interface Tree {
  x: number;
  z: number;
  kind: 'broadleaf' | 'conifer';
  /** Overall height in meters. */
  height: number;
  /** Trunk radius in meters; also the collision radius. */
  trunk: number;
  yaw: number;
  hue: number;
  value: number;
}

export interface Car extends OrientedBox {
  preset: 'sedan';
  hue: number;
}

export interface MarkerSpot {
  index: number;
  x: number;
  z: number;
  /** Ground height under the marker; the glowing orb floats `SCALES.markerHeight` above it. */
  groundY: number;
  inside: boolean;
  /** Distance along the trail of the trail point the marker is reached from. */
  s: number;
  /** Waypoints from that trail point to the marker, clear of every solid. */
  approach: GroundPoint[];
}

export interface Layout {
  seed: number;
  height: HeightFn;
  trail: GroundPoint[];
  frames: PathFrames;
  trailIndex: PathIndex;
  village: GroundPoint;
  buildings: Building[];
  barn: Barn;
  solids: Solid[];
  trees: Tree[];
  car: Car;
  markers: MarkerSpot[];
  spawn: { x: number; z: number; facing: number };
  /** Walkable disc radius around the origin. */
  boundsRadius: number;
  hash: string;
}

export const TRAIL_HALF_WIDTH = SCALES.trailWidth / 2;
export const BOUNDS_RADIUS = 152;
const BARN = { w: 8, d: 6.5, wall: 3.2, doorLocalX: 1.5 };

/** Centripetal Catmull-Rom through closed control points, resampled every `step` meters. */
export function closedCentripetal(ctrl: readonly GroundPoint[], step = 2, perSegment = 40): GroundPoint[] {
  const n = ctrl.length, dense: GroundPoint[] = [];
  const P = (i: number) => ctrl[((i % n) + n) % n] as GroundPoint;
  const knot = (a: GroundPoint, b: GroundPoint) => Math.max(1e-6, Math.sqrt(Math.hypot(b.x - a.x, b.z - a.z)));
  const mix = (a: GroundPoint, b: GroundPoint, ta: number, tb: number, t: number): GroundPoint => {
    const u = (t - ta) / (tb - ta);
    return { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u };
  };
  for (let i = 0; i < n; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const t0 = 0, t1 = t0 + knot(p0, p1), t2 = t1 + knot(p1, p2), t3 = t2 + knot(p2, p3);
    for (let k = 0; k < perSegment; k++) {
      const t = t1 + ((t2 - t1) * k) / perSegment;
      const a1 = mix(p0, p1, t0, t1, t), a2 = mix(p1, p2, t1, t2, t), a3 = mix(p2, p3, t2, t3, t);
      const b1 = mix(a1, a2, t0, t2, t), b2 = mix(a2, a3, t1, t3, t);
      dense.push(mix(b1, b2, t1, t2, t));
    }
  }
  let total = 0;
  const cum = [0];
  for (let i = 1; i <= dense.length; i++) {
    const a = dense[i - 1] as GroundPoint, b = dense[i % dense.length] as GroundPoint;
    total += Math.hypot(b.x - a.x, b.z - a.z);
    cum.push(total);
  }
  const count = Math.max(8, Math.round(total / step)), out: GroundPoint[] = [];
  let j = 0;
  for (let k = 0; k < count; k++) {
    const d = (k * total) / count;
    while ((cum[j + 1] ?? total) < d) j++;
    const a = dense[j] as GroundPoint, b = dense[(j + 1) % dense.length] as GroundPoint;
    const len = (cum[j + 1] ?? total) - (cum[j] ?? 0) || 1, u = (d - (cum[j] ?? 0)) / len;
    out.push({ x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u });
  }
  return out;
}

/** World point of a box's local (lx, lz). */
export function boxToWorld(b: { x: number; z: number; yaw: number }, lx: number, lz: number): GroundPoint {
  const c = Math.cos(b.yaw), s = Math.sin(b.yaw);
  return { x: b.x + lx * c + lz * s, z: b.z - lx * s + lz * c };
}

/** Local coordinates of a world point in a box's frame. */
export function worldToBox(b: { x: number; z: number; yaw: number }, x: number, z: number): GroundPoint {
  const c = Math.cos(b.yaw), s = Math.sin(b.yaw), dx = x - b.x, dz = z - b.z;
  return { x: dx * c - dz * s, z: dx * s + dz * c };
}

/** True when (x, z) lies inside `b` grown by `margin`. */
export function insideBox(b: OrientedBox, x: number, z: number, margin = 0): boolean {
  const l = worldToBox(b, x, z);
  return Math.abs(l.x) < b.hx + margin && Math.abs(l.z) < b.hz + margin;
}

function footprint(b: OrientedBox, step = 0.5): GroundPoint[] {
  const pts: GroundPoint[] = [];
  const nx = Math.max(1, Math.ceil((2 * b.hx) / step)), nz = Math.max(1, Math.ceil((2 * b.hz) / step));
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) pts.push(boxToWorld(b, -b.hx + (2 * b.hx * i) / nx, -b.hz + (2 * b.hz * j) / nz));
  return pts;
}

const boxesOverlap = (a: OrientedBox, b: OrientedBox, margin: number) =>
  footprint(a).some((p) => insideBox(b, p.x, p.z, margin)) || footprint(b).some((p) => insideBox(a, p.x, p.z, margin));

const segmentDistance = (px: number, pz: number, a: GroundPoint, b: GroundPoint) => {
  const dx = b.x - a.x, dz = b.z - a.z, l2 = dx * dx + dz * dz || 1;
  const t = clamp(((px - a.x) * dx + (pz - a.z) * dz) / l2, 0, 1);
  return Math.hypot(a.x + dx * t - px, a.z + dz * t - pz);
};

/** Nearest trail point and its distance along the trail. */
function trailFoot(frames: PathFrames, index: PathIndex, x: number, z: number): GroundPoint & { s: number } {
  const hit = index.nearest(x, z), n = frames.count;
  const a = frames.points[hit.index] as GroundPoint, b = frames.points[(hit.index + 1) % n] as GroundPoint;
  const s0 = frames.distance[hit.index] ?? 0, len = Math.hypot(b.x - a.x, b.z - a.z);
  return { x: a.x + (b.x - a.x) * hit.t, z: a.z + (b.z - a.z) * hit.t, s: s0 + len * hit.t };
}

/** The `?seed=` value as a 32-bit seed: integers as given, any other text hashed. Missing means 1. */
export function parseSeed(raw: string | null): number {
  if (raw === null || raw.trim() === '') return 1;
  const n = Number(raw.trim());
  return Number.isInteger(n) && n >= 0 && n <= 0xffffffff ? n : fnv1a(raw.trim());
}

/** Builds the whole world for a seed. Same seed, same layout and hash. */
export function buildLayout(seed: number): Layout {
  const stream = (label: string): Rng => createRng(deriveSeed(seed, label));

  // Trail: a closed loop through the valley, jittered control points around the origin.
  const trailRng = stream('trail');
  const ctrl: GroundPoint[] = [];
  const nCtrl = 12;
  for (let k = 0; k < nCtrl; k++) {
    const a = ((k + trailRng.range(-0.18, 0.18)) / nCtrl) * Math.PI * 2, r = trailRng.range(72, 106);
    ctrl.push({ x: Math.sin(a) * r, z: Math.cos(a) * r });
  }
  const trail = closedCentripetal(ctrl, 2);
  const frames = pathFrames(trail, { closed: true });
  const trailIndex = createPathIndex(trail, { closed: true, cell: 24 });
  const L = frames.total;
  const village = frames.at(0);

  // Terrain: a walkable meadow (7 m over 70 m), flat along the trail and in the village, ranges around the valley.
  const noise = createNoise(deriveSeed(seed, 'terrain'));
  const base = createHeightField({
    noise, path: trailIndex, flatWidth: 2.6, blend: 26,
    hills: { amplitude: 7, scale: 70 },
    ranges: { inner: 150, outer: 330, height: 75, scale: 110 },
  });
  const height: HeightFn = (x, z) => base(x, z) * smoothstep(48, 74, Math.hypot(x - village.x, z - village.z));

  const solids: Solid[] = [];
  const buildings: Building[] = [];
  const at = (s: number, side = 0) => frames.at(((s % L) + L) % L, side);
  const headingAt = (s: number) => { const p = at(s); return Math.atan2(p.tangent.x, p.tangent.z); };
  /**
   * A box beside the trail at `s`, offset `side` meters along `pathFrames`' side normal (heading - 90°
   * for positive values), turned so its local +Z faces back toward the trail.
   */
  const besideTrail = (s: number, side: number, hx: number, hz: number) => {
    const p = at(s, side), heading = headingAt(s);
    const yaw = side > 0 ? heading + Math.PI / 2 : heading - Math.PI / 2;
    return { x: p.x, z: p.z, yaw, hx, hz };
  };
  const clearOfTrail = (b: OrientedBox, gap: number) => footprint(b).every((p) => trailIndex.nearest(p.x, p.z).distance >= TRAIL_HALF_WIDTH + gap);

  // Spawn on the trail in the village, facing along +s toward the first marker.
  const spawnS = 4;
  const spawnP = at(spawnS);
  const spawn = { x: spawnP.x, z: spawnP.z, facing: headingAt(spawnS) };

  // The barn, with its doorway facing the trail.
  const villageRng = stream('village');
  const barnS = L - 24;
  let barnBox = besideTrail(barnS, 1.2 + 3 + BARN.d / 2, BARN.w / 2, BARN.d / 2);
  for (let extra = 1; !clearOfTrail(barnBox, 2.5) && extra < 12; extra++) barnBox = besideTrail(barnS, 1.2 + 3 + BARN.d / 2 + extra, BARN.w / 2, BARN.d / 2);
  const barnBuilding: Building = {
    id: 0, ...barnBox, wallHeight: BARN.wall, roofHeight: 2.2, storeys: 1, barn: true,
    hue: villageRng.range(8, 20), roofHue: villageRng.range(20, 30),
  };
  buildings.push(barnBuilding);
  const T = SCALES.wallThickness, dw = SCALES.doorWidth, hx = BARN.w / 2, hz = BARN.d / 2, dx0 = BARN.doorLocalX;
  const wall = (cx: number, cz: number, whx: number, whz: number): Solid => {
    const c = boxToWorld(barnBox, cx, cz);
    return { kind: 'barnWall', x: c.x, z: c.z, yaw: barnBox.yaw, hx: whx, hz: whz, top: BARN.wall };
  };
  const leftEnd = dx0 - dw / 2, rightStart = dx0 + dw / 2;
  const barnWalls = [
    wall(0, -hz + T / 2, hx, T / 2),
    wall(-hx + T / 2, 0, T / 2, hz),
    wall(hx - T / 2, 0, T / 2, hz),
    wall((-hx + leftEnd) / 2, hz - T / 2, (leftEnd + hx) / 2, T / 2),
    wall((rightStart + hx) / 2, hz - T / 2, (hx - rightStart) / 2, T / 2),
  ];
  solids.push(...barnWalls);
  const doorC = boxToWorld(barnBox, dx0, hz);
  const out = { x: Math.sin(barnBox.yaw), z: Math.cos(barnBox.yaw) };
  const barn: Barn = {
    building: barnBuilding, walls: barnWalls,
    door: { x: doorC.x, z: doorC.z, nx: out.x, nz: out.z, localX: dx0, width: dw, height: SCALES.doorHeight },
  };

  // A parked sedan on the right of the trail, parallel to it.
  const sedan = CAR_PRESETS.sedan;
  const carS = 20, carSide = -(TRAIL_HALF_WIDTH + 1.4 + sedan.width / 2);
  const carP = at(carS, carSide);
  const car: Car = { preset: 'sedan', x: carP.x, z: carP.z, yaw: headingAt(carS), hx: sedan.width / 2, hz: sedan.length / 2, hue: villageRng.range(0, 360) };
  solids.push({ kind: 'car', x: car.x, z: car.z, yaw: car.yaw, hx: car.hx, hz: car.hz, top: sedan.height });

  // Houses: one or two storeys, either side of the trail, clear of the trail, the barn, the car and spawn.
  const placed: OrientedBox[] = [barnBox, car];
  for (const s of [L - 40, L - 9, 14, 33, 50]) {
    const w = villageRng.range(5.5, 8.5), d = villageRng.range(5, 7), storeys = villageRng.bool(0.45) ? 2 : 1;
    let side = villageRng.bool() ? 1 : -1;
    const gap = villageRng.range(2.5, 4.5);
    let box: OrientedBox | null = null;
    for (let attempt = 0; attempt < 6 && !box; attempt++) {
      const cand = besideTrail(s, side * (TRAIL_HALF_WIDTH + gap + attempt * 1.5 + d / 2), w / 2, d / 2);
      const ok = clearOfTrail(cand, 2.2) && placed.every((o) => !boxesOverlap(cand, o, 2)) && !insideBox(cand, spawn.x, spawn.z, 4);
      if (ok) box = cand;
      else if (attempt === 2) side = -side;
    }
    if (!box) continue;
    placed.push(box);
    const wallHeight = storeys * 3.1;
    const b: Building = {
      id: buildings.length, ...box, wallHeight, roofHeight: villageRng.range(1.8, 2.6), storeys, barn: false,
      hue: villageRng.range(28, 42), roofHue: villageRng.range(5, 22),
    };
    buildings.push(b);
    solids.push({ kind: 'house', x: b.x, z: b.z, yaw: b.yaw, hx: b.hx, hz: b.hz, top: wallHeight + b.roofHeight });
  }

  // Markers: seven along the trail, a few meters off it, and the eighth inside the barn.
  const markerRng = stream('markers');
  const markers: MarkerSpot[] = [];
  const blocked = (x: number, z: number, r: number) => solids.some((b) => insideBox(b, x, z, r));
  for (let i = 0; i < MARKER_COUNT - 1; i++) {
    const s = 45 + (i * (L - 115)) / (MARKER_COUNT - 2);
    let side = markerRng.range(2, 7) * (markerRng.bool() ? 1 : -1);
    let p = at(s, side);
    for (let tries = 0; blocked(p.x, p.z, 1.8) && tries < 8; tries++) { side *= 0.7; p = at(s, side); }
    const foot = at(s);
    markers.push({ index: i, x: p.x, z: p.z, groundY: height(p.x, p.z), inside: false, s, approach: [{ x: foot.x, z: foot.z }, { x: p.x, z: p.z }] });
  }
  {
    const m = boxToWorld(barnBox, -hx + 2, -hz + 1.7);
    const outside = { x: doorC.x + out.x * 2.5, z: doorC.z + out.z * 2.5 };
    const inner = { x: doorC.x - out.x * 1.6, z: doorC.z - out.z * 1.6 };
    const foot = trailFoot(frames, trailIndex, outside.x, outside.z);
    markers.push({
      index: MARKER_COUNT - 1, x: m.x, z: m.z, groundY: height(m.x, m.z), inside: true, s: foot.s,
      approach: [{ x: foot.x, z: foot.z }, outside, { x: doorC.x, z: doorC.z }, inner, { x: m.x, z: m.z }],
    });
  }

  // Trees: groves from a fbm mask plus a few lone meadow trees, kept off the trail, village, car, spawn and marker approaches.
  const treeRng = stream('trees');
  const approaches = markers.flatMap((m) => m.approach.slice(1).map((p, k) => [m.approach[k] as GroundPoint, p] as const));
  const accept = (x: number, z: number) => {
    if (Math.hypot(x, z) > BOUNDS_RADIUS - 2) return false;
    const grove = noise.fbm(x / 70 + 13.1, z / 70 - 4.7, 91, 3) > 0.5;
    const lone = noise.hash(Math.floor(x / 9), Math.floor(z / 9), 97) < 0.1;
    if (!grove && !lone) return false;
    if (trailIndex.nearest(x, z).distance < TRAIL_HALF_WIDTH + 4.5) return false;
    if (Math.hypot(x - spawn.x, z - spawn.z) < 15) return false;
    if (Math.hypot(x - village.x, z - village.z) < 26) return false;
    if (placed.some((b) => insideBox(b, x, z, 4))) return false;
    if (markers.some((m) => Math.hypot(m.x - x, m.z - z) < 6)) return false;
    if (approaches.some(([a, b]) => segmentDistance(x, z, a, b) < 3)) return false;
    return true;
  };
  const spots = scatter({ rng: treeRng, count: 800, bounds: [-BOUNDS_RADIUS, -BOUNDS_RADIUS, BOUNDS_RADIUS, BOUNDS_RADIUS], spacing: 4.2, accept, maxTries: 30000 });
  const trees: Tree[] = spots.map((p) => {
    const conifer = noise.fbm(p.x / 120, p.z / 120, 93, 2) + treeRng.range(-0.12, 0.12) > 0.52;
    const height = conifer ? treeRng.range(9, 17) : treeRng.range(7, 13);
    return {
      x: p.x, z: p.z, kind: conifer ? 'conifer' : 'broadleaf', height,
      trunk: clamp(height * (conifer ? 0.022 : 0.03), 0.18, 0.42),
      yaw: treeRng.range(0, Math.PI * 2),
      hue: conifer ? treeRng.range(100, 135) : treeRng.range(70, 105),
      value: conifer ? treeRng.range(0.2, 0.3) : treeRng.range(0.28, 0.4),
    };
  });

  const r3 = (v: number) => Math.round(v * 1000) / 1000;
  const hash = fnv1a(JSON.stringify([
    trail.map((p) => [r3(p.x), r3(p.z)]),
    solids.map((b) => [b.kind, r3(b.x), r3(b.z), r3(b.yaw), r3(b.hx), r3(b.hz)]),
    trees.map((t) => [r3(t.x), r3(t.z), t.kind, r3(t.height)]),
    markers.map((m) => [r3(m.x), r3(m.z), r3(m.groundY)]),
  ])).toString(16).padStart(8, '0');

  return { seed, height, trail, frames, trailIndex, village: { x: village.x, z: village.z }, buildings, barn, solids, trees, car, markers, spawn, boundsRadius: BOUNDS_RADIUS, hash };
}

/** Pushes a circle out of every solid and trunk near it, and keeps it inside the walkable disc. */
export interface Collider {
  resolve(p: PointXZ, radius: number): void;
  /** Deepest overlap of a circle with any solid or trunk, 0 when clear. */
  penetration(x: number, z: number, radius: number): number;
}

export function createCollider(layout: Layout): Collider {
  const hash = new SpatialHash(8);
  const nSolids = layout.solids.length;
  layout.solids.forEach((b, i) => {
    const r = Math.hypot(b.hx, b.hz);
    hash.insert(i, b.x - r, b.z - r, 2 * r, 2 * r);
  });
  layout.trees.forEach((t, i) => hash.insert(nSolids + i, t.x - t.trunk, t.z - t.trunk, 2 * t.trunk, 2 * t.trunk));
  const ids: number[] = [], tmp = { x: 0, z: 0 }, tmp2 = { x: 0, y: 0 };
  const R = layout.boundsRadius;
  return {
    resolve(p, radius) {
      for (let pass = 0; pass < 4; pass++) {
        let moved = false;
        hash.queryRadius(p.x, p.z, radius + 0.05, ids);
        for (const id of ids) {
          if (id < nSolids) {
            if (pushCircleOutOfBox(p.x, p.z, radius, layout.solids[id] as Solid, tmp)) { p.x = tmp.x; p.z = tmp.z; moved = true; }
          } else {
            const t = layout.trees[id - nSolids] as Tree;
            if (circleVsCircle(p.x, p.z, radius, t.x, t.z, t.trunk, tmp2)) { p.x = tmp2.x; p.z = tmp2.y; moved = true; }
          }
        }
        if (!moved) break;
      }
      const d = Math.hypot(p.x, p.z);
      if (d > R) { p.x *= R / d; p.z *= R / d; }
    },
    penetration(x, z, radius) {
      let worst = 0;
      hash.queryRadius(x, z, radius, ids);
      for (const id of ids) {
        if (id < nSolids) {
          const b = layout.solids[id] as Solid, l = worldToBox(b, x, z);
          const qx = clamp(l.x, -b.hx, b.hx), qz = clamp(l.z, -b.hz, b.hz), ox = l.x - qx, oz = l.z - qz;
          const d = Math.hypot(ox, oz);
          const pen = d > 0 ? radius - d : radius + Math.min(b.hx - Math.abs(l.x), b.hz - Math.abs(l.z));
          worst = Math.max(worst, pen);
        } else {
          const t = layout.trees[id - nSolids] as Tree;
          worst = Math.max(worst, radius + t.trunk - Math.hypot(x - t.x, z - t.z));
        }
      }
      return worst;
    },
  };
}
