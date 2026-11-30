// The pure game simulation. No three.js, no DOM: everything here runs under
// vitest. The renderer and input layers read from and drive this class.
//
// Coordinates are in metres. The player's facing yaw follows three.js
// convention: forward is (sin yaw, 0, cos yaw). `y` is the feet height above
// the ground plane (0 while walking, positive mid-jump).

import { generateLayout } from './layout';
import {
  clampToBounds,
  resolveAgainstHouses,
  type Vec2Mut,
} from './collision';
import { findPath, NavGrid } from './nav';
import { clamp, dist } from './mathutils';
import type { GameInput, Layout, Phase, Vec2 } from './types';

export const CONFIG = {
  playerRadius: 0.35,
  playerHeight: 1.8,
  zombieRadius: 0.4,
  moveSpeed: 4.6, // m/s on foot
  zombieSpeed: 3.25, // m/s — a touch slower than the player, but relentless
  gravity: 20, // m/s^2
  jumpSpeed: 6.2, // m/s initial — ~0.95 m peak
  useRadius: 2.2, // m — how close to light a lantern
  catchRadius: 0.95, // m — zombie this close ends the run
  lanternCount: 6,
  navPad: 0.35,
  navCell: 1,
  pathInterval: 0.3, // s between zombie path recomputes
};

export interface PlayerState {
  x: number;
  y: number;
  z: number;
  vy: number;
  yaw: number;
  grounded: boolean;
}

export interface PublicState {
  x: number;
  y: number;
  z: number;
  grounded: boolean;
  lanterns: number;
  phase: Phase;
  zombie: [number, number];
}

export class Game {
  readonly layout: Layout;
  readonly player: PlayerState;
  readonly zombie: Vec2Mut;
  readonly lanternsLit: boolean[];
  phase: Phase = 'playing';

  private readonly nav: NavGrid;
  private zombiePaused = false;
  private path: Vec2[] = [];
  private pathTimer = 0;
  /** How far the player walked this step; the renderer uses it for bob. */
  lastMoveDist = 0;
  /** Set true on the frame a lantern is lit; the renderer plays a chime. */
  justLit = false;

  constructor(layout: Layout) {
    this.layout = layout;
    this.player = {
      x: layout.playerStart.x,
      y: 0,
      z: layout.playerStart.z,
      vy: 0,
      yaw: layout.playerStart.facing,
      grounded: true,
    };
    this.zombie = { x: layout.zombieStart.x, z: layout.zombieStart.z };
    this.lanternsLit = new Array(CONFIG.lanternCount).fill(false);
    this.nav = new NavGrid(
      layout.bounds,
      layout.houses,
      CONFIG.navPad,
      CONFIG.navCell,
    );
  }

  get lanternCountLit(): number {
    let n = 0;
    for (const lit of this.lanternsLit) if (lit) n++;
    return n;
  }

  get state(): PublicState {
    return {
      x: this.player.x,
      y: this.player.y,
      z: this.player.z,
      grounded: this.player.grounded,
      lanterns: this.lanternCountLit,
      phase: this.phase,
      zombie: [this.zombie.x, this.zombie.z],
    };
  }

  /** Advance the simulation by `dt` seconds under the given controls. */
  step(dt: number, input: GameInput): void {
    this.justLit = false;
    this.lastMoveDist = 0;
    if (this.phase !== 'playing') return;
    // Guard against huge frame gaps (tab switches) blowing up integration.
    dt = clamp(dt, 0, 0.05);

    this.player.yaw += input.yawDelta;

    this.updatePlayer(dt, input);
    if (input.use) this.tryLightLantern();
    if (!this.zombiePaused) this.updateZombie(dt);

    this.checkCatch();
  }

  private updatePlayer(dt: number, input: GameInput): void {
    const { player } = this;
    const sinY = Math.sin(player.yaw);
    const cosY = Math.cos(player.yaw);
    // Forward is (sin, 0, cos); right is its 90° clockwise turn.
    const fx = sinY;
    const fz = cosY;
    const rx = cosY;
    const rz = -sinY;

    let mx = fx * input.forward + rx * input.right;
    let mz = fz * input.forward + rz * input.right;
    const len = Math.hypot(mx, mz);
    if (len > 1e-6) {
      mx /= len;
      mz /= len;
    } else {
      mx = 0;
      mz = 0;
    }

    const speed = CONFIG.moveSpeed;
    const beforeX = player.x;
    const beforeZ = player.z;
    const next: Vec2Mut = {
      x: player.x + mx * speed * dt,
      z: player.z + mz * speed * dt,
    };
    resolveAgainstHouses(next, CONFIG.playerRadius, this.layout.houses);
    clampToBounds(next, CONFIG.playerRadius, this.layout.bounds);
    player.x = next.x;
    player.z = next.z;
    this.lastMoveDist = dist(beforeX, beforeZ, player.x, player.z);

    // Jump + gravity on the vertical axis.
    if (input.jump && player.grounded) {
      player.vy = CONFIG.jumpSpeed;
      player.grounded = false;
    }
    if (!player.grounded) {
      player.vy -= CONFIG.gravity * dt;
      player.y += player.vy * dt;
      if (player.y <= 0) {
        player.y = 0;
        player.vy = 0;
        player.grounded = true;
      }
    }
  }

  private tryLightLantern(): void {
    const { lanterns } = this.layout;
    let bestIdx = -1;
    let bestD = CONFIG.useRadius;
    for (let i = 0; i < lanterns.length; i++) {
      if (this.lanternsLit[i]) continue;
      const d = dist(this.player.x, this.player.z, lanterns[i].x, lanterns[i].z);
      if (d <= bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    if (bestIdx >= 0) {
      this.lanternsLit[bestIdx] = true;
      this.justLit = true;
      if (this.lanternCountLit >= CONFIG.lanternCount) this.phase = 'won';
    }
  }

  /** Index of the nearest unlit lantern within use range, or -1. */
  nearestLightableLantern(): number {
    let bestIdx = -1;
    let bestD = CONFIG.useRadius;
    const { lanterns } = this.layout;
    for (let i = 0; i < lanterns.length; i++) {
      if (this.lanternsLit[i]) continue;
      const d = dist(this.player.x, this.player.z, lanterns[i].x, lanterns[i].z);
      if (d <= bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  private updateZombie(dt: number): void {
    this.pathTimer -= dt;
    if (this.pathTimer <= 0 || this.path.length === 0) {
      this.pathTimer = CONFIG.pathInterval;
      const p =
        findPath(this.nav, this.zombie.x, this.zombie.z, this.player.x, this.player.z) ??
        [];
      this.path = p;
    }

    // Drop waypoints we've already reached.
    while (
      this.path.length > 0 &&
      dist(this.zombie.x, this.zombie.z, this.path[0].x, this.path[0].z) < 0.6
    ) {
      this.path.shift();
    }

    // Head toward the next waypoint, or straight at the player if the path is
    // empty (open ground or final approach).
    const target =
      this.path.length > 0 ? this.path[0] : { x: this.player.x, z: this.player.z };
    let dx = target.x - this.zombie.x;
    let dz = target.z - this.zombie.z;
    const len = Math.hypot(dx, dz);
    if (len > 1e-6) {
      dx /= len;
      dz /= len;
    }

    const next: Vec2Mut = {
      x: this.zombie.x + dx * CONFIG.zombieSpeed * dt,
      z: this.zombie.z + dz * CONFIG.zombieSpeed * dt,
    };
    resolveAgainstHouses(next, CONFIG.zombieRadius, this.layout.houses);
    clampToBounds(next, CONFIG.zombieRadius, this.layout.bounds);
    this.zombie.x = next.x;
    this.zombie.z = next.z;
  }

  private checkCatch(): void {
    if (this.phase !== 'playing') return;
    const d = dist(this.player.x, this.player.z, this.zombie.x, this.zombie.z);
    // A mid-air player is only safe from a ground-bound zombie if clearly above it.
    const vertical = this.player.y;
    if (d < CONFIG.catchRadius && vertical < 1.0) {
      this.phase = 'lost';
    }
  }

  // ---- Dev / test hooks -------------------------------------------------

  /** Teleport the player onto the ground at (x, z) facing yaw `facing`. */
  place(x: number, z: number, facing: number): void {
    this.player.x = x;
    this.player.z = z;
    this.player.y = 0;
    this.player.vy = 0;
    this.player.grounded = true;
    this.player.yaw = facing;
  }

  placeZombie(x: number, z: number): void {
    this.zombie.x = x;
    this.zombie.z = z;
    this.path = [];
    this.pathTimer = 0;
  }

  pauseZombie(paused: boolean): void {
    this.zombiePaused = paused;
  }

  isZombiePaused(): boolean {
    return this.zombiePaused;
  }

  /** Reset to the starting state for this layout (same seed → same village). */
  reset(): void {
    this.player.x = this.layout.playerStart.x;
    this.player.y = 0;
    this.player.z = this.layout.playerStart.z;
    this.player.vy = 0;
    this.player.yaw = this.layout.playerStart.facing;
    this.player.grounded = true;
    this.zombie.x = this.layout.zombieStart.x;
    this.zombie.z = this.layout.zombieStart.z;
    for (let i = 0; i < this.lanternsLit.length; i++) this.lanternsLit[i] = false;
    this.phase = 'playing';
    this.path = [];
    this.pathTimer = 0;
    this.zombiePaused = false;
    this.justLit = false;
    this.lastMoveDist = 0;
  }

  houses(): Array<{ x: number; z: number; w: number; d: number; rot: number }> {
    return this.layout.houses.map((h) => ({
      x: h.x,
      z: h.z,
      w: h.w,
      d: h.d,
      rot: h.rot,
    }));
  }
}

/** Build a fresh game from a seed string (as read from `?seed=`). */
export function createGame(seedInput: string | null | undefined): Game {
  return new Game(generateLayout(seedInput));
}
