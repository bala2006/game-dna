/**
 * Trail Walk's rules, stepped at the contract rate. Plain state, no three.js, no DOM, no clocks.
 * Order inside a tick follows `CONTRACTS.simulation.order`: input, flow, movement, collision, rules.
 *
 * Protected rules:
 * - COLLECT-01: a marker is collected only on a tick where `interact` was pressed and the player's
 *   center is within `SCALES.interactReach` (1.2 m, on the ground plane) of the marker's center.
 * - FINISH-01: `finish` fires exactly once, on the tick the eighth marker is collected; the timer stops.
 * - SOLID-01: the player never ends a tick inside a building wall, the parked car or a tree trunk.
 */
import { CONTRACTS, DT, MARKER_COUNT, SCALES } from './contracts.js';
import type { PointXZ } from './kit/collision.js';
import { stepGround, type GroundBody, type GroundCollide, type GroundHeight, type GroundInput, type GroundStep, type GroundTuning } from './kit/controller.js';
import { createEventQueue, type AnyEvent, type EventQueue } from './kit/events.js';
import { createStateMachine, type StateMachine } from './kit/fsm.js';
import { createCollider, type Collider, type Layout } from './layout.js';

/** On-foot tuning: jog 3 m/s, sprint 5.5 m/s, 0.2 s to top speed, 0.15 s to stop, a 0.72 m hop. */
export const TUNING: GroundTuning = {
  jog: 3.0, sprint: 5.5, toTop: 0.2, toStop: 0.15, airControl: 0.3, overspeed: 1.1,
  turnTau: 0.12, turnMinSpeed: 0.3, jump: 4.6, gravity: 14.7,
};
export const STEP_UP = 0.35;
export const SNAP_DOWN = 0.35;
export const COYOTE_TICKS = 6;
export const BUFFER_TICKS = 8;

export type Phase = 'ready' | 'playing' | 'paused' | 'finished';
type FlowEvent = 'start' | 'pause' | 'resume' | 'finish';
export type View = 'third-person' | 'first-person';

/** Actions for one tick. Button fields are presses (edges) except `sprint`, which is held. */
export interface SimInput {
  moveX: number;
  moveY: number;
  sprint: boolean;
  jump: boolean;
  interact: boolean;
  /** Toggle between third and first person. */
  camera: boolean;
  /** Toggle pause. */
  pause: boolean;
  /** Pause if playing (page hidden, pointer lock lost); never resumes. */
  forcePause: boolean;
  /** Resume if paused (the pause card's button); never pauses. */
  resume: boolean;
  reset: boolean;
  /** Start from the title card without moving (first click or key). */
  start: boolean;
  /** Yaw the camera looked along last frame; movement is relative to it. */
  cameraYaw: number;
}

export const idleInput = (cameraYaw = 0): SimInput => ({
  moveX: 0, moveY: 0, sprint: false, jump: false, interact: false, camera: false,
  pause: false, forcePause: false, resume: false, reset: false, start: false, cameraYaw,
});

export interface SimEvents {
  start: { tick: number };
  jump: { x: number; z: number };
  land: { x: number; z: number };
  collect: { index: number; count: number };
  finish: { ticks: number; seconds: number };
  pause: { tick: number };
  resume: { tick: number };
  view: { view: View };
}
export type SimEvent = AnyEvent<SimEvents>;

/** Plain snapshot for the HUD, the dev hook and tests. */
export interface SimState {
  x: number;
  y: number;
  z: number;
  speed: number;
  facing: number;
  grounded: boolean;
  view: View;
  count: number;
  total: number;
  collected: boolean[];
  phase: Phase;
  /** Playing time in ticks and seconds; frozen after the finish. */
  ticks: number;
  time: number;
  finished: boolean;
  /** Nearest uncollected marker within reach, or -1. The HUD prompt shows while this is not -1 during play. */
  nearMarker: number;
  seed: number;
}

/**
 * `stepGround` plus step and snap limits: rises above `STEP_UP` are rejected axis by axis, drops
 * beyond `SNAP_DOWN` become falls (character-movement skill, three.js reference).
 */
export function stepWalker(b: GroundBody, input: GroundInput, t: GroundTuning, dt: number, height: GroundHeight, solids: GroundCollide | null, out: GroundStep): GroundStep {
  const x0 = b.x, z0 = b.z, y0 = b.y, wasGrounded = b.grounded;
  const climbable = (x: number, z: number) => height(x, z) - y0 <= STEP_UP;
  const limit = (p: PointXZ): void => {
    solids?.(p);
    if (climbable(p.x, p.z)) return;
    if (climbable(p.x, z0)) p.z = z0;
    else if (climbable(x0, p.z)) p.x = x0;
    else { p.x = x0; p.z = z0; }
  };
  stepGround(b, input, t, dt, height, limit, out);
  if (wasGrounded && b.grounded && !out.jumped && y0 - b.y > SNAP_DOWN) {
    b.y = y0;
    b.vy = 0;
    b.grounded = false;
  }
  return out;
}

export class TrailSim {
  readonly layout: Layout;
  readonly collider: Collider;
  readonly events: EventQueue<SimEvents>;
  readonly flow: StateMachine<Phase, FlowEvent>;
  body!: GroundBody;
  /** Transform at the start of the last tick, for render interpolation. */
  prev = { x: 0, y: 0, z: 0, facing: 0 };
  collected: boolean[] = [];
  count = 0;
  /** Ticks spent playing; the timer. */
  ticks = 0;
  /** Every step since reset, any phase. */
  tick = 0;
  finishTick: number | null = null;
  view: View = 'third-person';
  nearMarker = -1;
  private coyote = 0;
  private buffer = 0;
  private readonly step1: GroundStep = { jumped: false, landed: false };
  private readonly radius = SCALES.playerRadius;
  private readonly reach = SCALES.interactReach;
  private readonly collide: GroundCollide;

  constructor(layout: Layout) {
    this.layout = layout;
    this.collider = createCollider(layout);
    this.collide = (p) => this.collider.resolve(p, this.radius);
    this.events = createEventQueue<SimEvents>({ allowed: CONTRACTS.events });
    this.flow = createStateMachine<Phase, FlowEvent>({
      initial: 'ready',
      transitions: {
        ready: { start: 'playing' },
        playing: { pause: 'paused', finish: 'finished' },
        paused: { resume: 'playing' },
      },
    });
    this.reset();
  }

  get phase(): Phase { return this.flow.state; }
  get speed(): number { return Math.hypot(this.body.vx, this.body.vz); }

  /** Back to the start of the same layout: every field, timer and collection rebuilt. The view is kept. */
  reset(): void {
    const { spawn, height } = this.layout;
    this.body = { x: spawn.x, y: height(spawn.x, spawn.z), z: spawn.z, vx: 0, vy: 0, vz: 0, facing: spawn.facing, grounded: true };
    this.snapPrev();
    this.collected = Array.from({ length: MARKER_COUNT }, () => false);
    this.count = 0;
    this.ticks = 0;
    this.tick = 0;
    this.finishTick = null;
    this.coyote = 0;
    this.buffer = 0;
    this.flow.reset('ready');
    this.events.clear();
    this.events.tick = 0;
    this.nearMarker = this.findNear();
  }

  step(input: SimInput): void {
    this.events.tick = this.tick;
    // input
    if (input.reset) { this.reset(); return; }
    if (input.camera) {
      this.view = this.view === 'third-person' ? 'first-person' : 'third-person';
      this.events.emit('view', { view: this.view });
    }
    // flow
    const moving = Math.hypot(input.moveX, input.moveY) > 0.1;
    if (this.phase === 'ready' && (input.start || moving || input.jump || input.interact || input.sprint)) this.send('start', 'start');
    if (this.phase === 'playing' && (input.pause || input.forcePause)) this.send('pause', 'pause');
    else if (this.phase === 'paused' && (input.pause || input.resume)) this.send('resume', 'resume');
    this.flow.tick();

    this.snapPrev();
    if (this.phase === 'playing') {
      // movement and collision
      const b = this.body;
      if (input.jump) this.buffer = BUFFER_TICKS;
      const jumpNow = this.buffer > 0 && (b.grounded || this.coyote > 0);
      if (jumpNow && !b.grounded) b.grounded = true;
      stepWalker(b, {
        moveX: input.moveX, moveY: input.moveY, sprint: input.sprint, jump: jumpNow,
        cameraYaw: input.cameraYaw, faceCamera: this.view === 'first-person',
      }, TUNING, DT, this.layout.height, this.collide, this.step1);
      if (this.step1.jumped) { this.buffer = 0; this.coyote = 0; this.events.emit('jump', { x: b.x, z: b.z }); }
      if (this.step1.landed) this.events.emit('land', { x: b.x, z: b.z });
      if (b.grounded) this.coyote = COYOTE_TICKS;
      else if (this.coyote > 0) this.coyote--;
      if (this.buffer > 0) this.buffer--;

      // rules
      this.ticks++;
      this.nearMarker = this.findNear();
      if (input.interact && this.nearMarker >= 0) this.collect(this.nearMarker);
    } else {
      this.body.vx = this.body.vz = 0;
    }
    this.nearMarker = this.findNear();
    this.tick++;
  }

  /** Removes and returns the events emitted since the last call. */
  drainEvents(): SimEvent[] {
    return this.events.drain();
  }

  /** Puts the player `distance` m from marker `i` on a free spot, facing it. Returns false for a bad index. */
  standAtMarker(i: number, distance = 0.8): boolean {
    const m = this.layout.markers[i];
    if (!m) return false;
    const from = m.approach[m.approach.length - 2] ?? { x: m.x - 1, z: m.z };
    const toward = Math.atan2(from.x - m.x, from.z - m.z);
    for (let k = 0; k < 16; k++) {
      const a = toward + (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);
      const x = m.x + Math.sin(a) * distance, z = m.z + Math.cos(a) * distance;
      if (this.collider.penetration(x, z, this.radius) > 0 || Math.hypot(x, z) > this.layout.boundsRadius) continue;
      this.place(x, z, Math.atan2(m.x - x, m.z - z));
      return true;
    }
    return false;
  }

  /** Teleports the player (a test and dev-hook setup step); interpolation snaps. */
  place(x: number, z: number, facing = this.body.facing): void {
    const b = this.body;
    b.x = x;
    b.z = z;
    b.y = this.layout.height(x, z);
    b.vx = b.vy = b.vz = 0;
    b.grounded = true;
    b.facing = facing;
    this.snapPrev();
    this.nearMarker = this.findNear();
  }

  /** Horizontal distance from the player's center to marker `i`'s center. */
  distanceToMarker(i: number): number {
    const m = this.layout.markers[i];
    return m ? Math.hypot(m.x - this.body.x, m.z - this.body.z) : Infinity;
  }

  state(): SimState {
    const b = this.body;
    return {
      x: b.x, y: b.y, z: b.z, speed: this.speed, facing: b.facing, grounded: b.grounded,
      view: this.view, count: this.count, total: MARKER_COUNT, collected: [...this.collected],
      phase: this.phase, ticks: this.ticks, time: this.ticks * DT, finished: this.finishTick !== null,
      nearMarker: this.nearMarker, seed: this.layout.seed,
    };
  }

  private collect(i: number): void {
    if (this.collected[i] || this.finishTick !== null) return;
    this.collected[i] = true;
    this.count++;
    this.events.emit('collect', { index: i, count: this.count });
    if (this.count === MARKER_COUNT && this.send('finish', null)) {
      this.finishTick = this.ticks;
      this.events.emit('finish', { ticks: this.ticks, seconds: this.ticks * DT });
    }
  }

  private send(event: FlowEvent, emit: 'start' | 'pause' | 'resume' | null): boolean {
    const moved = this.flow.send(event);
    if (moved && emit) this.events.emit(emit, { tick: this.tick });
    return moved;
  }

  private findNear(): number {
    let best = -1, bestD = Infinity;
    for (let i = 0; i < this.layout.markers.length; i++) {
      if (this.collected[i]) continue;
      const d = this.distanceToMarker(i);
      if (d <= this.reach && d < bestD) { best = i; bestD = d; }
    }
    return best;
  }

  private snapPrev(): void {
    const b = this.body;
    this.prev.x = b.x;
    this.prev.y = b.y;
    this.prev.z = b.z;
    this.prev.facing = b.facing;
  }
}
