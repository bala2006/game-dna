/**
 * The zombie: perception on the sight grid, a three-mode state machine (hunt, notice, chase), A* paths
 * on the nav grid with string pulling, and Kit steering. Pure and deterministic: no clocks, no Math.random.
 * Agent state keeps world z in `agent.y`, as the Kit's 2D steering expects.
 */
import { combine, seek, arrive, integrate, vec2, type Agent } from './kit/steering.js';
import { findPath, losClear, smoothPath } from './kit/nav.js';
import { createStateMachine, type StateMachine } from './kit/fsm.js';
import { ease, wrapAngle } from './kit/random.js';
import { ticksFor } from './kit/contracts.js';
import { CONTRACTS } from './contracts.js';
import { TUNING } from './tuning.js';
import { cellCenter, cellOf, nearestOpen, type Layout } from './layout.js';
import { resolveCircle } from './collide.js';

export type ZombieMode = 'hunt' | 'notice' | 'chase';
type ZombieSignal = 'spot' | 'charge' | 'forget';

const Z = TUNING.zombie;
const NOTICE_TICKS = ticksFor(CONTRACTS, Z.noticeSeconds * 1000);
const FORGET_TICKS = ticksFor(CONTRACTS, Z.forgetSeconds * 1000);
const SCENT_TICKS = ticksFor(CONTRACTS, Z.scentSeconds * 1000);
/** Within this distance it hears the player, walls or not. */
const HEARING = 3.5;

export interface Zombie {
  agent: Agent;
  prevX: number;
  prevZ: number;
  facing: number;
  prevFacing: number;
  fsm: StateMachine<ZombieMode, ZombieSignal>;
  sees: boolean;
  lostTicks: number;
  scentTicks: number;
  /** Last known player position. */
  lkp: { x: number; z: number };
  path: { x: number; z: number }[];
  pathIndex: number;
  pathGoal: { x: number; z: number } | null;
  repathTicks: number;
  paused: boolean;
  /** Ground speed after collision, m/s, for animation. */
  speed: number;
}

export interface ZombieWorld {
  layout: Layout;
  tick: number;
  player: { x: number; z: number; vx: number; vz: number };
  lit: number;
}

export type ZombieEvent = 'zombieAlert' | 'zombieLost';

export function createZombie(x: number, z: number, lkp: { x: number; z: number }): Zombie {
  const facing = Math.atan2(lkp.x - x, lkp.z - z);
  return {
    agent: { x, y: z, vx: 0, vy: 0 },
    prevX: x, prevZ: z, facing, prevFacing: facing,
    fsm: createStateMachine<ZombieMode, ZombieSignal>({
      initial: 'hunt',
      transitions: { hunt: { spot: 'notice' }, notice: { charge: 'chase' }, chase: { forget: 'hunt' } },
    }),
    sees: false, lostTicks: 0, scentTicks: 0,
    lkp: { ...lkp }, path: [], pathIndex: 0, pathGoal: null, repathTicks: 0,
    paused: false, speed: 0,
  };
}

/** Teleports the zombie and forgets its route. */
export function placeZombie(zb: Zombie, x: number, z: number): void {
  zb.agent.x = zb.prevX = x;
  zb.agent.y = zb.prevZ = z;
  zb.agent.vx = zb.agent.vy = 0;
  zb.path = [];
  zb.pathGoal = null;
  zb.repathTicks = 0;
}

/** A lantern flared: the zombie hears where the player is. */
export function alertZombie(zb: Zombie, x: number, z: number): void {
  zb.lkp.x = x;
  zb.lkp.z = z;
  zb.scentTicks = 0;
  zb.repathTicks = Z.repathEveryTicks;
}

export const zombieSpeeds = (lit: number) => ({ hunt: Z.huntSpeed + Z.perLantern * lit, chase: Z.chaseSpeed + Z.perLantern * lit });

function repath(zb: Zombie, layout: Layout, goal: { x: number; z: number }): void {
  const half = layout.half, nav = layout.nav;
  const start = nearestOpen(nav, cellOf(half, zb.agent.x, zb.agent.y));
  const end = nearestOpen(nav, cellOf(half, goal.x, goal.z), 10);
  zb.pathGoal = { x: goal.x, z: goal.z };
  zb.pathIndex = 0;
  zb.repathTicks = 0;
  if (!start || !end) { zb.path = [goal]; return; }
  const found = findPath(nav, start, end, { maxExpansions: Z.maxExpansions });
  if (!found) { zb.path = [goal]; return; }
  const pts = smoothPath(nav, found.cells).map((c) => cellCenter(half, c));
  pts.shift();
  pts.push({ x: goal.x, z: goal.z });
  zb.path = pts;
}

const force = vec2(), target = vec2(), stopForce = vec2(), probe = { x: 0, z: 0 };

/** One AI tick at the contract rate. Returns the perception event of this tick, if any. */
export function stepZombie(zb: Zombie, world: ZombieWorld, dt: number): ZombieEvent | null {
  const a = zb.agent, { layout, player } = world, half = layout.half;
  zb.prevX = a.x;
  zb.prevZ = a.y;
  zb.prevFacing = zb.facing;
  if (zb.paused) { a.vx = a.vy = 0; zb.speed = 0; return null; }
  zb.fsm.tick();
  let event: ZombieEvent | null = null;

  // Perception, staggered: line of sight is the costly part.
  const dist = Math.hypot(player.x - a.x, player.z - a.y);
  if (world.tick % Z.sightEveryTicks === 0 || dist < HEARING) {
    const mode = zb.fsm.state, range = mode === 'hunt' ? Z.sightEnter : Z.sightExit;
    zb.sees = dist < HEARING || (dist < range && losClear(layout.sight, cellOf(half, a.x, a.y), cellOf(half, player.x, player.z)));
  }
  if (zb.sees) { zb.lkp.x = player.x; zb.lkp.z = player.z; zb.lostTicks = 0; } else zb.lostTicks++;

  const mode = zb.fsm.state;
  if (mode === 'hunt' && zb.sees) { zb.fsm.send('spot'); event = 'zombieAlert'; }
  else if (mode === 'notice' && zb.fsm.timeInState >= NOTICE_TICKS) zb.fsm.send('charge');
  else if (mode === 'chase' && zb.lostTicks > FORGET_TICKS) { zb.fsm.send('forget'); zb.scentTicks = 0; event = 'zombieLost'; }
  if (zb.fsm.state === 'hunt') {
    zb.scentTicks++;
    const arrived = Math.hypot(zb.lkp.x - a.x, zb.lkp.z - a.y) < 1.5;
    if (zb.scentTicks >= SCENT_TICKS || (arrived && zb.scentTicks >= 60)) {
      // It catches the scent again: the hunt never ends, it only loses time.
      zb.lkp.x = player.x;
      zb.lkp.z = player.z;
      zb.scentTicks = 0;
      zb.repathTicks = Z.repathEveryTicks;
    }
  }

  const speeds = zombieSpeeds(world.lit), state = zb.fsm.state;
  if (state === 'notice') {
    // The telegraph: it stops, turns to the player and screeches.
    combine([[seek(a, a, 0, stopForce), 8]], Z.accel * 1.5, force);
    zb.facing += wrapAngle(Math.atan2(player.x - a.x, player.z - a.y) - zb.facing) * ease(dt, 0.08);
  } else {
    const speed = state === 'chase' ? speeds.chase : speeds.hunt;
    const goal = state === 'chase' && zb.sees ? player : zb.lkp;
    const direct = state === 'chase' && zb.sees && losClear(layout.nav, cellOf(half, a.x, a.y), cellOf(half, player.x, player.z));
    if (direct) {
      const lead = Math.min(0.4, dist / Math.max(speed, 0.1));
      target.x = player.x + player.vx * lead;
      target.y = player.z + player.vz * lead;
      combine([[seek(a, target, speed), 6]], Z.accel, force);
      zb.path = [];
      zb.pathGoal = null;
    } else {
      zb.repathTicks++;
      const moved = zb.pathGoal ? Math.hypot(zb.pathGoal.x - goal.x, zb.pathGoal.z - goal.z) : Infinity;
      if (zb.path.length === 0 || zb.repathTicks >= Z.repathEveryTicks || moved > 2) repath(zb, layout, goal);
      while (zb.pathIndex < zb.path.length - 1) {
        const w = zb.path[zb.pathIndex] as { x: number; z: number };
        if (Math.hypot(w.x - a.x, w.z - a.y) > 0.6) break;
        zb.pathIndex++;
      }
      const w = zb.path[zb.pathIndex] ?? goal, last = zb.pathIndex >= zb.path.length - 1;
      target.x = w.x;
      target.y = w.z;
      if (last && state === 'hunt') arrive(a, target, speed, 1.5, force);
      else seek(a, target, speed, force);
      combine([[force, 6]], Z.accel, force);
    }
  }
  const x0 = a.x, z0 = a.y, cap = state === 'chase' ? speeds.chase : speeds.hunt;
  integrate(a, force, cap, dt);
  probe.x = a.x;
  probe.z = a.y;
  resolveCircle(layout, probe, Z.radius);
  a.x = probe.x;
  a.y = probe.z;
  // Velocity from the actual displacement, so pushing into a wall does not store speed.
  a.vx = (a.x - x0) / dt;
  a.vy = (a.y - z0) / dt;
  zb.speed = Math.hypot(a.vx, a.vy);
  if (state !== 'notice' && zb.speed > 0.2) zb.facing += wrapAngle(Math.atan2(a.vx, a.vy) - zb.facing) * ease(dt, 0.15);
  zb.facing = wrapAngle(zb.facing);
  return event;
}
