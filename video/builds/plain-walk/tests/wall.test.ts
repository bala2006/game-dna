import { describe, expect, it } from 'vitest';
import { toLocal } from '../src/sim/collision';
import { Game } from '../src/sim/game';
import { emptyFrame } from '../src/sim/input';
import { createPlayer, PLAYER, stepPlayer } from '../src/sim/player';
import {
  buildingWalls,
  DOOR_WIDTH,
  doorGap,
  generateWorld,
  PhysicsWorld,
  wallColliders,
  World,
} from '../src/sim/world';

/** Flat test world containing one 5 x 4 m house at the origin, door on the +z wall at local x = 0. */
function flatHouse(rot = 0): PhysicsWorld {
  const walls = buildingWalls(5, 4, true, 0);
  return { groundHeight: () => 0, colliders: wallColliders({ x: 0, z: 0, rot, walls }), limit: 100 };
}

/** Walk straight along `yaw` for `seconds` at 60 fps. */
function walk(world: PhysicsWorld, x: number, z: number, yaw: number, seconds: number, run = false) {
  const p = createPlayer(world, x, z, yaw);
  const f = emptyFrame();
  f.moveY = 1;
  f.run = run;
  for (let i = 0; i < seconds * 60; i++) stepPlayer(p, f, 1 / 60, world);
  return p;
}

describe('wall with a doorway', () => {
  it('the doorway is 0.9 m wide and wider than the player', () => {
    const walls = buildingWalls(5, 4, true, 0);
    expect(DOOR_WIDTH).toBe(0.9);
    expect(doorGap(walls)).toBeCloseTo(0.9, 9);
    expect(PLAYER.radius * 2).toBeLessThan(0.9);
  });

  it('walking through the doorway gets the player inside', () => {
    const w = flatHouse();
    // Start 3 m in front of the door, facing -z (into the house).
    const p = walk(w, 0, 5, Math.PI, 4);
    expect(p.z).toBeLessThan(1.5); // past the front wall (outer face at z = 2)
    expect(Math.abs(p.x)).toBeLessThan(2.5);
  });

  it('walking into the solid part of the same wall is blocked', () => {
    const w = flatHouse();
    for (const x of [-1.5, -0.9, 0.9, 1.5]) {
      const p = walk(w, x, 5, Math.PI, 4, true);
      expect(p.z).toBeGreaterThanOrEqual(2 + PLAYER.radius - 1e-6);
    }
  });

  it('the back and side walls have no opening', () => {
    const w = flatHouse();
    expect(walk(w, 0, -5, 0, 4, true).z).toBeLessThanOrEqual(-2 - PLAYER.radius + 1e-6);
    expect(walk(w, -6, 0, Math.PI / 2, 4, true).x).toBeLessThanOrEqual(-2.5 - PLAYER.radius + 1e-6);
    expect(walk(w, 6, 0, -Math.PI / 2, 4, true).x).toBeGreaterThanOrEqual(2.5 + PLAYER.radius - 1e-6);
  });

  it('works for a rotated house too', () => {
    const rot = 0.7;
    const w = flatHouse(rot);
    // Door outward normal in world = local +z rotated.
    const nx = Math.sin(rot);
    const nz = Math.cos(rot);
    const yawIn = Math.atan2(-nx, -nz);
    const p = walk(w, nx * 5, nz * 5, yawIn, 4);
    expect(toLocal(p.x, p.z, rot).z).toBeLessThan(1.5);
    // Offset 1.4 m sideways along the wall: blocked.
    const sx = Math.cos(rot) * 1.4;
    const sz = -Math.sin(rot) * 1.4;
    const q = walk(w, nx * 5 + sx, nz * 5 + sz, yawIn, 4, true);
    expect(toLocal(q.x, q.z, rot).z).toBeGreaterThanOrEqual(2 + PLAYER.radius - 1e-6);
  });

  describe.each(['meadow', 'alpha', '42', 'trail-walk'])('generated world, seed %s', (seed) => {
    const world: World = generateWorld(seed);

    it('has exactly one house with a 0.9 m doorway', () => {
      const hollow = world.buildings.filter((b) => b.hollow);
      expect(hollow).toHaveLength(1);
      expect(world.doorway.width).toBeCloseTo(0.9, 9);
    });

    it('the player can walk in through the doorway and collect the indoor marker', () => {
      const d = world.doorway;
      const yawIn = Math.atan2(-d.nx, -d.nz);
      const p = walk(world, d.x + d.nx * 2.5, d.z + d.nz * 2.5, yawIn, 3);
      const b = world.buildings[d.building];
      const local = toLocal(p.x - b.x, p.z - b.z, b.rot);
      expect(local.z).toBeLessThan(b.d / 2 - 0.5);
      expect(Math.abs(local.x)).toBeLessThan(b.w / 2);

      const g = new Game(world.markers);
      const indoor = world.markers.findIndex((m) => m.indoor);
      expect(indoor).toBeGreaterThanOrEqual(0);
      // Keep walking towards the marker, then press interact.
      const m = world.markers[indoor];
      const f = emptyFrame();
      for (let i = 0; i < 240; i++) {
        p.yaw = Math.atan2(m.x - p.x, m.z - p.z);
        f.moveY = Math.hypot(m.x - p.x, m.z - p.z) > 0.6 ? 1 : 0;
        stepPlayer(p, f, 1 / 60, world);
      }
      expect(g.interact(p.x, p.y, p.z)).toBe(indoor);
    });

    it('the wall beside the doorway blocks the player', () => {
      const d = world.doorway;
      const b = world.buildings[d.building];
      const yawIn = Math.atan2(-d.nx, -d.nz);
      // Along-wall direction (local +x in world).
      const ax = Math.cos(b.rot);
      const az = -Math.sin(b.rot);
      const off = d.width / 2 + 0.75;
      for (const s of [-1, 1]) {
        const p = walk(world, d.x + d.nx * 2.5 + ax * off * s, d.z + d.nz * 2.5 + az * off * s, yawIn, 3, true);
        const local = toLocal(p.x - b.x, p.z - b.z, b.rot);
        expect(local.z).toBeGreaterThanOrEqual(b.d / 2 + PLAYER.radius - 1e-6);
      }
    });

    it('trees and the car are solid', () => {
      const tree = world.trees[0];
      const p = walk(world, tree.x, tree.z - 3, 0, 3, true);
      expect(Math.hypot(p.x - tree.x, p.z - tree.z)).toBeGreaterThanOrEqual(tree.r + PLAYER.radius - 1e-6);
      const car = world.car;
      const nx = Math.cos(car.rot);
      const nz = -Math.sin(car.rot);
      const q = walk(world, car.x + nx * 3, car.z + nz * 3, Math.atan2(-nx, -nz), 3, true);
      const local = toLocal(q.x - car.x, q.z - car.z, car.rot);
      expect(Math.abs(local.x) >= car.hx + PLAYER.radius - 1e-6 || Math.abs(local.z) >= car.hz).toBe(true);
    });
  });
});
