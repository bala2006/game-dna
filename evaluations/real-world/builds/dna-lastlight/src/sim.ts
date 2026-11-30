/**
 * Last Light's rules, stepped at the contract rate. Plain data, no three.js, no clocks: the same layout
 * and the same inputs always give the same game. Update order follows `CONTRACTS.simulation.order`:
 * input, movement, interaction, ai, rules.
 */
import { stepGround, type GroundBody, type GroundInput, type GroundStep } from './kit/controller.js';
import { createEventQueue, type EventQueue } from './kit/events.js';
import { createStateMachine, type StateMachine } from './kit/fsm.js';
import { ticksFor } from './kit/contracts.js';
import type { PointXZ } from './kit/collision.js';
import { CONTRACTS, DT } from './contracts.js';
import { TUNING } from './tuning.js';
import type { Layout } from './layout.js';
import { resolveCircle } from './collide.js';
import { alertZombie, createZombie, placeZombie, stepZombie, type Zombie } from './zombie.js';

export type Phase = 'playing' | 'won' | 'lost';
type PhaseSignal = 'allLit' | 'caught';

/** Actions for one tick. `jump` and `use` are presses (edges), latched by the input layer. */
export interface SimInput {
  moveX: number;
  moveY: number;
  jump: boolean;
  use: boolean;
  /** Yaw the camera looked along last frame; movement is relative to it. */
  cameraYaw: number;
}

export const IDLE: Readonly<SimInput> = Object.freeze({ moveX: 0, moveY: 0, jump: false, use: false, cameraYaw: 0 });

export interface GameEvents {
  jump: { x: number; z: number };
  land: { x: number; z: number; fall: number };
  lanternLit: { index: number; lit: number; x: number; z: number };
  zombieAlert: { x: number; z: number };
  zombieLost: { x: number; z: number };
  caught: { x: number; z: number };
  won: { lit: number };
  restart: { seed: number };
}

export interface PlayerBody extends GroundBody {
  prevX: number;
  prevY: number;
  prevZ: number;
  prevFacing: number;
  /** Highest feet height of the current airborne phase, for landing weight. */
  peak: number;
}

/** The dev-hook state shape. */
export interface GameState {
  x: number;
  y: number;
  z: number;
  grounded: boolean;
  lanterns: number;
  phase: Phase;
  zombie: [number, number];
}

const P = TUNING.player;
const ROOT_TICKS = ticksFor(CONTRACTS, TUNING.use.rootSeconds * 1000);
const flat = () => 0;

export class Sim {
  readonly layout: Layout;
  tick = 0;
  player!: PlayerBody;
  lit!: boolean[];
  litCount = 0;
  /** Ticks left of the match-strike pose; the player is rooted meanwhile. */
  rootTicks = 0;
  /** Lantern being lit by the current strike, or -1. */
  strikeIndex = -1;
  zombie!: Zombie;
  readonly events: EventQueue<GameEvents>;
  private flow!: StateMachine<Phase, PhaseSignal>;
  private readonly stepOut: GroundStep = { jumped: false, landed: false };
  private readonly collide = (p: PointXZ) => resolveCircle(this.layout, p, P.radius);

  constructor(layout: Layout) {
    this.layout = layout;
    this.events = createEventQueue<GameEvents>({ allowed: CONTRACTS.events, capacity: 256 });
    this.reset();
  }

  get phase(): Phase { return this.flow.state; }

  /** A restart is a fresh start: every field, timer and collection is rebuilt from the layout. */
  reset(): void {
    const L = this.layout, s = L.playerSpawn;
    this.tick = 0;
    this.player = {
      x: s.x, y: 0, z: s.z, vx: 0, vy: 0, vz: 0, facing: s.facing, grounded: true, coyote: 0, buffer: 0,
      prevX: s.x, prevY: 0, prevZ: s.z, prevFacing: s.facing, peak: 0,
    };
    this.lit = L.lanterns.map(() => false);
    this.litCount = 0;
    this.rootTicks = 0;
    this.strikeIndex = -1;
    this.zombie = createZombie(L.zombieSpawn.x, L.zombieSpawn.z, { x: s.x, z: s.z });
    this.flow = createStateMachine<Phase, PhaseSignal>({ initial: 'playing', transitions: { playing: { allLit: 'won', caught: 'lost' } } });
    this.events.clear();
    this.events.emit('restart', { seed: L.seed });
  }

  /** Nearest unlit lantern within use range of the player's feet, or -1. */
  nearestUnlit(): number {
    let best = -1, bestD: number = TUNING.use.range;
    this.layout.lanterns.forEach((l, i) => {
      if (this.lit[i]) return;
      const d = Math.hypot(l.x - this.player.x, l.z - this.player.z);
      if (d <= bestD) { bestD = d; best = i; }
    });
    return best;
  }

  /** Teleports the player onto the ground at (x, z), facing `facing`. */
  placePlayer(x: number, z: number, facing: number): void {
    const p = this.player;
    p.x = p.prevX = x;
    p.z = p.prevZ = z;
    p.y = p.prevY = 0;
    p.vx = p.vy = p.vz = 0;
    p.facing = p.prevFacing = facing;
    p.grounded = true;
    p.coyote = p.buffer = 0;
    p.peak = 0;
    this.rootTicks = 0;
    this.strikeIndex = -1;
  }

  placeZombie(x: number, z: number): void { placeZombie(this.zombie, x, z); }

  setZombiePaused(paused: boolean): void { this.zombie.paused = paused; }

  step(input: SimInput): void {
    this.tick++;
    this.events.tick = this.tick;
    const p = this.player, playing = this.flow.state === 'playing';
    p.prevX = p.x; p.prevY = p.y; p.prevZ = p.z; p.prevFacing = p.facing;

    // input: rooted while striking a match, and no control after the game ends.
    const free = playing && this.rootTicks === 0;
    const ground: GroundInput = {
      moveX: free ? input.moveX : 0, moveY: free ? input.moveY : 0, sprint: false,
      jump: free && input.jump, cameraYaw: input.cameraYaw, faceCamera: false,
    };

    // movement
    const wasGrounded = p.grounded;
    const out = stepGround(p, ground, P.ground, DT, flat, this.collide, this.stepOut);
    if (!p.grounded) p.peak = Math.max(p.peak, p.y);
    if (out.jumped) this.events.emit('jump', { x: p.x, z: p.z });
    if (out.landed && !wasGrounded) { this.events.emit('land', { x: p.x, z: p.z, fall: p.peak }); p.peak = 0; }
    if (this.rootTicks > 0 && --this.rootTicks === 0) this.strikeIndex = -1;
    if (!playing) {
      const zb = this.zombie;
      zb.prevX = zb.agent.x; zb.prevZ = zb.agent.y; zb.prevFacing = zb.facing; zb.speed = 0;
      return;
    }

    // interaction
    if (input.use && this.rootTicks === 0) {
      const i = this.nearestUnlit();
      if (i >= 0) {
        const l = this.layout.lanterns[i] as { x: number; z: number };
        this.lit[i] = true;
        this.litCount++;
        this.rootTicks = ROOT_TICKS;
        this.strikeIndex = i;
        this.events.emit('lanternLit', { index: i, lit: this.litCount, x: l.x, z: l.z });
        // The flare is loud: the zombie learns where you are.
        alertZombie(this.zombie, p.x, p.z);
      }
    }

    // ai
    const seen = stepZombie(this.zombie, { layout: this.layout, tick: this.tick, player: p, lit: this.litCount }, DT);
    const za = this.zombie.agent;
    if (seen) this.events.emit(seen, { x: za.x, z: za.y });

    // rules: the sixth light wins before the zombie's touch is counted in the same tick.
    if (this.litCount >= this.layout.lanterns.length) {
      this.flow.send('allLit');
      this.events.emit('won', { lit: this.litCount });
    } else if (!this.zombie.paused && Math.hypot(za.x - p.x, za.y - p.z) <= TUNING.zombie.catchRadius) {
      this.flow.send('caught');
      this.events.emit('caught', { x: p.x, z: p.z });
    }
  }

  /** Fresh plain object for the dev hook and tests. */
  state(): GameState {
    const p = this.player, z = this.zombie.agent;
    return { x: p.x, y: p.y, z: p.z, grounded: p.grounded, lanterns: this.litCount, phase: this.flow.state, zombie: [z.x, z.y] };
  }
}
