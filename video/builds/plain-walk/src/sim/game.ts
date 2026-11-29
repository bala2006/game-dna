// Game rules: markers, collect reach, timer, pause, reset, finish-once.

export const REACH = 1.2; // metres
/** The player's body centre is this far above the feet; reach is measured from it. */
export const BODY_CENTER = 0.9;

export interface MarkerState {
  x: number;
  y: number;
  z: number;
  collected: boolean;
}

export function markerDistance(px: number, py: number, pz: number, m: { x: number; y: number; z: number }): number {
  return Math.hypot(m.x - px, m.y - (py + BODY_CENTER), m.z - pz);
}

export class Game {
  readonly markers: MarkerState[];
  count = 0;
  time = 0;
  started = false;
  paused = false;
  finished = false;
  /** How many times the finish happened (must only ever be 0 or 1 per run). */
  finishEvents = 0;
  finishTime = 0;
  onFinish: ((time: number) => void) | null = null;
  onCollect: ((index: number, count: number) => void) | null = null;

  constructor(spots: readonly { x: number; y: number; z: number }[]) {
    this.markers = spots.map((s) => ({ x: s.x, y: s.y, z: s.z, collected: false }));
  }

  get total(): number {
    return this.markers.length;
  }

  reset(): void {
    for (const m of this.markers) m.collected = false;
    this.count = 0;
    this.time = 0;
    this.started = false;
    this.paused = false;
    this.finished = false;
    this.finishEvents = 0;
    this.finishTime = 0;
  }

  /** Timer begins on the player's first move or action. */
  start(): void {
    if (!this.paused && !this.finished) this.started = true;
  }

  setPaused(p: boolean): void {
    if (this.finished) return;
    this.paused = p;
  }

  tick(dt: number): void {
    if (this.started && !this.paused && !this.finished) this.time += dt;
  }

  /** Index of the nearest uncollected marker within reach of a player whose feet are at (px,py,pz), or -1. */
  inReach(px: number, py: number, pz: number): number {
    let best = -1;
    let bd = Infinity;
    this.markers.forEach((m, i) => {
      if (m.collected) return;
      const d = markerDistance(px, py, pz, m);
      if (d <= REACH && d < bd) {
        bd = d;
        best = i;
      }
    });
    return best;
  }

  /** Called only when the player presses interact. Returns the collected marker index or -1. */
  interact(px: number, py: number, pz: number): number {
    if (this.paused || this.finished) return -1;
    const i = this.inReach(px, py, pz);
    if (i < 0) return -1;
    this.started = true;
    this.markers[i].collected = true;
    this.count++;
    this.onCollect?.(i, this.count);
    if (this.count === this.markers.length && !this.finished) {
      this.finished = true;
      this.finishEvents++;
      this.finishTime = this.time;
      this.onFinish?.(this.time);
    }
    return i;
  }
}

export function formatTime(t: number): string {
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${String(m).padStart(2, '0')}:${s.toFixed(1).padStart(4, '0')}`;
}
