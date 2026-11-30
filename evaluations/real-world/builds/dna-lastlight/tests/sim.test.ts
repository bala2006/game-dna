import { describe, expect, it } from 'vitest';
import { ticksFor } from '../src/kit/contracts.js';
import { CONTRACTS, DT } from '../src/contracts.js';
import { distanceToBox, toWorld } from '../src/layout.js';
import { Sim } from '../src/sim.js';
import { TUNING } from '../src/tuning.js';
import { zombieSpeeds } from '../src/zombie.js';
import { SEEDS, input, insideAnyBox, layoutFor, newSim, press, run, testRng } from './helpers.js';

const ROOT_TICKS = ticksFor(CONTRACTS, TUNING.use.rootSeconds * 1000);

/** An open spot: far from every obstacle, inside the fence. */
function openSpot(sim: Sim, rnd: () => number, clear = 4): { x: number; z: number } {
  const l = sim.layout;
  for (;;) {
    const x = (rnd() * 2 - 1) * (l.half - 6), z = (rnd() * 2 - 1) * (l.half - 6);
    if (l.boxes.every((b) => distanceToBox(b, x, z) > clear) && l.circles.every((c) => Math.hypot(c.x - x, c.z - z) > c.r + clear)) return { x, z };
  }
}

describe('movement', () => {
  it.each([0, 0.9, -2.2, Math.PI])('walks along the camera yaw %f at jog speed', (yaw) => {
    const sim = newSim(1, { zombiePaused: true }), spot = openSpot(sim, testRng(3), 8);
    sim.placePlayer(spot.x, spot.z, yaw);
    expect(sim.state()).toMatchObject({ x: spot.x, z: spot.z, y: 0, grounded: true });
    run(sim, 60, { moveY: 1, cameraYaw: yaw });
    const s = sim.state(), dx = s.x - spot.x, dz = s.z - spot.z;
    expect(Math.atan2(dx, dz) - yaw).toBeCloseTo(0, 5);
    // Accelerates in 0.2 s, then holds 3.6 m/s: about 3.24 m in the first second.
    expect(Math.hypot(dx, dz)).toBeGreaterThan(3.1);
    expect(Math.hypot(dx, dz)).toBeLessThan(3.6);
    expect(Math.abs(Math.atan2(Math.sin(sim.player.facing - yaw), Math.cos(sim.player.facing - yaw)))).toBeLessThan(1e-6);
  });

  it('strafes to the camera right with D', () => {
    const sim = newSim(1, { zombiePaused: true }), spot = openSpot(sim, testRng(4), 8);
    sim.placePlayer(spot.x, spot.z, 0);
    run(sim, 30, { moveX: 1, cameraYaw: 0 });
    // Camera looks along +z, so its right is -x.
    expect(sim.state().x).toBeLessThan(spot.x - 1);
    expect(sim.state().z).toBeCloseTo(spot.z, 3);
  });

  it('jumps once, rises about half a metre and lands grounded', () => {
    const sim = newSim(2, { zombiePaused: true }), spot = openSpot(sim, testRng(5));
    sim.placePlayer(spot.x, spot.z, 0);
    sim.events.drain();
    press(sim, 'jump');
    expect(sim.state().grounded).toBe(false);
    let apex = 0;
    for (let t = 0; t < 80; t++) {
      sim.step(input({ jump: t < 20 && t % 3 === 0 })); // mashing in the air must not jump again
      apex = Math.max(apex, sim.state().y);
    }
    const s = sim.state();
    expect(s.grounded).toBe(true);
    expect(s.y).toBe(0);
    expect(apex).toBeGreaterThan(0.5);
    expect(apex).toBeLessThan(0.6);
    expect(sim.events.drain().map((e) => e.type)).toEqual(['jump', 'land']);
  });
});

describe('SOLID-01 nobody walks through houses', () => {
  it.each(SEEDS.slice(0, 5))('seed %i: the player pushed into every house wall stays outside it', (seed) => {
    const sim = newSim(seed, { zombiePaused: true }), l = sim.layout;
    l.houses.forEach((h, i) => {
      for (const [lx, lz, yawOff] of [[0, h.d / 2 + 1, Math.PI], [h.w / 2 + 1, 0, -Math.PI / 2], [0, -h.d / 2 - 1, 0], [-h.w / 2 - 1, 0, Math.PI / 2]] as const) {
        const p = toWorld({ x: h.x, z: h.z, yaw: h.rot }, lx, lz), toward = h.rot + yawOff;
        sim.placePlayer(p.x, p.z, toward);
        run(sim, 120, { moveY: 1, cameraYaw: toward }, () => {
          const s = sim.state();
          expect(insideAnyBox(l, s.x, s.z)).toBe(-1);
          expect(distanceToBox(l.boxes[i]!, s.x, s.z)).toBeGreaterThan(TUNING.player.radius - 1e-6);
        });
      }
    });
  });

  it('random walks never end a tick inside a house or the car', () => {
    const rnd = testRng(77);
    for (const seed of SEEDS.slice(0, 4)) {
      const sim = newSim(seed, { zombiePaused: true }), l = sim.layout;
      for (let k = 0; k < 25; k++) {
        const spot = openSpot(sim, rnd, 1);
        sim.placePlayer(spot.x, spot.z, rnd() * 6.28);
        const yaw = rnd() * 6.28;
        for (let t = 0; t < 240; t++) {
          if (t % 40 === 0) sim.step(input({ moveX: rnd() * 2 - 1, moveY: rnd() * 2 - 1, cameraYaw: yaw + t * 0.01, jump: rnd() < 0.2 }));
          else sim.step(input({ moveY: 1, cameraYaw: yaw + t * 0.01 }));
          const s = sim.state();
          expect(insideAnyBox(l, s.x, s.z)).toBe(-1);
          expect(Math.abs(s.x)).toBeLessThanOrEqual(l.half);
          expect(Math.abs(s.z)).toBeLessThanOrEqual(l.half);
        }
      }
    }
  });

  it.each(SEEDS.slice(0, 5))('seed %i: the zombie goes around a house, never through it, and reaches the player', (seed) => {
    const sim = newSim(seed), l = sim.layout, h = l.houses[0]!;
    const front = toWorld({ x: h.x, z: h.z, yaw: h.rot }, 0, h.d / 2 + 1.2), back = toWorld({ x: h.x, z: h.z, yaw: h.rot }, 0, -h.d / 2 - 1.2);
    sim.placePlayer(front.x, front.z, 0);
    sim.placeZombie(back.x, back.z);
    let caughtAt = -1;
    for (let t = 0; t < 60 * 40 && caughtAt < 0; t++) {
      sim.step(input());
      const [zx, zz] = sim.state().zombie;
      expect(insideAnyBox(l, zx, zz)).toBe(-1);
      if (sim.phase === 'lost') caughtAt = t;
    }
    expect(caughtAt).toBeGreaterThan(0);
  });
});

describe('LAMP-01 lighting lanterns', () => {
  it('lights only within reach, once per lantern, and roots the player while the match strikes', () => {
    const sim = newSim(3, { zombiePaused: true }), l = sim.layout, lamp = l.lanterns[2]!;
    sim.placePlayer(lamp.x + TUNING.use.range + 0.6, lamp.z, 0);
    sim.step(input()); // let collision settle
    sim.events.drain();
    press(sim, 'use');
    expect(sim.state().lanterns).toBe(0);
    sim.placePlayer(lamp.x + 1.2, lamp.z, 0);
    press(sim, 'use');
    expect(sim.state().lanterns).toBe(1);
    expect(sim.lit[2]).toBe(true);
    const lit = sim.events.drain().filter((e) => e.type === 'lanternLit');
    expect(lit).toHaveLength(1);
    expect(lit[0]!.payload).toMatchObject({ index: 2, lit: 1 });
    // Rooted: holding forward does not move the player until the strike ends.
    const before = sim.state();
    run(sim, ROOT_TICKS - 1, { moveY: 1, cameraYaw: 0 });
    expect(sim.state().z).toBeCloseTo(before.z, 9);
    run(sim, 10, { moveY: 1, cameraYaw: 0 });
    expect(sim.state().z).toBeGreaterThan(before.z);
    // The same lantern never lights twice.
    sim.placePlayer(lamp.x + 1.2, lamp.z, 0);
    for (let i = 0; i < 5; i++) { press(sim, 'use'); run(sim, ROOT_TICKS); }
    expect(sim.state().lanterns).toBe(1);
  });

  it('lights the nearest unlit lantern and never counts past six', () => {
    const sim = newSim(4, { zombiePaused: true });
    for (let k = 0; k < 3; k++) {
      sim.layout.lanterns.forEach((p) => {
        sim.placePlayer(p.x + 0.7, p.z + 0.7, 0);
        press(sim, 'use');
        run(sim, ROOT_TICKS + 1);
        expect(sim.state().lanterns).toBeLessThanOrEqual(6);
      });
    }
    expect(sim.state().lanterns).toBe(6);
  });
});

describe('WIN-01 and LOSE-01', () => {
  it.each(SEEDS.slice(0, 4))('seed %i: the sixth lantern wins in the same tick, and the end state holds', (seed) => {
    const sim = newSim(seed, { zombiePaused: true });
    sim.events.drain();
    sim.layout.lanterns.forEach((p, i) => {
      expect(sim.phase).toBe('playing');
      sim.placePlayer(p.x - 1, p.z, Math.PI / 2);
      press(sim, 'use');
      expect(sim.state().lanterns).toBe(i + 1);
      run(sim, ROOT_TICKS + 2);
    });
    expect(sim.phase).toBe('won');
    const s = sim.state();
    run(sim, 120, { moveY: 1, use: true, cameraYaw: 1 });
    expect(sim.state()).toMatchObject({ phase: 'won', lanterns: 6, x: s.x, z: s.z });
    const ev = sim.events.drain();
    expect(ev.filter((e) => e.type === 'won')).toHaveLength(1);
    expect(ev.filter((e) => e.type === 'caught')).toHaveLength(0);
  });

  it('a zombie within reach catches the player, a paused one does not', () => {
    const sim = newSim(5), spot = openSpot(sim, testRng(9));
    sim.placePlayer(spot.x, spot.z, 0);
    sim.setZombiePaused(true);
    sim.placeZombie(spot.x + 0.5, spot.z);
    run(sim, 30);
    expect(sim.phase).toBe('playing');
    sim.setZombiePaused(false);
    sim.step(input());
    expect(sim.phase).toBe('lost');
    expect(sim.events.drain().filter((e) => e.type === 'caught')).toHaveLength(1);
    // Nothing moves the player after the loss.
    const s = sim.state();
    run(sim, 60, { moveY: 1, use: true, jump: true });
    expect(sim.state()).toMatchObject({ phase: 'lost', x: s.x, z: s.z });
  });

  it.each(SEEDS.slice(0, 5))('seed %i: a player who stands still at spawn is hunted down within 90 s', (seed) => {
    const sim = newSim(seed);
    let t = 0;
    while (sim.phase === 'playing' && t < 90 * 60) { sim.step(input()); t++; }
    expect(sim.phase).toBe('lost');
    // It walked there: no earlier than the spawn distance at chase speed allows.
    expect(t * DT).toBeGreaterThan(TUNING.zombie.minSpawnDistance / zombieSpeeds(0).chase);
  });
});

describe('zombie perception', () => {
  it('stops to screech when it first sees the player, then charges', () => {
    const sim = newSim(6), spot = openSpot(sim, testRng(11), 8);
    sim.placePlayer(spot.x, spot.z, 0);
    sim.placeZombie(spot.x + 12, spot.z);
    sim.events.drain();
    let alertTick = -1;
    for (let t = 0; t < 30 && alertTick < 0; t++) {
      sim.step(input());
      if (sim.events.drain().some((e) => e.type === 'zombieAlert')) alertTick = t;
    }
    expect(alertTick).toBeGreaterThanOrEqual(0);
    expect(sim.zombie.fsm.state).toBe('notice');
    run(sim, ticksFor(CONTRACTS, TUNING.zombie.noticeSeconds * 1000) + 1);
    expect(sim.zombie.fsm.state).toBe('chase');
    const d0 = Math.hypot(sim.zombie.agent.x - spot.x, sim.zombie.agent.y - spot.z);
    run(sim, 60);
    const d1 = Math.hypot(sim.zombie.agent.x - spot.x, sim.zombie.agent.y - spot.z);
    expect(d0 - d1).toBeGreaterThan(2);
  });

  it('does not see through a house', () => {
    const sim = newSim(8), h = sim.layout.houses[1]!;
    const front = toWorld({ x: h.x, z: h.z, yaw: h.rot }, 0, h.d / 2 + 1), back = toWorld({ x: h.x, z: h.z, yaw: h.rot }, 0, -h.d / 2 - 1);
    sim.placePlayer(front.x, front.z, 0);
    sim.placeZombie(back.x, back.z);
    sim.zombie.lkp = { x: back.x, z: back.z };
    run(sim, 12);
    expect(sim.zombie.sees).toBe(false);
    expect(sim.zombie.fsm.state).toBe('hunt');
  });

  it('gets faster with every lantern', () => {
    const a = zombieSpeeds(0), b = zombieSpeeds(5);
    expect(b.chase).toBeGreaterThan(a.chase);
    expect(b.hunt).toBeGreaterThan(a.hunt);
    // Never faster than a jogging player: the escape is always possible.
    expect(b.chase).toBeLessThan(TUNING.player.ground.jog);
  });
});

describe('restart and determinism', () => {
  it('a restart equals a fresh start', () => {
    const sim = newSim(9);
    const rnd = testRng(12);
    for (let t = 0; t < 600; t++) sim.step(input({ moveX: rnd() * 2 - 1, moveY: rnd() * 2 - 1, jump: rnd() < 0.05, use: rnd() < 0.05, cameraYaw: rnd() * 6 }));
    const p = sim.layout.lanterns[0]!;
    sim.placePlayer(p.x + 1, p.z, 0);
    press(sim, 'use');
    sim.reset();
    const fresh = new Sim(layoutFor(9));
    expect(sim.state()).toEqual(fresh.state());
    expect(sim.lit).toEqual(fresh.lit);
    expect(sim.tick).toBe(0);
    expect(sim.zombie.fsm.state).toBe('hunt');
    expect(sim.events.drain().map((e) => e.type)).toEqual(['restart']);
  });

  it('the same seed and inputs give the same game', () => {
    const play = () => {
      const sim = newSim(10), rnd = testRng(99), log: string[] = [];
      for (let t = 0; t < 1800; t++) {
        sim.step(input({ moveX: Math.sin(t / 50), moveY: 1, jump: rnd() < 0.03, use: rnd() < 0.05, cameraYaw: Math.sin(t / 200) * 2 }));
        if (t % 60 === 0) log.push(JSON.stringify(sim.state()));
      }
      return log;
    };
    expect(play()).toEqual(play());
  });
});
