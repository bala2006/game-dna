// Seeded world generation: terrain heightfield, trail, village, car, trees and
// marker spots. Pure TypeScript (no three.js) so tests can run it in Node.

import { BoxCollider, Collider, circleBlocked, distanceTo, toWorld } from './collision';
import { fbm, lerp, makeNoise2D, rngFromString, smoothstep } from './rng';

export const WORLD_SIZE = 240; // metres, square
export const WORLD_HALF = WORLD_SIZE / 2;
export const CELL = 1; // heightfield spacing in metres
export const RES = WORLD_SIZE / CELL + 1; // vertices per side
export const PLAY_LIMIT = WORLD_HALF - 6; // player is kept inside |x|,|z| <= this
export const TRAIL_HALF_WIDTH = 1.1;
export const MARKER_COUNT = 8;
export const MARKER_HEIGHT = 0.9; // marker centre above the ground

export const WALL_THICKNESS = 0.2;
export const DOOR_WIDTH = 0.9;
export const DOOR_HEIGHT = 2.05;

export interface Vec2 {
  x: number;
  z: number;
}

export interface LocalBox {
  cx: number;
  cz: number;
  hx: number;
  hz: number;
  /** 'wall' | 'front-left' | 'front-right' | 'solid' */
  part: string;
}

export interface Building {
  x: number;
  z: number;
  rot: number; // local +z (front) faces the trail
  w: number; // local x size
  d: number; // local z size
  h: number; // wall height
  hollow: boolean;
  doorX: number; // local x of the doorway centre (hollow only)
  wallTone: number;
  roofTone: number;
  walls: LocalBox[];
}

export interface Car {
  x: number;
  z: number;
  rot: number; // local +z is the car's nose
  hx: number;
  hz: number;
  hue: number;
}

export interface Tree {
  x: number;
  z: number;
  r: number; // trunk radius
  h: number; // total height
  conifer: boolean;
  tone: number;
}

export interface MarkerSpot {
  x: number;
  y: number;
  z: number;
  indoor: boolean;
}

export interface Doorway {
  building: number;
  /** World position of the doorway centre (on the outer wall face line). */
  x: number;
  z: number;
  /** Unit vector pointing out of the building through the doorway. */
  nx: number;
  nz: number;
  width: number;
}

export interface PhysicsWorld {
  groundHeight(x: number, z: number): number;
  colliders: readonly Collider[];
  limit: number;
}

export interface World extends PhysicsWorld {
  seed: string;
  heights: Float32Array;
  trail: Vec2[];
  trailDistance(x: number, z: number): number;
  village: Vec2;
  buildings: Building[];
  doorway: Doorway;
  car: Car;
  trees: Tree[];
  markers: MarkerSpot[];
  start: { x: number; z: number; yaw: number };
}

// ---------------------------------------------------------------------------

/** Local wall boxes of a building. Hollow buildings get four walls with a 0.9 m doorway in the front wall. */
export function buildingWalls(w: number, d: number, hollow: boolean, doorX = 0): LocalBox[] {
  if (!hollow) return [{ cx: 0, cz: 0, hx: w / 2, hz: d / 2, part: 'solid' }];
  const t = WALL_THICKNESS;
  const walls: LocalBox[] = [
    { cx: 0, cz: -d / 2 + t / 2, hx: w / 2, hz: t / 2, part: 'wall' },
    { cx: -w / 2 + t / 2, cz: 0, hx: t / 2, hz: d / 2 - t, part: 'wall' },
    { cx: w / 2 - t / 2, cz: 0, hx: t / 2, hz: d / 2 - t, part: 'wall' },
  ];
  const leftEnd = doorX - DOOR_WIDTH / 2; // from -w/2 to leftEnd
  const rightStart = doorX + DOOR_WIDTH / 2; // from rightStart to w/2
  walls.push({ cx: (-w / 2 + leftEnd) / 2, cz: d / 2 - t / 2, hx: (leftEnd + w / 2) / 2, hz: t / 2, part: 'front-left' });
  walls.push({ cx: (rightStart + w / 2) / 2, cz: d / 2 - t / 2, hx: (w / 2 - rightStart) / 2, hz: t / 2, part: 'front-right' });
  return walls;
}

export function wallColliders(b: Pick<Building, 'x' | 'z' | 'rot' | 'walls'>, tag = 'building'): BoxCollider[] {
  return b.walls.map((wl) => {
    const p = toWorld(wl.cx, wl.cz, b.rot);
    return { kind: 'box', x: b.x + p.x, z: b.z + p.z, hx: wl.hx, hz: wl.hz, rot: b.rot, tag: `${tag}:${wl.part}` };
  });
}

/** Width of the gap between the two front wall segments of a hollow building (local x). */
export function doorGap(walls: readonly LocalBox[]): number {
  const l = walls.find((w) => w.part === 'front-left');
  const r = walls.find((w) => w.part === 'front-right');
  if (!l || !r) return 0;
  return r.cx - r.hx - (l.cx + l.hx);
}

// ---------------------------------------------------------------------------

function catmullRom(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}

function buildTrail(rand: () => number): Vec2[] {
  const K = 9;
  const ctrl: Vec2[] = [];
  for (let k = 0; k < K; k++) {
    const z = -104 + (208 * k) / (K - 1);
    const x = k === 0 || k === K - 1 ? (rand() - 0.5) * 20 : (rand() - 0.5) * 56;
    ctrl.push({ x, z });
  }
  const dense: Vec2[] = [];
  for (let k = 0; k < K - 1; k++) {
    const p0 = ctrl[Math.max(0, k - 1)];
    const p1 = ctrl[k];
    const p2 = ctrl[k + 1];
    const p3 = ctrl[Math.min(K - 1, k + 2)];
    for (let s = 0; s < 40; s++) {
      const t = s / 40;
      dense.push({ x: catmullRom(p0.x, p1.x, p2.x, p3.x, t), z: catmullRom(p0.z, p1.z, p2.z, p3.z, t) });
    }
  }
  dense.push(ctrl[K - 1]);
  // Resample at 1 m spacing.
  const out: Vec2[] = [dense[0]];
  let carry = 0;
  for (let i = 1; i < dense.length; i++) {
    const a = dense[i - 1];
    const b = dense[i];
    const seg = Math.hypot(b.x - a.x, b.z - a.z);
    let pos = 1 - carry;
    while (pos <= seg) {
      const t = pos / seg;
      out.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t });
      pos += 1;
    }
    carry = seg - (pos - 1);
  }
  return out;
}

/** Nearest trail info for a point: distance and index of nearest trail sample. */
function makeTrailQuery(trail: Vec2[]) {
  // Coarse bucket grid over z for speed.
  const BUCKET = 8;
  const buckets = new Map<number, number[]>();
  trail.forEach((p, i) => {
    const key = Math.floor(p.z / BUCKET);
    let arr = buckets.get(key);
    if (!arr) buckets.set(key, (arr = []));
    arr.push(i);
  });
  const nearest = (x: number, z: number): { d: number; i: number } => {
    let best = Infinity;
    let bi = 0;
    const key = Math.floor(z / BUCKET);
    for (let ring = 0; ring < 40; ring++) {
      for (const k of ring === 0 ? [key] : [key - ring, key + ring]) {
        const arr = buckets.get(k);
        if (!arr) continue;
        for (const i of arr) {
          const p = trail[i];
          const d = (p.x - x) * (p.x - x) + (p.z - z) * (p.z - z);
          if (d < best) {
            best = d;
            bi = i;
          }
        }
      }
      // Anything in a further ring is at least (ring) * BUCKET away in z.
      if (best !== Infinity && ring * BUCKET > Math.sqrt(best) + BUCKET) break;
    }
    // Refine against the two neighbouring segments.
    let dmin = Math.sqrt(best);
    for (const j of [bi - 1, bi]) {
      if (j < 0 || j + 1 >= trail.length) continue;
      const a = trail[j];
      const b = trail[j + 1];
      const vx = b.x - a.x;
      const vz = b.z - a.z;
      const t = Math.max(0, Math.min(1, ((x - a.x) * vx + (z - a.z) * vz) / (vx * vx + vz * vz)));
      const d = Math.hypot(a.x + vx * t - x, a.z + vz * t - z);
      if (d < dmin) dmin = d;
    }
    return { d: dmin, i: bi };
  };
  return nearest;
}

function tangentAt(trail: Vec2[], i: number): Vec2 {
  const a = trail[Math.max(0, i - 2)];
  const b = trail[Math.min(trail.length - 1, i + 2)];
  const l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
  return { x: (b.x - a.x) / l, z: (b.z - a.z) / l };
}

function makeGroundHeight(heights: Float32Array) {
  return (x: number, z: number): number => {
    const gx = Math.min(RES - 1.0001, Math.max(0, (x + WORLD_HALF) / CELL));
    const gz = Math.min(RES - 1.0001, Math.max(0, (z + WORLD_HALF) / CELL));
    const i = Math.floor(gx);
    const j = Math.floor(gz);
    const fx = gx - i;
    const fz = gz - j;
    const h00 = heights[j * RES + i];
    const h10 = heights[j * RES + i + 1];
    const h01 = heights[(j + 1) * RES + i];
    const h11 = heights[(j + 1) * RES + i + 1];
    // Same triangulation as the render mesh: (00, 01, 10) and (10, 01, 11).
    if (fx + fz <= 1) return h00 + (h10 - h00) * fx + (h01 - h00) * fz;
    return h11 + (h01 - h11) * (1 - fx) + (h10 - h11) * (1 - fz);
  };
}

/** Find a free spot `dist` metres from (mx, mz) and the yaw that faces the point. */
export function placeNear(
  world: PhysicsWorld,
  mx: number,
  mz: number,
  dist: number,
  radius: number,
  preferYaw = 0,
): { x: number; z: number; yaw: number } {
  for (const dd of [dist, dist * 0.75, dist * 0.5]) {
    for (let k = 0; k < 16; k++) {
      // Start from the preferred approach direction, then fan out.
      const off = (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * ((Math.PI * 2) / 16);
      const a = preferYaw + Math.PI + off; // stand "behind" relative to preferYaw
      const x = mx + Math.sin(a) * dd;
      const z = mz + Math.cos(a) * dd;
      if (Math.abs(x) > world.limit || Math.abs(z) > world.limit) continue;
      if (circleBlocked(world.colliders, x, z, radius + 0.02)) continue;
      return { x, z, yaw: Math.atan2(mx - x, mz - z) };
    }
  }
  return { x: mx, z: mz - dist, yaw: 0 };
}

// ---------------------------------------------------------------------------

export function generateWorld(seedIn: string): World {
  const seed = seedIn;
  const rand = rngFromString('trail-walk:' + seed);
  const noise = makeNoise2D(rand);
  const noise2 = makeNoise2D(rand);

  const trail = buildTrail(rand);
  const nearestTrail = makeTrailQuery(trail);
  const trailDistance = (x: number, z: number) => nearestTrail(x, z).d;

  const rawHeight = (x: number, z: number, dT: number) => {
    const hills = fbm(noise, x * 0.014, z * 0.014, 4) * 7;
    const valley = 24 * smoothstep(8, 95, dT);
    const detail = fbm(noise2, x * 0.09, z * 0.09, 2) * 0.35;
    return valley + hills * (0.35 + 0.65 * smoothstep(4, 40, dT)) + detail * smoothstep(2, 6, dT) + z * 0.035;
  };

  // Village sits around the middle of the trail.
  const vIdx = Math.floor(trail.length * (0.42 + rand() * 0.16));
  const village = { ...trail[vIdx] };
  const villageY = rawHeight(village.x, village.z, 0);
  const VR0 = 20;
  const VR1 = 34;

  // Trail bed heights: raw height on the centreline, smoothed, then blended into the village plateau.
  const rawTrailY = trail.map((p) => rawHeight(p.x, p.z, 0));
  const trailY = rawTrailY.map((_, i) => {
    let s = 0;
    let n = 0;
    for (let k = -10; k <= 10; k++) {
      const j = i + k;
      if (j < 0 || j >= trail.length) continue;
      s += rawTrailY[j];
      n++;
    }
    const y = s / n;
    const dv = Math.hypot(trail[i].x - village.x, trail[i].z - village.z);
    return lerp(villageY, y, smoothstep(VR0, VR1, dv));
  });

  const heights = new Float32Array(RES * RES);
  for (let j = 0; j < RES; j++) {
    const z = -WORLD_HALF + j * CELL;
    for (let i = 0; i < RES; i++) {
      const x = -WORLD_HALF + i * CELL;
      const q = nearestTrail(x, z);
      let h = rawHeight(x, z, q.d);
      h = lerp(trailY[q.i], h, smoothstep(1.5, 8, q.d));
      const dv = Math.hypot(x - village.x, z - village.z);
      h = lerp(villageY, h, smoothstep(VR0, VR1, dv));
      heights[j * RES + i] = h;
    }
  }
  const groundHeight = makeGroundHeight(heights);

  const colliders: Collider[] = [];

  // Distance from a trail point set to a local box (for placement checks).
  const trailClearOfBox = (bx: number, bz: number, rot: number, hx: number, hz: number, margin: number) => {
    const box: Collider = { kind: 'box', x: bx, z: bz, hx, hz, rot, tag: 'probe' };
    const reach = Math.hypot(hx, hz) + margin + 2;
    for (const p of trail) {
      if (Math.abs(p.x - bx) > reach || Math.abs(p.z - bz) > reach) continue;
      if (distanceTo(box, p.x, p.z) < margin) return false;
    }
    return true;
  };

  // --- Buildings ----------------------------------------------------------
  const buildings: Building[] = [];
  for (let attempt = 0; attempt < 400 && buildings.length < 6; attempt++) {
    const hollow = buildings.length === 0;
    const idx = Math.max(3, Math.min(trail.length - 4, vIdx + Math.round((rand() * 2 - 1) * (hollow ? 8 : 20))));
    const p = trail[idx];
    const t = tangentAt(trail, idx);
    const n = { x: -t.z, z: t.x };
    const side = rand() < 0.5 ? 1 : -1;
    const w = hollow ? 5.4 : 4.2 + rand() * 3;
    const d = hollow ? 4.8 : 4 + rand() * 2.4;
    const h = hollow ? 2.8 : 2.6 + rand() * 1.1;
    const off = TRAIL_HALF_WIDTH + 3 + d / 2 + rand() * 4;
    const x = p.x + n.x * side * off;
    const z = p.z + n.z * side * off;
    const rot = Math.atan2(-n.x * side, -n.z * side); // front (+z local) faces the trail
    const halfDiag = Math.hypot(w, d) / 2;
    if (Math.hypot(x - village.x, z - village.z) + halfDiag > VR0 - 1) continue;
    if (!trailClearOfBox(x, z, rot, w / 2, d / 2, TRAIL_HALF_WIDTH + 1.6)) continue;
    if (buildings.some((b) => Math.hypot(b.x - x, b.z - z) < halfDiag + Math.hypot(b.w, b.d) / 2 + 2.5)) continue;
    const doorX = hollow ? (rand() - 0.5) * 1.4 : 0;
    buildings.push({
      x,
      z,
      rot,
      w,
      d,
      h,
      hollow,
      doorX,
      wallTone: rand(),
      roofTone: rand(),
      walls: buildingWalls(w, d, hollow, doorX),
    });
  }
  if (!buildings[0]?.hollow) throw new Error('village generation failed for seed ' + seed);
  buildings.forEach((b, bi) => colliders.push(...wallColliders(b, bi === 0 ? 'house' : 'building')));

  const home = buildings[0];
  const doorOut = toWorld(0, 1, home.rot);
  const doorPos = toWorld(home.doorX, home.d / 2, home.rot);
  const doorway: Doorway = {
    building: 0,
    x: home.x + doorPos.x,
    z: home.z + doorPos.z,
    nx: doorOut.x,
    nz: doorOut.z,
    width: doorGap(home.walls),
  };

  // --- Parked car ----------------------------------------------------------
  let car: Car | null = null;
  for (let attempt = 0; attempt < 300 && !car; attempt++) {
    const idx = Math.max(3, Math.min(trail.length - 4, vIdx + Math.round((rand() * 2 - 1) * 26)));
    const p = trail[idx];
    const t = tangentAt(trail, idx);
    const n = { x: -t.z, z: t.x };
    const side = rand() < 0.5 ? 1 : -1;
    const off = TRAIL_HALF_WIDTH + 1.0 + 0.9 + rand() * 0.8;
    const x = p.x + n.x * side * off;
    const z = p.z + n.z * side * off;
    const rot = Math.atan2(t.x, t.z) + (rand() < 0.5 ? 0 : Math.PI);
    if (!trailClearOfBox(x, z, rot, 0.9, 2.1, TRAIL_HALF_WIDTH + 0.6)) continue;
    if (circleBlocked(colliders, x, z, Math.hypot(0.9, 2.1) + 1.5)) continue;
    // Keep the doorway approach clear.
    if (Math.hypot(x - doorway.x, z - doorway.z) < 6) continue;
    car = { x, z, rot, hx: 0.9, hz: 2.1, hue: rand() };
  }
  if (!car) throw new Error('car placement failed for seed ' + seed);
  colliders.push({ kind: 'box', x: car.x, z: car.z, hx: car.hx, hz: car.hz, rot: car.rot, tag: 'car' });

  // --- Start ---------------------------------------------------------------
  const st = trail[4];
  const stT = tangentAt(trail, 4);
  const start = { x: st.x, z: st.z, yaw: Math.atan2(stT.x, stT.z) };

  // --- Markers -------------------------------------------------------------
  const markers: MarkerSpot[] = [];
  const outdoor = MARKER_COUNT - 1;
  for (let k = 0; k < outdoor; k++) {
    let placed = false;
    for (let attempt = 0; attempt < 200 && !placed; attempt++) {
      const f = 0.06 + (0.9 * (k + 0.2 + rand() * 0.6)) / outdoor;
      const idx = Math.max(2, Math.min(trail.length - 3, Math.floor(trail.length * f)));
      const p = trail[idx];
      const t = tangentAt(trail, idx);
      const n = { x: -t.z, z: t.x };
      const side = rand() < 0.5 ? 1 : -1;
      const off = attempt < 150 ? 1.6 + rand() * 3.2 : rand() * 1.0;
      const x = p.x + n.x * side * off;
      const z = p.z + n.z * side * off;
      if (circleBlocked(colliders, x, z, 1.4)) continue;
      if (markers.some((m) => Math.hypot(m.x - x, m.z - z) < 10)) continue;
      if (Math.hypot(x - start.x, z - start.z) < 6) continue;
      markers.push({ x, y: groundHeight(x, z) + MARKER_HEIGHT, z, indoor: false });
      placed = true;
    }
    if (!placed) throw new Error('marker placement failed for seed ' + seed);
  }
  // One marker waits inside the house with the doorway.
  const inside = toWorld(-home.doorX * 0.3, -home.d * 0.12, home.rot);
  const indoorMarker: MarkerSpot = {
    x: home.x + inside.x,
    z: home.z + inside.z,
    y: groundHeight(home.x + inside.x, home.z + inside.z) + MARKER_HEIGHT,
    indoor: true,
  };
  markers.splice(Math.floor(rand() * (MARKER_COUNT - 1)) + 1, 0, indoorMarker);

  // --- Trees ---------------------------------------------------------------
  const trees: Tree[] = [];
  const treeGrid = new Map<string, Tree[]>();
  const gkey = (x: number, z: number) => `${Math.floor(x / 4)},${Math.floor(z / 4)}`;
  const nearTree = (x: number, z: number, min: number) => {
    const gx = Math.floor(x / 4);
    const gz = Math.floor(z / 4);
    for (let a = -1; a <= 1; a++)
      for (let b = -1; b <= 1; b++) {
        const arr = treeGrid.get(`${gx + a},${gz + b}`);
        if (arr && arr.some((t) => Math.hypot(t.x - x, t.z - z) < min)) return true;
      }
    return false;
  };
  const doorApproach = { x: doorway.x + doorway.nx * 3, z: doorway.z + doorway.nz * 3 };
  for (let attempt = 0; attempt < 6000 && trees.length < 340; attempt++) {
    const x = (rand() * 2 - 1) * (WORLD_HALF - 4);
    const z = (rand() * 2 - 1) * (WORLD_HALF - 4);
    const density = fbm(noise2, x * 0.02 + 40, z * 0.02 - 13, 3);
    if (rand() > 0.12 + 0.88 * smoothstep(-0.05, 0.35, density)) continue;
    const dT = trailDistance(x, z);
    if (dT < TRAIL_HALF_WIDTH + 3) continue;
    const dv = Math.hypot(x - village.x, z - village.z);
    if (dv < VR0 + 2 && rand() > 0.12) continue;
    if (circleBlocked(colliders, x, z, 2.2)) continue;
    if (markers.some((m) => Math.hypot(m.x - x, m.z - z) < 2.8)) continue;
    if (Math.hypot(x - start.x, z - start.z) < 5) continue;
    if (Math.hypot(x - doorApproach.x, z - doorApproach.z) < 4) continue;
    if (nearTree(x, z, 2.2)) continue;
    const conifer = rand() < 0.55;
    const h = conifer ? 6 + rand() * 7 : 5 + rand() * 4.5;
    const tree: Tree = { x, z, h, r: 0.14 + h * 0.018, conifer, tone: rand() };
    trees.push(tree);
    const k = gkey(x, z);
    let arr = treeGrid.get(k);
    if (!arr) treeGrid.set(k, (arr = []));
    arr.push(tree);
  }
  for (const t of trees) colliders.push({ kind: 'circle', x: t.x, z: t.z, r: t.r, tag: 'tree' });

  return {
    seed,
    heights,
    groundHeight,
    colliders,
    limit: PLAY_LIMIT,
    trail,
    trailDistance,
    village,
    buildings,
    doorway,
    car,
    trees,
    markers,
    start,
  };
}

/** Where `standAtMarker(i)` puts the player: 0.8 m from the marker, facing it. */
export function spotNearMarker(world: World, i: number, radius: number): { x: number; z: number; yaw: number } {
  const m = world.markers[i];
  let prefer = 0;
  if (m.indoor) {
    // Face into the house (local -z), so the spot lies between the marker and the doorway.
    prefer = world.buildings[world.doorway.building].rot + Math.PI;
  } else {
    // Face away from the trail centre so the player stands on the trail side.
    const near = world.trail.reduce((best, p) =>
      Math.hypot(p.x - m.x, p.z - m.z) < Math.hypot(best.x - m.x, best.z - m.z) ? p : best,
    );
    const dx = m.x - near.x;
    const dz = m.z - near.z;
    prefer = Math.hypot(dx, dz) > 0.05 ? Math.atan2(dx, dz) : 0;
  }
  return placeNear(world, m.x, m.z, 0.8, radius, prefer);
}
