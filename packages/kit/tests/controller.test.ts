import { describe, expect, it } from 'vitest';
import type { TileSolid } from '../../../library/gamedna/modules/physics/collision/implementation.js';
import {
  approach, createPlatformerBody, createPlatformerStep, stepGround, stepPlatformer,
  type GroundBody, type GroundCollide, type GroundHeight, type GroundInput, type GroundTuning, type PlatformerBody, type PlatformerInput, type PlatformerParams,
} from '../../../library/gamedna/modules/character/controller/implementation.js';

const T = 32, DT = 1 / 60, W = 20, H = 26;
const P: PlatformerParams = {
  maxSpeed: 240, acceleration: 1800, deceleration: 2200, airControl: 0.8, jumpVelocity: 520, gravity: 1500, maxFallSpeed: 720,
  coyoteTicks: 5, bufferTicks: 6, jumpCut: 0.45,
};
/** Floor along row 7, walls at columns 0 and 39, ceiling at row 0. Columns 12 to 15 are a pit. */
const level: TileSolid = (c, r) => c <= 0 || c >= 39 || r <= 0 || (r >= 7 && (c < 12 || c > 15));
const idle: PlatformerInput = { move: 0, jumpPressed: false, jumpReleased: false };
const standing = (col: number) => createPlatformerBody(col * T + (T - W) / 2, 7 * T - H, W, H);

function run(b: PlatformerBody, ticks: number, input: Partial<PlatformerInput> = {}) {
  const out = createPlatformerStep(), log: Array<{ vx: number; vy: number; y: number; jumped: boolean; landed: boolean; coyote: boolean; airJump: boolean }> = [];
  for (let i = 0; i < ticks; i++) {
    stepPlatformer(b, { ...idle, ...input }, P, DT, level, T, out);
    log.push({ vx: b.vx, vy: b.vy, y: b.y, jumped: out.jumped, landed: out.landed, coyote: out.coyote, airJump: out.airJump });
  }
  return log;
}

describe('approach', () => {
  it('moves toward a target without overshooting', () => {
    expect(approach(0, 10, 3)).toBe(3);
    expect(approach(9, 10, 3)).toBe(10);
    expect(approach(10, -10, 25)).toBe(-10);
    expect(approach(-4, 0, 1)).toBe(-3);
  });
});

describe('platformer controller', () => {
  it('accelerates and brakes along linear curves, and turns around at the stronger rate', () => {
    const b = standing(3);
    expect(run(b, 9, { move: 1 }).map((s) => s.vx)).toEqual([30, 60, 90, 120, 150, 180, 210, 240, 240].map((v) => expect.closeTo(v, 9)));
    expect(b.grounded).toBe(true);
    const stop = run(b, 7);
    expect(stop[0]!.vx).toBeCloseTo(240 - 2200 / 60, 9);
    expect(stop[6]!.vx).toBe(0);
    run(b, 8, { move: 1 });
    expect(run(b, 1, { move: -1 })[0]!.vx).toBeCloseTo(240 - 2200 / 60, 9);
  });

  it('accelerates with air control while airborne', () => {
    const b = standing(3);
    run(b, 1, { jumpPressed: true });
    expect(b.grounded).toBe(false);
    expect(run(b, 1, { move: 1 })[0]!.vx).toBeCloseTo(1800 * 0.8 / 60, 9);
  });

  it('jumps against gravity and cuts the rise on early release for a lower apex', () => {
    const apex = (holdTicks: number) => {
      const b = standing(3), start = b.y;
      run(b, 1, { jumpPressed: true });
      expect(b.vy).toBeCloseTo(-520 + 1500 / 60, 9);
      const hold = run(b, holdTicks), cut = run(b, 1, { jumpReleased: true })[0]!, all = [...hold, cut, ...run(b, 90)];
      expect(all.filter((s) => s.landed)).toHaveLength(1);
      return { height: start - Math.min(...all.map((s) => s.y)), cutVy: cut.vy };
    };
    const full = apex(60), short = apex(3);
    expect(full.height).toBeGreaterThan(80);
    expect(Math.abs(full.height - (520 * 520) / (2 * 1500))).toBeLessThan(6);
    expect(short.height).toBeLessThan(full.height * 0.6);
    expect(short.cutVy).toBeCloseTo((-520 + 4 * 1500 / 60) * 0.45 + 1500 / 60, 9);
  });

  it('remembers a jump press for bufferTicks before landing, and not one tick longer', () => {
    const drop = () => { const b = standing(3); b.y -= 60; b.grounded = false; return b; };
    // Index of the first tick that starts on the ground.
    const first = run(drop(), 60).findIndex((s) => s.landed) + 1;
    const jumpTick = (pressTick: number) => {
      const b = drop();
      run(b, pressTick);
      const i = [...run(b, 1, { jumpPressed: true }), ...run(b, 40)].findIndex((s) => s.jumped);
      return i < 0 ? -1 : pressTick + i;
    };
    expect(first).toBeGreaterThan(P.bufferTicks);
    expect(jumpTick(first)).toBe(first);
    expect(jumpTick(first - (P.bufferTicks - 1))).toBe(first);
    expect(jumpTick(first - P.bufferTicks)).toBe(-1);
  });

  it('grants coyoteTicks of jump after walking off a ledge, and none after a jump', () => {
    const b = standing(10);
    for (let i = 0; i < 120 && b.grounded; i++) run(b, 1, { move: 1 });
    expect(b.grounded).toBe(false);
    expect(b.coyote).toBe(P.coyoteTicks);
    const tryJumpAfter = (waitTicks: number) => {
      const c = { ...b };
      run(c, waitTicks, { move: 1 });
      return run(c, 1, { move: 1, jumpPressed: true })[0]!;
    };
    for (let wait = 0; wait < P.coyoteTicks; wait++) expect(tryJumpAfter(wait)).toMatchObject({ jumped: true, coyote: true, airJump: false });
    expect(tryJumpAfter(P.coyoteTicks).jumped).toBe(false);

    const j = standing(3);
    run(j, 1, { jumpPressed: true });
    run(j, 1, { jumpReleased: true });
    const again = run(j, 10, { jumpPressed: true });
    expect(again.some((s) => s.jumped)).toBe(false);
    expect(j.jumps).toBe(1);
  });

  it('caps fall speed and lands on the floor below', () => {
    const b = standing(13);
    const log = run(b, 120);
    expect(Math.max(...log.map((s) => s.vy))).toBe(P.maxFallSpeed);
    expect(b.grounded).toBe(false);
    expect(b.y).toBeGreaterThan(7 * T);
  });

  it('falls toward -y with gravitySign -1: stands on the ceiling and jumps downward', () => {
    const b = createPlatformerBody(3 * T, T, W, H);
    b.gravitySign = -1;
    run(b, 10);
    expect(b.grounded).toBe(true);
    expect(b.y).toBe(T);
    const log = run(b, 1, { jumpPressed: true });
    expect(log[0]!.jumped).toBe(true);
    expect(b.vy).toBeCloseTo(520 - 1500 / 60, 9);
    const back = run(b, 120);
    expect(back.some((s) => s.landed)).toBe(true);
    expect(b.y).toBe(T);
  });
});

const G: GroundTuning = { jog: 3, sprint: 5.5, toTop: 0.2, toStop: 0.15, airControl: 0.35, overspeed: 1.05, turnTau: 0.12, turnMinSpeed: 0.15, jump: 4.6, gravity: 14.7 };
const still: GroundInput = { moveX: 0, moveY: 0, sprint: false, jump: false, cameraYaw: 0, faceCamera: false };
const flat = () => 0;
const body = (): GroundBody => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, grounded: true });

function walk(b: GroundBody, seconds: number, dt: number, input: Partial<GroundInput> = {}, height: GroundHeight = flat, collide: GroundCollide | null = null) {
  const out = { jumped: false, landed: false }, events = { jumped: 0, landed: 0 };
  for (let i = 0, n = Math.round(seconds / dt); i < n; i++) {
    stepGround(b, { ...still, ...input }, G, dt, height, collide, out);
    events.jumped += out.jumped ? 1 : 0;
    events.landed += out.landed ? 1 : 0;
  }
  return events;
}

describe('ground controller', () => {
  it('covers the same distance in the same simulated time at any fixed rate', () => {
    const results = [30, 60, 120, 240].map((hz) => {
      const b = body();
      walk(b, 2, 1 / hz, { moveY: 1, sprint: true });
      const speed = Math.hypot(b.vx, b.vz);
      walk(b, 1, 1 / hz);
      return { z: b.z, speed, stopped: Math.hypot(b.vx, b.vz) };
    });
    for (const r of results) {
      expect(r.speed).toBeCloseTo(G.sprint, 9);
      expect(r.stopped).toBe(0);
      expect(Math.abs(r.z - results[1]!.z)).toBeLessThan(0.05);
    }
    expect(results[1]!.z).toBeCloseTo(G.sprint * (2 - G.toTop / 2) + G.sprint * G.toStop / 2, 1);
  });

  it('reaches sprint speed in toTop seconds and jog speed without sprint', () => {
    const b = body();
    walk(b, G.toTop, DT, { moveY: 1, sprint: true });
    expect(Math.hypot(b.vx, b.vz)).toBeCloseTo(G.sprint, 9);
    const j = body();
    walk(j, 1, DT, { moveY: 1 });
    expect(Math.hypot(j.vx, j.vz)).toBeCloseTo(G.jog, 9);
  });

  it('moves relative to the camera: forward along its heading, moveX to its right', () => {
    const b = body();
    walk(b, 1, DT, { moveY: 1, cameraYaw: Math.PI / 2 });
    expect(b.x).toBeGreaterThan(2);
    expect(Math.abs(b.z)).toBeLessThan(1e-9);
    const r = body();
    walk(r, 1, DT, { moveX: 1 });
    expect(r.x).toBeLessThan(-2);
    expect(r.facing).toBeCloseTo(-Math.PI / 2, 2);
    const fp = body();
    walk(fp, 0.1, DT, { moveY: 1, cameraYaw: 1.2, faceCamera: true });
    expect(fp.facing).toBe(1.2);
  });

  it('turns toward the motion at the same rate at any fixed rate', () => {
    const facing = [60, 120].map((hz) => { const b = body(); walk(b, 0.25, 1 / hz, { moveY: 1, cameraYaw: Math.PI / 2 }); return b.facing; });
    expect(facing[0]).toBeGreaterThan(0.5);
    expect(facing[0]).toBeLessThan(Math.PI / 2);
    expect(Math.abs(facing[0]! - facing[1]!)).toBeLessThan(0.03);
  });

  it('snaps to the ground up and down a slope, and lands back on it after a jump', () => {
    const slope = (x: number) => 0.25 * x;
    const b = body(), out = { jumped: false, landed: false };
    for (const yaw of [Math.PI / 2, -Math.PI / 2]) {
      for (let i = 0; i < 120; i++) {
        stepGround(b, { ...still, moveY: 1, sprint: true, cameraYaw: yaw }, G, DT, slope, null, out);
        expect(b.grounded).toBe(true);
        expect(b.y).toBe(slope(b.x));
      }
    }
    const hops = walk(b, 1.5, DT, { moveY: 1, cameraYaw: Math.PI / 2, jump: true }, slope);
    const settle = walk(b, 1, DT, { moveY: 1, cameraYaw: Math.PI / 2 }, slope);
    expect(hops.jumped).toBeGreaterThan(1);
    expect(hops.landed + settle.landed).toBe(hops.jumped);
    expect(b.grounded).toBe(true);
    expect(b.y).toBe(slope(b.x));
  });

  it('jumps only from the ground, to about v^2 / 2g', () => {
    const b = body(), out = { jumped: false, landed: false };
    let top = 0, jumps = 0;
    for (let i = 0; i < 90; i++) {
      stepGround(b, { ...still, jump: true }, G, DT, flat, null, out);
      jumps += out.jumped ? 1 : 0;
      top = Math.max(top, b.y);
      if (out.landed) break;
    }
    expect(jumps).toBe(1);
    expect(Math.abs(top - (G.jump * G.jump) / (2 * G.gravity))).toBeLessThan(0.05);
    expect(b.grounded).toBe(true);
  });

  it('lets a callback push the body out of obstacles and derives velocity from the real move', () => {
    const b = body();
    walk(b, 2, DT, { moveY: 1, sprint: true }, flat, (p) => { p.z = Math.min(p.z, 1); });
    expect(b.z).toBe(1);
    expect(b.vz).toBe(0);
    const k = body();
    walk(k, 1 / 60, DT, { moveY: 1 }, flat, (p) => { p.x += 10; });
    expect(Math.hypot(k.vx, k.vz)).toBeCloseTo(G.sprint * G.overspeed, 9);
  });
});

/** Checks each pinned field: numbers to 9 decimal places, flags exactly. */
function expectPinned(actual: Record<string, number | boolean>, pinned: Record<string, number | boolean>): void {
  for (const [key, want] of Object.entries(pinned)) {
    if (typeof want === 'number') expect(actual[key] as number, key).toBeCloseTo(want, 9);
    else expect(actual[key], key).toBe(want);
  }
}

describe('recorded defaults of the controllers', () => {
  it('reproduces the recorded ground run when no walk limit or timer is set', () => {
    const height: GroundHeight = (x, z) => (x < 0 ? 0 : x < 4 ? 0.25 * x : x < 6 ? 1 : Math.max(0, 1 - 0.1 * (x - 6))) + (z > 1 ? 0.5 : 0);
    const wall: GroundCollide = (p) => { if (p.z > 2) p.z = 2; if (p.x > 9) p.x = 9; if (p.x < -3) p.x = -3; };
    const b: GroundBody = { x: -1, y: 0, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, grounded: true };
    const out = { jumped: false, landed: false };
    const pins: Record<number, Record<string, number | boolean>> = {
      30: { x: -1.2134823597252522, y: 0.5725833333333333, z: 2, vx: -0.5023114346476554, vy: 4.3549999999999995, vz: 0, facing: -0.605327220027885, grounded: false, jumps: 1, lands: 0 },
      100: { x: -1.6954717130528303, y: 0.5, z: 2, vx: -0.4162577294608605, vy: 0, vz: 0, facing: -1.5707384598014313, grounded: true, jumps: 1, lands: 1 },
      150: { x: -2.097977223367139, y: 0.5725833333333333, z: 2, vx: -0.466376324851403, vy: 4.3549999999999995, vz: 0, facing: -1.5707962710125196, grounded: false, jumps: 2, lands: 1 },
      200: { x: -2.410655542536501, y: 0.5, z: 1.9924466974714798, vx: -0.3844773566764381, vy: 0, vz: -0.45319815171120936, facing: -1.6832575130216558, grounded: true, jumps: 2, lands: 2 },
      260: { x: -2.4255910835122587, y: 0.1275833333333321, z: -0.9086193530989247, vx: 0, vy: -5.445000000000004, vz: -3.0000000000000027, facing: -3.141214396968412, grounded: false, jumps: 3, lands: 2 },
      300: { x: -2.4255910835122587, y: 0, z: -2.9086193530989224, vx: 0, vy: 0, vz: -2.9999999999999893, facing: -3.141591191279903, grounded: true, jumps: 3, lands: 3 },
      399: { x: -2.4255910835122587, y: 0, z: -7.858619353098905, vx: 0, vy: 0, vz: -2.9999999999999893, facing: 0, grounded: true, jumps: 3, lands: 3 },
    };
    let jumps = 0, lands = 0;
    for (let i = 0; i < 400; i++) {
      const input = i < 200
        ? { moveX: 0.3, moveY: 1, sprint: i % 90 < 60, jump: i === 30 || i === 150, cameraYaw: 0.2, faceCamera: false }
        : { moveX: 0, moveY: -1, sprint: false, jump: i === 220, cameraYaw: 0, faceCamera: i > 330 };
      stepGround(b, input, G, DT, height, wall, out);
      jumps += out.jumped ? 1 : 0;
      lands += out.landed ? 1 : 0;
      const pin = pins[i];
      if (pin) expectPinned({ x: b.x, y: b.y, z: b.z, vx: b.vx, vy: b.vy, vz: b.vz, facing: b.facing, grounded: b.grounded, jumps, lands }, pin);
    }
  });

  it('reproduces the recorded platformer run when fallGravity is unset', () => {
    const pb = createPlatformerBody(3 * T + 6, 7 * T - H, W, H);
    const out = createPlatformerStep();
    const pins: Record<number, Record<string, number | boolean>> = {
      20: { x: 172, y: 189.75, vx: 240, vy: -495, grounded: false, jumps: 1 },
      119: { x: 568, y: 198, vx: 240, vy: 0, grounded: true, jumps: 0 },
      199: { x: 384, y: 619.1666666666667, vx: 0, vy: 720, grounded: false, jumps: 0 },
      359: { x: 384, y: 2539.166666666667, vx: 0, vy: 720, grounded: false, jumps: 0 },
    };
    for (let i = 0; i < 360; i++) {
      const input = i < 120
        ? { move: 1, jumpPressed: i === 20 || i === 70, jumpReleased: i === 30 }
        : i < 240 ? { move: -1, jumpPressed: i === 200, jumpReleased: i === 215 } : { move: 0, jumpPressed: i === 260, jumpReleased: false };
      stepPlatformer(pb, input, P, DT, level, T, out);
      const pin = pins[i];
      if (pin) expectPinned({ x: pb.x, y: pb.y, vx: pb.vx, vy: pb.vy, grounded: pb.grounded, jumps: pb.jumps }, pin);
    }
    const fall = createPlatformerBody(13 * T + 6, 2 * T, W, H);
    const fallPins: Record<number, Record<string, number | boolean>> = {
      29: { y: 257.16666666666663, vy: 720, grounded: false },
      119: { y: 1337.1666666666665, vy: 720, grounded: false },
    };
    for (let i = 0; i < 120; i++) {
      stepPlatformer(fall, idle, P, DT, level, T, out);
      const pin = fallPins[i];
      if (pin) expectPinned({ y: fall.y, vy: fall.vy, grounded: fall.grounded }, pin);
    }
  });

  it('walks off a 2 m drop and climbs a 2 m wall in one tick when no limit is set', () => {
    const drop: GroundHeight = (x) => (x > 2 ? -2 : 0);
    const down = at(1);
    drive(G, down, 2, heading, drop);
    expect(down.grounded).toBe(true);
    expect(down.y).toBe(-2);
    const wall: GroundHeight = (x) => (x > 2 ? 2 : 0);
    const up = at(1);
    drive(G, up, 1, heading, wall);
    expect(up.y).toBe(2);
    expect(up.grounded).toBe(true);
  });
});

const heading: Partial<GroundInput> = { moveY: 1, cameraYaw: Math.PI / 2, sprint: true };
const at = (x: number): GroundBody => ({ ...body(), x });

/** Runs `seconds` of ticks and counts the jumps and landings that happened. */
function drive(t: GroundTuning, b: GroundBody, seconds: number, input: Partial<GroundInput>, height: GroundHeight, collide: GroundCollide | null = null): { jumped: number; landed: number } {
  const out = { jumped: false, landed: false }, events = { jumped: 0, landed: 0 };
  for (let i = 0, n = Math.round(seconds / DT); i < n; i++) {
    stepGround(b, { ...still, ...input }, t, DT, height, collide, out);
    events.jumped += out.jumped ? 1 : 0;
    events.landed += out.landed ? 1 : 0;
  }
  return events;
}

describe('ground walk limits and timers (opt-in)', () => {
  it('does not walk up a slope steeper than maxSlope', () => {
    const ramp: GroundHeight = (x) => (x > 2 ? x - 2 : 0);
    const b = at(1);
    drive({ ...G, maxSlope: 0.5 }, b, 3, heading, ramp);
    expect(b.x).toBeLessThan(2.1);
    expect(b.y).toBeLessThan(0.1);
  });

  it('walks up a slope no steeper than maxSlope', () => {
    const ramp: GroundHeight = (x) => (x > 2 ? x - 2 : 0);
    const b = at(1);
    drive({ ...G, maxSlope: 1 }, b, 3, heading, ramp);
    expect(b.grounded).toBe(true);
    expect(b.y).toBeGreaterThan(3);
  });

  it('climbs a ledge up to stepHeight in one tick and blocks a taller one', () => {
    const ledge = (h: number): GroundHeight => (x) => (x > 2 ? h : 0);
    const t: GroundTuning = { ...G, maxSlope: 0.3, stepHeight: 0.25 };
    const low = at(1);
    drive(t, low, 2, heading, ledge(0.2));
    expect(low.y).toBeCloseTo(0.2, 9);
    expect(low.x).toBeGreaterThan(2);
    const high = at(1);
    drive(t, high, 2, heading, ledge(0.6));
    expect(high.y).toBe(0);
    expect(high.x).toBeLessThan(2.1);
  });

  it('leaves the ground when the drop is larger than snapDown', () => {
    const drop: GroundHeight = (x) => (x > 2 ? -2 : 0);
    const t: GroundTuning = { ...G, snapDown: 0.5 };
    const b = at(1), out = { jumped: false, landed: false };
    let airborneTicks = 0;
    for (let i = 0; i < 120; i++) {
      stepGround(b, { ...still, ...heading }, t, DT, drop, null, out);
      if (!b.grounded) airborneTicks++;
    }
    expect(airborneTicks).toBeGreaterThan(0);
    expect(b.y).toBeCloseTo(-2, 9);
  });

  it('keeps the ground under the body for a drop no larger than snapDown', () => {
    const step: GroundHeight = (x) => (x > 2 ? -0.4 : 0);
    const t: GroundTuning = { ...G, snapDown: 0.5 };
    const b = at(1), out = { jumped: false, landed: false };
    let airborneTicks = 0;
    for (let i = 0; i < 120; i++) {
      stepGround(b, { ...still, ...heading }, t, DT, step, null, out);
      if (!b.grounded) airborneTicks++;
    }
    expect(airborneTicks).toBe(0);
    expect(b.y).toBeCloseTo(-0.4, 9);
  });

  it('allows a jump for coyoteTime after walking off a ledge, and not after it', () => {
    const drop: GroundHeight = (x) => (x > 2 ? -2 : 0);
    const t: GroundTuning = { ...G, snapDown: 0.5, coyoteTime: 0.1 };
    const b = at(1), out = { jumped: false, landed: false };
    for (let i = 0; i < 300 && b.grounded; i++) stepGround(b, { ...still, ...heading }, t, DT, drop, null, out);
    expect(b.grounded).toBe(false);
    const jumpAfter = (waitTicks: number): boolean => {
      const c = { ...b };
      for (let i = 0; i < waitTicks; i++) stepGround(c, still, t, DT, drop, null, out);
      stepGround(c, { ...still, jump: true }, t, DT, drop, null, out);
      return out.jumped;
    };
    expect(jumpAfter(0)).toBe(true);
    expect(jumpAfter(5)).toBe(true);
    expect(jumpAfter(7)).toBe(false);
  });

  it('remembers a jump pressed up to jumpBuffer before landing', () => {
    const t: GroundTuning = { ...G, jumpBuffer: 0.1 };
    const fromHeight = (): GroundBody => ({ ...body(), y: 0.5, grounded: false });
    const out = { jumped: false, landed: false };
    let land = 0;
    const probe = fromHeight();
    for (let i = 1; i < 200 && land === 0; i++) {
      stepGround(probe, still, t, DT, flat, null, out);
      if (out.landed) land = i;
    }
    expect(land).toBeGreaterThan(0);
    const jumpsWhenPressedBeforeLanding = (k: number): number => {
      const b = fromHeight();
      let jumps = 0;
      for (let i = 1; i <= land + 2; i++) {
        stepGround(b, { ...still, jump: i === land - k }, t, DT, flat, null, out);
        jumps += out.jumped ? 1 : 0;
      }
      return jumps;
    };
    expect(jumpsWhenPressedBeforeLanding(3)).toBe(1);
    expect(jumpsWhenPressedBeforeLanding(10)).toBe(0);
  });
});

describe('platformer fall gravity (opt-in)', () => {
  const fast: PlatformerParams = { ...P, fallGravity: 3000, maxFallSpeed: 2000 };
  /** Jumps once from rest, holds no further input and records each tick until the body has landed again. */
  function hop(p: PlatformerParams) {
    const b = standing(3), out = createPlatformerStep(), start = b.y;
    const log: Array<{ y: number; vy: number; landed: boolean }> = [];
    stepPlatformer(b, { ...idle, jumpPressed: true }, p, DT, level, T, out);
    log.push({ y: b.y, vy: b.vy, landed: out.landed });
    for (let i = 0; i < 200; i++) {
      stepPlatformer(b, idle, p, DT, level, T, out);
      log.push({ y: b.y, vy: b.vy, landed: out.landed });
    }
    const apexTick = log.reduce((best, s, i) => (s.y < log[best]!.y ? i : best), 0);
    const landTick = log.findIndex((s, i) => i > apexTick && s.landed);
    return { height: start - log[apexTick]!.y, fallTicks: landTick - apexTick, log };
  }

  it('rises with gravity and falls faster with fallGravity', () => {
    const base = hop(P), quick = hop(fast);
    expect(quick.height).toBeCloseTo(base.height, 9);
    expect(quick.fallTicks).toBeLessThan(base.fallTicks * 0.85);
  });

  it('moves exactly as before when fallGravity equals gravity', () => {
    expect(hop({ ...P, fallGravity: P.gravity }).log).toEqual(hop(P).log);
  });
});
