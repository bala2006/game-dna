import { generateLayout, insideBox, type Layout } from '../src/layout.js';
import { IDLE, Sim, type SimInput } from '../src/sim.js';

const cache = new Map<number, Layout>();

/** Layouts are immutable, so tests share one per seed. */
export function layoutFor(seed: number): Layout {
  let l = cache.get(seed);
  if (!l) cache.set(seed, (l = generateLayout(seed)));
  return l;
}

export function newSim(seed: number, { zombiePaused = false } = {}): Sim {
  const sim = new Sim(layoutFor(seed));
  sim.setZombiePaused(zombiePaused);
  return sim;
}

export const input = (over: Partial<SimInput> = {}): SimInput => ({ ...IDLE, ...over });

/** Steps `ticks` times with the same input; `each` runs after every tick. */
export function run(sim: Sim, ticks: number, over: Partial<SimInput> = {}, each?: (tick: number) => void): void {
  const i = input(over);
  for (let t = 0; t < ticks; t++) {
    sim.step(i);
    each?.(t);
  }
}

/** Presses a button for exactly one tick, as the input latch delivers it. */
export function press(sim: Sim, button: 'jump' | 'use', over: Partial<SimInput> = {}): void {
  sim.step(input({ ...over, [button]: true }));
}

export function insideAnyBox(layout: Layout, x: number, z: number): number {
  return layout.boxes.findIndex((b) => insideBox(b, x, z));
}

/** Seeded generator for test inputs, independent from the game's streams. */
export function testRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const SEEDS = [1, 2, 3, 7, 42, 101, 2024, 31337];
