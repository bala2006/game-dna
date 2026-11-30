// Deterministic village generation. Given a seed we lay out a grid of plots,
// drop houses into most of them, scatter trees in the open ground, park one
// car, place exactly six lanterns on walkable ground and choose far-apart
// spawn points for the player and the zombie. Everything is in metres at
// real-world scale.

import { createRng, parseSeed, randRange, shuffle, type Rng } from './rng';
import { circleHitsAnyHouse, pointInHouse } from './collision';
import type {
  Car,
  House,
  Layout,
  Lantern,
  PlayerStart,
  Tree,
  Vec2,
} from './types';

// Grid of plots. 4x4 plots gives a believable little village.
const GRID = 4;
const PLOT = 15; // metres, one plot cell (house + yard)
const STREET = 7; // metres, street/gap width between plots
const STEP = PLOT + STREET;

const LANTERN_COUNT = 6;
const TREE_COUNT = 16;

function villageBounds(): Layout['bounds'] {
  // Centre the grid on the origin with a street-wide margin all around.
  const span = GRID * STEP;
  const half = span / 2;
  return { minX: -half, maxX: half, minZ: -half, maxZ: half };
}

function plotCenter(i: number, j: number): Vec2 {
  const span = GRID * STEP;
  const half = span / 2;
  return {
    x: -half + STREET / 2 + PLOT / 2 + i * STEP,
    z: -half + STREET / 2 + PLOT / 2 + j * STEP,
  };
}

function buildHouses(rng: Rng): House[] {
  const houses: House[] = [];
  const plots: Array<{ i: number; j: number }> = [];
  for (let j = 0; j < GRID; j++) {
    for (let i = 0; i < GRID; i++) plots.push({ i, j });
  }
  shuffle(rng, plots);
  // Leave a few plots empty as little squares / yards.
  const houseCount = GRID * GRID - 4;
  for (let k = 0; k < houseCount; k++) {
    const { i, j } = plots[k];
    const c = plotCenter(i, j);
    const w = randRange(rng, 7, 10.5);
    const d = randRange(rng, 7, 10.5);
    // Face the street: either along the x or z axis.
    const rot = rng() < 0.5 ? 0 : Math.PI / 2;
    const storeys = rng() < 0.45 ? 2 : 1;
    const height = storeys === 2 ? randRange(rng, 5.5, 6.5) : randRange(rng, 3, 3.8);
    // Small jitter inside the plot so the rows are not perfectly rigid.
    const jx = randRange(rng, -1.2, 1.2);
    const jz = randRange(rng, -1.2, 1.2);
    houses.push({
      x: c.x + jx,
      z: c.z + jz,
      w,
      d,
      rot,
      height,
      storeys,
      kind: Math.floor(rng() * 3),
    });
  }
  return houses;
}

/** Rejection-sample a walkable point clear of every house and prior picks. */
function sampleOpenPoint(
  rng: Rng,
  houses: House[],
  bounds: Layout['bounds'],
  taken: Vec2[],
  minApart: number,
  clearance: number,
): Vec2 {
  const margin = 2;
  for (let attempt = 0; attempt < 400; attempt++) {
    const x = randRange(rng, bounds.minX + margin, bounds.maxX - margin);
    const z = randRange(rng, bounds.minZ + margin, bounds.maxZ - margin);
    if (circleHitsAnyHouse(x, z, clearance, houses)) continue;
    let ok = true;
    for (const t of taken) {
      const dx = t.x - x;
      const dz = t.z - z;
      if (dx * dx + dz * dz < minApart * minApart) {
        ok = false;
        break;
      }
    }
    if (ok) return { x, z };
  }
  // Deterministic fallback: scan street centres on a fine grid.
  for (let z = bounds.minZ + margin; z <= bounds.maxZ - margin; z += 1) {
    for (let x = bounds.minX + margin; x <= bounds.maxX - margin; x += 1) {
      if (circleHitsAnyHouse(x, z, clearance, houses)) continue;
      let ok = true;
      for (const t of taken) {
        const dx = t.x - x;
        const dz = t.z - z;
        if (dx * dx + dz * dz < minApart * minApart) {
          ok = false;
          break;
        }
      }
      if (ok) return { x, z };
    }
  }
  return { x: 0, z: 0 };
}

export function generateLayout(seedInput: string | null | undefined): Layout {
  const seed = parseSeed(seedInput);
  const rng = createRng(seedInput);
  const bounds = villageBounds();
  const houses = buildHouses(rng);

  // Lanterns: six walkable, well-separated points.
  const lanternPts: Vec2[] = [];
  const lanterns: Lantern[] = [];
  for (let k = 0; k < LANTERN_COUNT; k++) {
    const p = sampleOpenPoint(rng, houses, bounds, lanternPts, 10, 1.5);
    lanternPts.push(p);
    lanterns.push({ x: p.x, z: p.z });
  }

  // Player start: open ground away from lanterns a little.
  const playerPt = sampleOpenPoint(rng, houses, bounds, lanternPts, 4, 1.0);
  const playerStart: PlayerStart = {
    x: playerPt.x,
    z: playerPt.z,
    facing: randRange(rng, 0, Math.PI * 2),
  };

  // Zombie start: as far from the player as we can manage.
  const zombiePt = pickFarPoint(rng, houses, bounds, playerPt);

  // Trees: scattered in open ground, non-blocking decoration.
  const trees: Tree[] = [];
  const treeTaken: Vec2[] = [...lanternPts, playerPt, zombiePt];
  for (let k = 0; k < TREE_COUNT; k++) {
    const p = sampleOpenPoint(rng, houses, bounds, treeTaken, 3.5, 0.8);
    treeTaken.push(p);
    trees.push({ x: p.x, z: p.z, scale: randRange(rng, 0.8, 1.5), kind: Math.floor(rng() * 2) });
  }

  // Car: parked on open ground near the player's starting area.
  const carPt = sampleOpenPoint(rng, houses, bounds, treeTaken, 2, 1.6);
  const car: Car = {
    x: carPt.x,
    z: carPt.z,
    rot: randRange(rng, 0, Math.PI * 2),
    hue: rng(),
  };

  return {
    seed,
    houses,
    trees,
    lanterns,
    car,
    playerStart,
    zombieStart: zombiePt,
    bounds,
  };
}

/** Choose the farthest of several candidate open points from the player. */
function pickFarPoint(
  rng: Rng,
  houses: House[],
  bounds: Layout['bounds'],
  from: Vec2,
): Vec2 {
  let best: Vec2 = { x: from.x, z: from.z };
  let bestD = -1;
  for (let k = 0; k < 24; k++) {
    const p = sampleOpenPoint(rng, houses, bounds, [], 0, 1.0);
    const dx = p.x - from.x;
    const dz = p.z - from.z;
    const d = dx * dx + dz * dz;
    if (d > bestD) {
      bestD = d;
      best = p;
    }
  }
  return best;
}

/** True if a point sits inside any house footprint (with margin). */
export function pointBlocked(x: number, z: number, houses: House[], pad = 0): boolean {
  for (const h of houses) if (pointInHouse(x, z, h, pad)) return true;
  return false;
}
