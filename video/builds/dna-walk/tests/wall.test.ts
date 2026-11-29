import { describe, expect, it } from 'vitest';
import { SCALES } from '../src/contracts.js';
import { createRng } from '../src/kit/random.js';
import { boxToWorld, buildLayout, worldToBox, type Layout } from '../src/layout.js';
import { TrailSim } from '../src/sim.js';
import { run, SEEDS, walkTo } from './helpers.js';

const R = SCALES.playerRadius;

/** Barn-local position of the player. */
const local = (layout: Layout, sim: TrailSim) => worldToBox(layout.barn.building, sim.body.x, sim.body.z);

describe('SOLID-01: the barn wall blocks the walker except at its 0.9 m doorway', () => {
  it('has one 0.9 m gap in the front wall and closed back and side walls', () => {
    for (const seed of SEEDS) {
      const { barn } = buildLayout(seed);
      const b = barn.building, walls = barn.walls.map((w) => ({ ...w, l: worldToBox(b, w.x, w.z) }));
      expect(walls).toHaveLength(5);
      const front = walls.filter((w) => Math.abs(w.l.z - (b.hz - SCALES.wallThickness / 2)) < 1e-9).sort((p, q) => p.l.x - q.l.x);
      expect(front).toHaveLength(2);
      const gap = (front[1]!.l.x - front[1]!.hx) - (front[0]!.l.x + front[0]!.hx);
      expect(gap).toBeCloseTo(0.9, 9);
      expect(barn.door.width).toBe(0.9);
      // The two front segments reach the corners, so the doorway is the only opening.
      expect(front[0]!.l.x - front[0]!.hx).toBeCloseTo(-b.hx, 9);
      expect(front[1]!.l.x + front[1]!.hx).toBeCloseTo(b.hx, 9);
      for (const w of walls) expect(w.yaw).toBe(b.yaw);
    }
  });

  it('stops a walker running at the back wall, the side walls and the front wall beside the door', () => {
    for (const seed of SEEDS) {
      const layout = buildLayout(seed);
      const b = layout.barn.building;
      const starts = [
        { from: { x: -1, z: -b.hz - 2.5 }, to: { x: -1, z: 0 } },
        { from: { x: -b.hx - 2.5, z: 0 }, to: { x: 0, z: 0 } },
        { from: { x: b.hx + 2.5, z: -0.5 }, to: { x: 0, z: -0.5 } },
        { from: { x: -2, z: b.hz + 2.5 }, to: { x: -2, z: 0 } },
      ];
      for (const { from, to } of starts) {
        const sim = new TrailSim(layout);
        const p = boxToWorld(b, from.x, from.z), target = boxToWorld(b, to.x, to.z);
        if (sim.collider.penetration(p.x, p.z, R) > 0) continue; // a tree stands there on this seed
        sim.place(p.x, p.z);
        run(sim, 1, () => ({ start: true }));
        let worst = 0;
        walkTo(sim, target, { maxTicks: 300, sprint: true, onTick: () => { worst = Math.max(worst, sim.collider.penetration(sim.body.x, sim.body.z, R)); } });
        const l = local(layout, sim);
        const inside = Math.abs(l.x) < b.hx && Math.abs(l.z) < b.hz;
        expect(inside).toBe(false);
        expect(worst).toBeLessThan(1e-6);
      }
    }
  });

  it('lets the walker through the doorway into the barn and back out', () => {
    for (const seed of SEEDS) {
      const layout = buildLayout(seed);
      const { door, building: b } = layout.barn;
      const sim = new TrailSim(layout);
      sim.place(door.x + door.nx * 3, door.z + door.nz * 3);
      run(sim, 1, () => ({ start: true }));
      let worst = 0;
      const check = () => { worst = Math.max(worst, sim.collider.penetration(sim.body.x, sim.body.z, R)); };
      expect(walkTo(sim, { x: door.x - door.nx * 2, z: door.z - door.nz * 2 }, { arrive: 0.2, onTick: check })).toBe(true);
      const l = local(layout, sim);
      expect(Math.abs(l.x)).toBeLessThan(b.hx - SCALES.wallThickness);
      expect(Math.abs(l.z)).toBeLessThan(b.hz - SCALES.wallThickness);
      expect(walkTo(sim, { x: door.x + door.nx * 2, z: door.z + door.nz * 2 }, { arrive: 0.2, onTick: check })).toBe(true);
      expect(worst).toBeLessThan(1e-6);
    }
  });

  it('the doorway line is clear for bodies up to 0.9 m wide and blocked for wider ones', () => {
    for (const seed of SEEDS) {
      const layout = buildLayout(seed);
      const sim = new TrailSim(layout);
      const { door } = layout.barn;
      /** Deepest overlap of a circle swept along the door's center line, from 1.5 m outside to 1.5 m inside. */
      const sweep = (radius: number) => {
        let worst = 0;
        for (let d = 1.5; d >= -1.5; d -= 0.01) worst = Math.max(worst, sim.collider.penetration(door.x + door.nx * d, door.z + door.nz * d, radius));
        return worst;
      };
      expect(sweep(R)).toBeLessThanOrEqual(0);
      expect(sweep(0.449)).toBeLessThanOrEqual(0);
      expect(sweep(0.451)).toBeGreaterThan(0);
    }
  });

  it('under random input the walker never ends a tick inside a wall, the car or a trunk', () => {
    for (const seed of [1, 42, 2024]) {
      const layout = buildLayout(seed);
      const rng = createRng(seed);
      const { door, building: b } = layout.barn;
      const inBarn = boxToWorld(b, 0, 0);
      const starts = [layout.spawn, { x: door.x + door.nx * 1.2, z: door.z + door.nz * 1.2 }, inBarn, { x: layout.car.x + 2, z: layout.car.z }];
      for (const s of starts) {
        const sim = new TrailSim(layout);
        if (sim.collider.penetration(s.x, s.z, R) > 0) continue;
        sim.place(s.x, s.z);
        run(sim, 1, () => ({ start: true }));
        let input = { moveX: 0, moveY: 0, sprint: false, cameraYaw: 0 }, hold = 0;
        for (let t = 0; t < 1500; t++) {
          if (hold-- <= 0) {
            input = { moveX: rng.range(-1, 1), moveY: rng.range(-1, 1), sprint: rng.bool(), cameraYaw: rng.range(-Math.PI, Math.PI) };
            hold = rng.int(0, 40);
          }
          sim.step({ ...input, jump: rng.bool(0.03), interact: rng.bool(0.02), camera: rng.bool(0.005), pause: false, forcePause: false, resume: false, reset: false, start: false });
          expect(sim.collider.penetration(sim.body.x, sim.body.z, R)).toBeLessThan(1e-6);
          expect(Math.hypot(sim.body.x, sim.body.z)).toBeLessThanOrEqual(layout.boundsRadius + 1e-9);
        }
      }
    }
  });
});
