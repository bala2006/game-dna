/**
 * The village as seeded data, in metres on the XZ plane (+y up, +z forward). No three.js here:
 * the simulation collides with, the zombie paths over, and the scenery draws from these records.
 */
import type { OrientedBox } from './kit/collision.js';
import { createGrid, findPath, flowField, losClear, setCost, type Cell, type Grid } from './kit/nav.js';
import { createRng, deriveSeed, normalizeSeed, type Rng } from './kit/random.js';
import { scatter } from './kit/world.js';
import { CAR_PRESETS } from './kit/vehicle.js';
import { CONTRACTS } from './contracts.js';
import { TUNING } from './tuning.js';

/** A house wall footprint: centre, width along local x, depth along local z, rotation about y as three.js `rotation.y`. The door is on the local +z face. */
export interface House {
  x: number;
  z: number;
  w: number;
  d: number;
  rot: number;
  storeys: 1 | 2;
  /** Door centre along the front wall, local x in metres. */
  door: number;
  /** Wall plaster and roof tile variants, 0..2. */
  wall: number;
  roof: number;
  /** Chimney position along the ridge, local x, or null. */
  chimney: number | null;
  /** One dim warm window: somebody left a candle burning. */
  candle: boolean;
}

export interface Car { x: number; z: number; rot: number; length: number; width: number; height: number; hue: number }
export interface Tree { x: number; z: number; trunk: number; height: number; kind: 'broadleaf' | 'conifer'; yaw: number; tint: number }
export interface Post { x: number; z: number }
export interface Circle { x: number; z: number; r: number }

export interface Layout {
  seed: number;
  /** How many generation attempts were rejected before this village (connectivity, spacing). */
  attempt: number;
  half: number;
  houses: House[];
  car: Car;
  well: Circle;
  trees: Tree[];
  /** Decorative forest beyond the fence; never collides. */
  borderTrees: Tree[];
  lanterns: Post[];
  playerSpawn: { x: number; z: number; facing: number };
  zombieSpawn: { x: number; z: number };
  /** Solid boxes for collision: houses first, then the car. */
  boxes: OrientedBox[];
  /** Solid circles for collision: well, tree trunks, lantern posts. */
  circles: Circle[];
  /** Walk grid for the zombie: obstacles dilated by its radius plus a margin. 0 = blocked. */
  nav: Grid;
  /** Sight grid: houses and the car block sight, trees do not. */
  sight: Grid;
  /** Trodden-earth street cells, for the ground texture. */
  streets: Uint8Array;
}

export const NAV_CELL = CONTRACTS.spatial.scales.navCell;
export const LANTERN_POST_RADIUS = 0.14;

/** Parses `?seed=`: an integer is used as is, any other text is hashed. Missing gives the default village. */
export function parseSeed(value: string | null | undefined, fallback = 7): number {
  if (value === null || value === undefined || value.trim() === '') return fallback;
  const t = value.trim();
  if (/^-?\d+$/.test(t)) return normalizeSeed(Number(t));
  return deriveSeed(0, t);
}

// ---------------------------------------------------------------- geometry helpers

/** Local coordinates of a world point in a box's frame (three.js rotation.y convention). */
export function toLocal(b: OrientedBox, x: number, z: number): { lx: number; lz: number } {
  const c = Math.cos(b.yaw), s = Math.sin(b.yaw), dx = x - b.x, dz = z - b.z;
  return { lx: dx * c - dz * s, lz: dx * s + dz * c };
}

/** World point from a box-local point. */
export function toWorld(b: { x: number; z: number; yaw: number }, lx: number, lz: number): { x: number; z: number } {
  const c = Math.cos(b.yaw), s = Math.sin(b.yaw);
  return { x: b.x + lx * c + lz * s, z: b.z - lx * s + lz * c };
}

/** Distance from a point to a box's outline, 0 inside. */
export function distanceToBox(b: OrientedBox, x: number, z: number): number {
  const { lx, lz } = toLocal(b, x, z);
  return Math.hypot(Math.max(0, Math.abs(lx) - b.hx), Math.max(0, Math.abs(lz) - b.hz));
}

/** Strictly inside the footprint. */
export function insideBox(b: OrientedBox, x: number, z: number, pad = 0): boolean {
  const { lx, lz } = toLocal(b, x, z);
  return Math.abs(lx) < b.hx + pad && Math.abs(lz) < b.hz + pad;
}

/** Separating-axis test for two turned rectangles, each grown by `pad` on every side. */
export function boxesOverlap(a: OrientedBox, b: OrientedBox, pad = 0): boolean {
  const axes = [a.yaw, b.yaw].flatMap((yaw) => [[Math.cos(yaw), -Math.sin(yaw)], [Math.sin(yaw), Math.cos(yaw)]] as const);
  const dx = b.x - a.x, dz = b.z - a.z;
  for (const [ax, az] of axes) {
    const extent = (r: OrientedBox) => {
      const c = Math.cos(r.yaw), s = Math.sin(r.yaw);
      // r's local x axis is (c, -s), local z is (s, c) in world space.
      return (r.hx + pad) * Math.abs(c * ax - s * az) + (r.hz + pad) * Math.abs(s * ax + c * az);
    };
    if (Math.abs(dx * ax + dz * az) >= extent(a) + extent(b)) return false;
  }
  return true;
}

const houseBox = (h: Pick<House, 'x' | 'z' | 'w' | 'd' | 'rot'>): OrientedBox => ({ x: h.x, z: h.z, hx: h.w / 2, hz: h.d / 2, yaw: h.rot });
const carBox = (c: Car): OrientedBox => ({ x: c.x, z: c.z, hx: c.width / 2, hz: c.length / 2, yaw: c.rot });

/** Door point just outside a house's front wall. */
export function doorStep(h: House, out = 1.2): { x: number; z: number } {
  return toWorld({ x: h.x, z: h.z, yaw: h.rot }, h.door, h.d / 2 + out);
}

// ---------------------------------------------------------------- grids

export function gridSize(half: number): number {
  return Math.ceil((2 * half) / NAV_CELL);
}

export function cellOf(half: number, x: number, z: number): Cell {
  const n = gridSize(half);
  return {
    x: Math.min(n - 1, Math.max(0, Math.floor((x + half) / NAV_CELL))),
    y: Math.min(n - 1, Math.max(0, Math.floor((z + half) / NAV_CELL))),
  };
}

export function cellCenter(half: number, c: Cell): { x: number; z: number } {
  return { x: -half + (c.x + 0.5) * NAV_CELL, z: -half + (c.y + 0.5) * NAV_CELL };
}

/** Clearance from the nearest solid obstacle (boxes and circles), negative inside a circle. */
function clearance(boxes: readonly OrientedBox[], circles: readonly Circle[], x: number, z: number): number {
  let best = Infinity;
  for (const b of boxes) best = Math.min(best, distanceToBox(b, x, z));
  for (const c of circles) best = Math.min(best, Math.hypot(x - c.x, z - c.z) - c.r);
  return best;
}

/** Rasterizes obstacles dilated by `inflate` into blocked cells, visiting only the cells near each obstacle. */
function buildGrid(half: number, boxes: readonly OrientedBox[], circles: readonly Circle[], inflate: number): Grid {
  const n = gridSize(half), grid = createGrid(n, n, 1);
  const block = (x0: number, z0: number, x1: number, z1: number, solid: (x: number, z: number) => boolean) => {
    const a = cellOf(half, x0, z0), b = cellOf(half, x1, z1);
    for (let cy = a.y; cy <= b.y; cy++) for (let cx = a.x; cx <= b.x; cx++) {
      const p = cellCenter(half, { x: cx, y: cy });
      if (solid(p.x, p.z)) setCost(grid, cx, cy, 0);
    }
  };
  for (let cy = 0; cy < n; cy++) for (let cx = 0; cx < n; cx++) {
    const p = cellCenter(half, { x: cx, y: cy });
    if (Math.abs(p.x) > half - inflate || Math.abs(p.z) > half - inflate) setCost(grid, cx, cy, 0);
  }
  for (const b of boxes) {
    const r = Math.hypot(b.hx, b.hz) + inflate;
    block(b.x - r, b.z - r, b.x + r, b.z + r, (x, z) => distanceToBox(b, x, z) <= inflate);
  }
  for (const c of circles) {
    const r = c.r + inflate;
    block(c.x - r, c.z - r, c.x + r, c.z + r, (x, z) => Math.hypot(x - c.x, z - c.z) <= r);
  }
  return grid;
}

/** Nearest walkable cell to `c` by ring search, or null. */
export function nearestOpen(grid: Grid, c: Cell, maxRing = 8): Cell | null {
  const open = (x: number, y: number) => x >= 0 && y >= 0 && x < grid.width && y < grid.height && (grid.cost[y * grid.width + x] ?? 0) > 0;
  if (open(c.x, c.y)) return c;
  for (let r = 1; r <= maxRing; r++) {
    let best: Cell | null = null, bestD = Infinity;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r || !open(c.x + dx, c.y + dy)) continue;
      const d = dx * dx + dy * dy;
      if (d < bestD) { bestD = d; best = { x: c.x + dx, y: c.y + dy }; }
    }
    if (best) return best;
  }
  return null;
}

// ---------------------------------------------------------------- generation

function placeHouses(rng: Rng, half: number): House[] {
  const W = TUNING.world, houses: House[] = [];
  const count = rng.int(W.houseCount.min, W.houseCount.max);
  for (let tries = 0; tries < 900 && houses.length < count; tries++) {
    const w = rng.range(W.houseWidth[0], W.houseWidth[1]), d = rng.range(W.houseDepth[0], W.houseDepth[1]);
    const x = rng.range(-half + 5, half - 5), z = rng.range(-half + 5, half - 5);
    // Fronts face the plaza, loosely, the way a village grows around its well.
    const rot = Math.atan2(-x, -z) + rng.range(-0.3, 0.3);
    const box = houseBox({ x, z, w, d, rot });
    const reach = Math.hypot(w, d) / 2;
    if (Math.abs(x) + reach > half - 4.5 || Math.abs(z) + reach > half - 4.5) continue;
    if (distanceToBox(box, 0, 0) < W.plazaRadius + 1) continue;
    if (houses.some((h) => boxesOverlap(houseBox(h), box, W.streetGap / 2))) continue;
    // Keep each door step out of other houses' walls.
    const storeys: 1 | 2 = rng.bool(0.35) ? 2 : 1;
    const door = rng.range(-w / 2 + 1.3, w / 2 - 1.3);
    const house: House = {
      x, z, w, d, rot, storeys, door,
      wall: rng.int(0, 2), roof: rng.int(0, 2),
      chimney: rng.bool(0.7) ? rng.range(-w / 2 + 1, w / 2 - 1) : null,
      candle: rng.bool(0.2),
    };
    const step = doorStep(house, 2.2);
    if (houses.some((h) => insideBox(houseBox(h), step.x, step.z, 0.6))) continue;
    houses.push(house);
  }
  return houses;
}

function placeCar(rng: Rng, half: number, houses: readonly House[]): Car {
  const spec = CAR_PRESETS.hatch, hue = rng.range(0, 360);
  const make = (x: number, z: number, rot: number): Car => ({ x, z, rot, length: spec.length, width: spec.width, height: spec.height, hue });
  const ok = (c: Car) => {
    const b = carBox(c), reach = c.length / 2 + 0.5;
    if (Math.abs(c.x) + reach > half - 3 || Math.abs(c.z) + reach > half - 3) return false;
    if (Math.hypot(c.x - TUNING.player.spawn.x, c.z - TUNING.player.spawn.z) < 9) return false;
    if (distanceToBox(b, 0, 0) < TUNING.world.wellRadius + 3) return false;
    return !houses.some((h) => boxesOverlap(houseBox(h), b, 1.15));
  };
  // Parked along a side wall of a house, as people do, with a street-width gap.
  for (let tries = 0; tries < 200; tries++) {
    const h = rng.pick(houses), side = rng.bool() ? 1 : -1;
    const p = toWorld({ x: h.x, z: h.z, yaw: h.rot }, side * (h.w / 2 + 2.5 + spec.width / 2), rng.range(-h.d / 2 + 1.5, h.d / 2 - 1.5));
    const c = make(p.x, p.z, h.rot + (rng.bool() ? 0 : Math.PI));
    if (ok(c)) return c;
  }
  for (let tries = 0; tries < 400; tries++) {
    const c = make(rng.range(-half + 6, half - 6), rng.range(-half + 6, half - 6), rng.range(-Math.PI, Math.PI));
    if (ok(c)) return c;
  }
  return make(half - 8, half - 8, 0.4);
}

function placeLanterns(rng: Rng, half: number, boxes: readonly OrientedBox[], well: Circle, sight: Grid, reach: Float64Array): Post[] {
  const W = TUNING.world, spawn = TUNING.player.spawn, posts: Post[] = [];
  const reachable = (x: number, z: number) => {
    const c = cellOf(half, x, z);
    return Number.isFinite(reach[c.y * gridSize(half) + c.x] ?? Infinity);
  };
  const fits = (x: number, z: number) =>
    reachable(x, z) &&
    clearance(boxes, [well], x, z) >= W.lanternClearance &&
    Math.abs(x) < half - 3 && Math.abs(z) < half - 3 &&
    posts.every((p) => Math.hypot(p.x - x, p.z - z) >= W.lanternSpacing);
  // The first lantern stands in view of the spawn: a first success inside the first minute.
  for (let tries = 0; tries < 400 && posts.length === 0; tries++) {
    const r = rng.range(W.firstLanternDistance[0], W.firstLanternDistance[1]), a = rng.range(-1.1, 1.1);
    const x = spawn.x + Math.sin(a) * r, z = spawn.z + Math.cos(a) * r;
    if (fits(x, z) && losClear(sight, cellOf(half, spawn.x, spawn.z), cellOf(half, x, z))) posts.push({ x, z });
  }
  for (let tries = 0; tries < 3000 && posts.length < W.lanternCount; tries++) {
    const x = rng.range(-half + 3, half - 3), z = rng.range(-half + 3, half - 3);
    if (Math.hypot(x - spawn.x, z - spawn.z) < 12) continue;
    if (fits(x, z)) posts.push({ x, z });
  }
  return posts;
}

function placeTrees(rng: Rng, half: number, houses: readonly House[], car: Car, lanterns: readonly Post[]): Tree[] {
  const W = TUNING.world, spawn = TUNING.player.spawn;
  const hb = houses.map(houseBox), cb = carBox(car), doors = houses.map((h) => doorStep(h, 1.5));
  const points = scatter({
    rng, count: W.treeCount, spacing: W.treeSpacing, bounds: [-half + 2.5, -half + 2.5, half - 2.5, half - 2.5],
    accept: (x, z) =>
      Math.hypot(x, z) > W.plazaRadius + 2 &&
      Math.hypot(x - spawn.x, z - spawn.z) > 5 &&
      hb.every((b) => distanceToBox(b, x, z) > W.treeClearOfHouses + 1.2) &&
      distanceToBox(cb, x, z) > 2.6 &&
      doors.every((p) => Math.hypot(p.x - x, p.z - z) > 3) &&
      lanterns.every((p) => Math.hypot(p.x - x, p.z - z) > 3.2),
  });
  return points.map((p) => makeTree(rng, p.x, p.z));
}

function makeTree(rng: Rng, x: number, z: number): Tree {
  const conifer = rng.bool(0.4);
  return {
    x, z, kind: conifer ? 'conifer' : 'broadleaf',
    trunk: conifer ? rng.range(0.16, 0.24) : rng.range(0.2, 0.32),
    height: conifer ? rng.range(9, 13.5) : rng.range(7, 11.5),
    yaw: rng.range(0, Math.PI * 2),
    tint: rng.range(0, 1),
  };
}

function placeBorder(rng: Rng, half: number): Tree[] {
  const inBand = (x: number, z: number) => { const m = Math.max(Math.abs(x), Math.abs(z)); return m > half + 2.5 && m < half + 16; };
  return scatter({ rng, count: 190, spacing: 4.2, bounds: [-half - 16, -half - 16, half + 16, half + 16], accept: inBand, maxTries: 9000 })
    .map((p) => makeTree(rng, p.x, p.z));
}

function pickZombieSpawn(rng: Rng, half: number, nav: Grid, sight: Grid, reach: Float64Array): { x: number; z: number } {
  const spawn = TUNING.player.spawn, from = cellOf(half, spawn.x, spawn.z), n = gridSize(half);
  let best: { x: number; z: number } | null = null, bestScore = -Infinity;
  for (let i = 0; i < 160; i++) {
    const x = rng.range(-half + 3, half - 3), z = rng.range(-half + 3, half - 3), c = cellOf(half, x, z);
    if ((nav.cost[c.y * n + c.x] ?? 0) === 0 || !Number.isFinite(reach[c.y * n + c.x] ?? Infinity)) continue;
    const p = cellCenter(half, c), dist = Math.hypot(p.x - spawn.x, p.z - spawn.z);
    if (dist < TUNING.zombie.minSpawnDistance) continue;
    const hidden = !losClear(sight, from, c);
    const score = (hidden ? 100 : 0) + Math.min(dist, 45);
    if (score > bestScore) { bestScore = score; best = p; }
  }
  return best ?? { x: half - 4, z: half - 4 };
}

/** Marks the cells along walking routes from every door and lantern to the plaza. */
function traceStreets(half: number, nav: Grid, houses: readonly House[], lanterns: readonly Post[]): Uint8Array {
  const n = gridSize(half), streets = new Uint8Array(n * n), hub = nearestOpen(nav, cellOf(half, 0, -3.5));
  if (!hub) return streets;
  const goals = [...houses.map((h) => doorStep(h, 1.0)), ...lanterns];
  for (const g of goals) {
    const start = nearestOpen(nav, cellOf(half, g.x, g.z));
    if (!start) continue;
    const path = findPath(nav, start, hub, { maxExpansions: 20000 });
    for (const c of path?.cells ?? []) streets[c.y * n + c.x] = 1;
  }
  return streets;
}

/** Builds the village for a seed. Deterministic: the same seed always gives the same layout. */
export function generateLayout(seed: number): Layout {
  const half = TUNING.world.half;
  const s = normalizeSeed(seed);
  let last: Layout | null = null;
  for (let attempt = 0; attempt < TUNING.world.attempts; attempt++) {
    const stream = (label: string) => createRng(deriveSeed(s, `${label}:${attempt}`));
    const houses = placeHouses(stream('houses'), half);
    if (houses.length < TUNING.world.houseCount.min - 2) continue;
    const car = placeCar(stream('car'), half, houses);
    const well: Circle = { x: 0, z: 0, r: TUNING.world.wellRadius };
    const boxes = [...houses.map(houseBox), carBox(car)];
    const inflate = TUNING.zombie.radius + TUNING.zombie.navMargin;
    const sight = buildGrid(half, boxes, [], 0.2);
    const spawn = TUNING.player.spawn;
    const nav0 = buildGrid(half, boxes, [well], inflate);
    const spawnCell = nearestOpen(nav0, cellOf(half, spawn.x, spawn.z));
    if (!spawnCell) continue;
    const reach0 = flowField(nav0, spawnCell).distance;
    const lanterns = placeLanterns(stream('lanterns'), half, boxes, well, sight, reach0);
    if (lanterns.length < TUNING.world.lanternCount) continue;
    const trees = placeTrees(stream('trees'), half, houses, car, lanterns);
    const circles: Circle[] = [well, ...trees.map((t) => ({ x: t.x, z: t.z, r: t.trunk })), ...lanterns.map((p) => ({ x: p.x, z: p.z, r: LANTERN_POST_RADIUS }))];
    const nav = buildGrid(half, boxes, circles, inflate);
    const start = nearestOpen(nav, cellOf(half, spawn.x, spawn.z));
    if (!start) continue;
    const reach = flowField(nav, start).distance, n = gridSize(half);
    const lanternReachable = lanterns.every((p) => {
      const c = nearestOpen(nav, cellOf(half, p.x, p.z), 4);
      return c !== null && Number.isFinite(reach[c.y * n + c.x] ?? Infinity);
    });
    const zombieSpawn = pickZombieSpawn(stream('zombie'), half, nav, sight, reach);
    const first = lanterns[0] as Post;
    const layout: Layout = {
      seed: s, attempt, half, houses, car, well, trees, borderTrees: placeBorder(stream('border'), half), lanterns,
      playerSpawn: { x: spawn.x, z: spawn.z, facing: Math.atan2(first.x - spawn.x, first.z - spawn.z) },
      zombieSpawn, boxes, circles, nav, sight, streets: traceStreets(half, nav, houses, lanterns),
    };
    last = layout;
    if (lanternReachable && Math.hypot(zombieSpawn.x - spawn.x, zombieSpawn.z - spawn.z) >= TUNING.zombie.minSpawnDistance) return layout;
  }
  if (!last) throw new Error(`no village fits seed ${seed}`);
  return last;
}
