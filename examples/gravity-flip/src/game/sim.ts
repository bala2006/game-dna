// Pure fixed-step simulation (60 Hz). No Phaser import: runs in Node for level verification.
import type { LevelDef } from './levels';

export const TILE = 32;
export const TICK_HZ = 60;

export const TUNING = {
  runSpeed: 3.3,
  groundAccel: 0.75,
  airAccel: 0.5,
  groundFriction: 0.6,
  airFriction: 0.25,
  gravity: 0.42,
  maxFall: 8,
  flipKick: 1.2,
  coyoteTicks: 6,
  bufferTicks: 7,
  deathTicks: 46,
  orbCooldown: 150,
  playerW: 20,
  playerH: 26,
  batRadius: 10,
  platformH: 14,
};

export interface Rect { x: number; y: number; w: number; h: number }
export type SpikeDir = 'up' | 'down' | 'left' | 'right';
export interface Spike extends Rect { col: number; row: number; dir: SpikeDir }
export interface Pickup { x: number; y: number; col: number; row: number; taken: boolean }
export interface Checkpoint { col: number; row: number; g: 1 | -1; active: boolean; x: number; y: number }
export interface Orb { x: number; y: number; cool: number }
export interface Platform { x: number; y: number; w: number; h: number; vx: number; vy: number; ox: number; oy: number; dx: number; dy: number; period: number; phase: number }
export interface Bat { x: number; y: number; ox: number; oy: number; dx: number; dy: number; period: number; phase: number; vx: number }

export interface SimInput { left: boolean; right: boolean; flip: boolean }

export type SimEventType = 'flip' | 'land' | 'candy' | 'checkpoint' | 'death' | 'respawn' | 'orb' | 'win';
export interface SimEvent { type: SimEventType; x: number; y: number; g: number; v?: number }

export interface Player {
  x: number; y: number; vx: number; vy: number; w: number; h: number;
  g: 1 | -1; grounded: boolean; coyote: number; riding: number; facing: 1 | -1;
  airFlip: boolean; buffer: number; dead: number;
}

const EPS = 0.001;

function overlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function wave(tick: number, period: number, phase: number): number {
  return (1 - Math.cos(((tick + phase * period) / period) * Math.PI * 2)) / 2;
}

export class Sim {
  readonly cols: number;
  readonly rows: number;
  readonly width: number;
  readonly height: number;
  readonly solid: Uint8Array;
  readonly spikes: Spike[] = [];
  readonly candies: Pickup[] = [];
  readonly checkpoints: Checkpoint[] = [];
  readonly orbs: Orb[] = [];
  readonly platforms: Platform[] = [];
  readonly bats: Bat[] = [];
  exit: Rect & { col: number; row: number; g: 1 | -1 } = { x: 0, y: 0, w: 0, h: 0, col: 0, row: 0, g: 1 };
  p!: Player;
  respawn = { x: 0, y: 0, g: 1 as 1 | -1 };
  tick = 0;
  deaths = 0;
  won = false;
  events: SimEvent[] = [];

  constructor(readonly level: LevelDef) {
    const map = level.map;
    this.rows = map.length;
    this.cols = map[0].length;
    this.width = this.cols * TILE;
    this.height = this.rows * TILE;
    this.solid = new Uint8Array(this.cols * this.rows);
    for (let r = 0; r < this.rows; r++) {
      if (map[r].length !== this.cols) throw new Error(`${level.name}: row ${r} has ${map[r].length} cols, expected ${this.cols}`);
      for (let c = 0; c < this.cols; c++) if (map[r][c] === '#') this.solid[r * this.cols + c] = 1;
    }
    let start: { col: number; row: number } | null = null;
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const ch = map[r][c];
        const x = c * TILE, y = r * TILE;
        switch (ch) {
          case '^': this.spikes.push({ col: c, row: r, dir: 'up', x: x + 5, y: y + 13, w: 22, h: 19 }); break;
          case 'v': this.spikes.push({ col: c, row: r, dir: 'down', x: x + 5, y, w: 22, h: 19 }); break;
          case '>': this.spikes.push({ col: c, row: r, dir: 'right', x, y: y + 5, w: 19, h: 22 }); break;
          case '<': this.spikes.push({ col: c, row: r, dir: 'left', x: x + 13, y: y + 5, w: 19, h: 22 }); break;
          case 'C': this.candies.push({ col: c, row: r, x: x + 16, y: y + 16, taken: false }); break;
          case 'O': this.orbs.push({ x: x + 16, y: y + 16, cool: 0 }); break;
          case 'K': this.checkpoints.push({ col: c, row: r, g: this.orientation(c, r), active: false, x: x + 16, y: y + 16 }); break;
          case 'E': this.exit = { col: c, row: r, g: this.orientation(c, r), x: x + 4, y: y + 2, w: 24, h: 28 }; break;
          case 'P': start = { col: c, row: r }; break;
        }
      }
    }
    if (!start) throw new Error(`${level.name}: no start`);
    for (const d of level.platforms ?? []) {
      const pl: Platform = { x: 0, y: 0, w: d.w * TILE, h: TUNING.platformH, vx: 0, vy: 0, ox: d.x * TILE, oy: d.y * TILE, dx: d.dx * TILE, dy: d.dy * TILE, period: d.period, phase: d.phase ?? 0 };
      this.platforms.push(pl);
    }
    for (const d of level.bats ?? []) {
      this.bats.push({ x: 0, y: 0, ox: d.x * TILE + 16, oy: d.y * TILE + 16, dx: d.dx * TILE, dy: d.dy * TILE, period: d.period, phase: d.phase ?? 0, vx: 0 });
    }
    this.placeMovers(true);
    const g = this.orientation(start.col, start.row);
    this.respawn = this.spawnPoint(start.col, start.row, g);
    this.p = this.freshPlayer();
  }

  /** Gravity for something resting in this tile: floor below → down, ceiling above → up. */
  orientation(c: number, r: number): 1 | -1 {
    if (this.isSolid(c, r + 1)) return 1;
    if (this.isSolid(c, r - 1)) return -1;
    return 1;
  }

  private spawnPoint(c: number, r: number, g: 1 | -1) {
    const x = c * TILE + (TILE - TUNING.playerW) / 2;
    const y = g === 1 ? (r + 1) * TILE - TUNING.playerH : r * TILE;
    return { x, y, g };
  }

  private freshPlayer(): Player {
    return {
      x: this.respawn.x, y: this.respawn.y, vx: 0, vy: 0, w: TUNING.playerW, h: TUNING.playerH,
      g: this.respawn.g, grounded: true, coyote: TUNING.coyoteTicks, riding: -1, facing: 1, airFlip: false, buffer: 0, dead: 0,
    };
  }

  isSolid(c: number, r: number): boolean {
    if (c < 0 || c >= this.cols) return true;
    if (r < 0 || r >= this.rows) return false;
    return this.solid[r * this.cols + c] === 1;
  }

  private rectHitsTiles(x: number, y: number, w: number, h: number): boolean {
    const c0 = Math.floor(x / TILE), c1 = Math.floor((x + w - EPS) / TILE);
    const r0 = Math.floor(y / TILE), r1 = Math.floor((y + h - EPS) / TILE);
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) if (this.isSolid(c, r)) return true;
    return false;
  }

  private placeMovers(init = false): void {
    for (const pl of this.platforms) {
      const k = wave(this.tick, pl.period, pl.phase);
      const nx = pl.ox + pl.dx * k, ny = pl.oy + pl.dy * k;
      pl.vx = init ? 0 : nx - pl.x; pl.vy = init ? 0 : ny - pl.y;
      pl.x = nx; pl.y = ny;
    }
    for (const b of this.bats) {
      const k = wave(this.tick, b.period, b.phase);
      const nx = b.ox + b.dx * k;
      b.vx = nx - b.x; b.x = nx; b.y = b.oy + b.dy * k;
    }
  }

  private emit(type: SimEventType, v?: number): void {
    this.events.push({ type, x: this.p.x + this.p.w / 2, y: this.p.y + this.p.h / 2, g: this.p.g, v });
  }

  drainEvents(): SimEvent[] { const e = this.events; this.events = []; return e; }

  /** Moves the player horizontally, stopping at tiles and platforms. Returns true on contact. */
  private moveX(dx: number, skip = -1): boolean {
    const p = this.p;
    if (dx === 0) return false;
    const prevX = p.x;
    p.x += dx;
    let hit = false;
    if (dx > 0) {
      const col = Math.floor((p.x + p.w - EPS) / TILE);
      const r0 = Math.floor(p.y / TILE), r1 = Math.floor((p.y + p.h - EPS) / TILE);
      for (let r = r0; r <= r1; r++) if (this.isSolid(col, r)) { p.x = col * TILE - p.w; hit = true; break; }
    } else {
      const col = Math.floor(p.x / TILE);
      const r0 = Math.floor(p.y / TILE), r1 = Math.floor((p.y + p.h - EPS) / TILE);
      for (let r = r0; r <= r1; r++) if (this.isSolid(col, r)) { p.x = (col + 1) * TILE; hit = true; break; }
    }
    for (let i = 0; i < this.platforms.length; i++) {
      if (i === skip) continue;
      const pl = this.platforms[i];
      if (!overlap(p, pl)) continue;
      if (dx > 0 && prevX + p.w <= pl.x + EPS + Math.max(0, -pl.vx)) { p.x = pl.x - p.w; hit = true; }
      else if (dx < 0 && prevX >= pl.x + pl.w - EPS - Math.max(0, pl.vx)) { p.x = pl.x + pl.w; hit = true; }
    }
    return hit;
  }

  /** Moves vertically. Returns the contact: 0 none, 1 hit below, -1 hit above; sets landedOn. */
  private landedOn = -1;
  private moveY(dy: number, skip = -1): number {
    const p = this.p;
    this.landedOn = -1;
    if (dy === 0) return 0;
    const prevY = p.y;
    p.y += dy;
    let hit = 0;
    const c0 = Math.floor(p.x / TILE), c1 = Math.floor((p.x + p.w - EPS) / TILE);
    if (dy > 0) {
      const row = Math.floor((p.y + p.h - EPS) / TILE);
      for (let c = c0; c <= c1; c++) if (this.isSolid(c, row)) { p.y = row * TILE - p.h; hit = 1; break; }
    } else {
      const row = Math.floor(p.y / TILE);
      for (let c = c0; c <= c1; c++) if (this.isSolid(c, row)) { p.y = (row + 1) * TILE; hit = -1; break; }
    }
    for (let i = 0; i < this.platforms.length; i++) {
      if (i === skip) continue;
      const pl = this.platforms[i];
      if (!overlap(p, pl)) continue;
      if (dy > 0 && prevY + p.h <= pl.y + EPS + Math.max(0, -pl.vy) + 0.5) { p.y = pl.y - p.h; hit = 1; this.landedOn = i; }
      else if (dy < 0 && prevY >= pl.y + pl.h - EPS - Math.max(0, pl.vy) - 0.5) { p.y = pl.y + pl.h; hit = -1; this.landedOn = i; }
    }
    return hit;
  }

  private kill(): void {
    const p = this.p;
    if (p.dead > 0 || this.won) return;
    p.dead = TUNING.deathTicks;
    this.deaths++;
    this.emit('death');
  }

  step(input: SimInput): void {
    this.tick++;
    this.placeMovers();
    for (const o of this.orbs) if (o.cool > 0) o.cool--;
    const p = this.p;
    if (this.won) return;
    if (p.dead > 0) {
      p.dead--;
      if (p.dead === 0) {
        this.p = this.freshPlayer();
        this.emit('respawn');
      }
      return;
    }

    // Ride: carry the player with the platform they stood on last tick.
    if (p.riding >= 0) {
      const pl = this.platforms[p.riding];
      this.moveX(pl.vx, p.riding);
      this.moveY(pl.vy, p.riding);
    }
    // Platforms that moved into the player push them out on the shallowest axis.
    for (let i = 0; i < this.platforms.length; i++) {
      const pl = this.platforms[i];
      if (!overlap(p, pl)) continue;
      const pushL = p.x + p.w - pl.x, pushR = pl.x + pl.w - p.x;
      const pushU = p.y + p.h - pl.y, pushD = pl.y + pl.h - p.y;
      const m = Math.min(pushL, pushR, pushU, pushD);
      if (m === pushU) { p.y = pl.y - p.h; if (p.g === 1) { p.riding = i; p.vy = 0; p.grounded = true; } }
      else if (m === pushD) { p.y = pl.y + pl.h; if (p.g === -1) { p.riding = i; p.vy = 0; p.grounded = true; } }
      else if (m === pushL) p.x = pl.x - p.w;
      else p.x = pl.x + pl.w;
    }
    if (this.rectHitsTiles(p.x, p.y, p.w, p.h)) { this.kill(); return; }

    // Horizontal control.
    const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const T = TUNING;
    if (dir !== 0) {
      p.facing = dir as 1 | -1;
      const a = p.grounded ? T.groundAccel : T.airAccel;
      const target = dir * T.runSpeed;
      p.vx += Math.sign(target - p.vx) * Math.min(a, Math.abs(target - p.vx));
    } else {
      const f = p.grounded ? T.groundFriction : T.airFriction;
      p.vx -= Math.sign(p.vx) * Math.min(f, Math.abs(p.vx));
    }

    // Gravity flip with coyote time and input buffer; spirit orbs grant one mid-air flip.
    if (input.flip) p.buffer = T.bufferTicks;
    else if (p.buffer > 0) p.buffer--;
    const canGround = p.grounded || p.coyote > 0;
    if (p.buffer > 0 && (canGround || p.airFlip)) {
      if (!canGround) p.airFlip = false;
      p.g = (p.g === 1 ? -1 : 1);
      p.vy = p.g * T.flipKick;
      p.grounded = false; p.coyote = 0; p.buffer = 0; p.riding = -1;
      this.emit('flip');
    }

    p.vy += T.gravity * p.g;
    if (p.vy > T.maxFall) p.vy = T.maxFall;
    if (p.vy < -T.maxFall) p.vy = -T.maxFall;

    if (this.moveX(p.vx)) p.vx = 0;
    const wasGrounded = p.grounded;
    const impact = Math.abs(p.vy);
    const hit = this.moveY(p.vy);
    if (hit !== 0 && hit === p.g) {
      p.grounded = true; p.riding = this.landedOn; p.vy = 0; p.airFlip = false;
      if (!wasGrounded) this.emit('land', impact);
    } else {
      if (hit !== 0) p.vy = 0;
      p.grounded = false; p.riding = -1;
    }
    if (p.grounded) p.coyote = T.coyoteTicks; else if (p.coyote > 0) p.coyote--;

    this.checkTriggers();
  }

  private checkTriggers(): void {
    const p = this.p;
    if (p.y > this.height + 40 || p.y + p.h < -40) { this.kill(); return; }
    for (const s of this.spikes) if (overlap(p, s)) { this.kill(); return; }
    const cx = p.x + p.w / 2, cy = p.y + p.h / 2;
    const R = TUNING.batRadius;
    for (const b of this.bats) {
      const nx = Math.max(p.x, Math.min(b.x, p.x + p.w)), ny = Math.max(p.y, Math.min(b.y, p.y + p.h));
      if ((nx - b.x) ** 2 + (ny - b.y) ** 2 < R * R) { this.kill(); return; }
    }
    for (const c of this.candies) {
      if (!c.taken && Math.abs(c.x - cx) < 20 && Math.abs(c.y - cy) < 22) { c.taken = true; this.emit('candy', this.candies.indexOf(c)); }
    }
    for (let i = 0; i < this.checkpoints.length; i++) {
      const k = this.checkpoints[i];
      if (!k.active && Math.abs(k.x - cx) < 22 && Math.abs(k.y - cy) < 24) {
        for (const o of this.checkpoints) o.active = false;
        k.active = true;
        this.respawn = this.spawnPoint(k.col, k.row, k.g);
        this.emit('checkpoint', i);
      }
    }
    for (const o of this.orbs) {
      if (o.cool === 0 && !p.airFlip && !p.grounded && Math.abs(o.x - cx) < 22 && Math.abs(o.y - cy) < 24) {
        o.cool = TUNING.orbCooldown; p.airFlip = true; p.coyote = 0;
        this.emit('orb');
      }
    }
    if (overlap(p, this.exit)) { this.won = true; p.vx = 0; this.emit('win'); }
  }

  candiesTaken(): number { return this.candies.reduce((n, c) => n + (c.taken ? 1 : 0), 0); }

  /** Copy of all mutable state, for the solver. */
  save(): string {
    return JSON.stringify({ p: this.p, r: this.respawn, t: this.tick, d: this.deaths, w: this.won, c: this.candies.map((c) => c.taken), k: this.checkpoints.map((k) => k.active), o: this.orbs.map((o) => o.cool) });
  }

  load(s: string): void {
    const o = JSON.parse(s);
    this.p = o.p; this.respawn = o.r; this.tick = o.t; this.deaths = o.d; this.won = o.w;
    o.c.forEach((v: boolean, i: number) => (this.candies[i].taken = v));
    o.k.forEach((v: boolean, i: number) => (this.checkpoints[i].active = v));
    o.o.forEach((v: number, i: number) => (this.orbs[i].cool = v));
    // Recompute mover positions for this tick, then velocities for this tick.
    const t = this.tick;
    this.tick = t - 1; this.placeMovers(true); this.tick = t; this.placeMovers();
    this.events = [];
  }
}
