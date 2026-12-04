// Best-first search over held-input macros. Proves a level goal is reachable in the real sim.
import { Sim, type SimInput } from '../src/game/sim';
import type { LevelDef } from '../src/game/levels';

export const HOLD = Number(process.env.HOLD ?? 6);
const TICK_WEIGHT = Number(process.env.TW ?? 0.15);
const ACTIONS: { dir: number; flip: boolean }[] = [];
for (const dir of [1, 0, -1]) for (const flip of [false, true]) ACTIONS.push({ dir, flip });

export type Goal = { kind: 'win' } | { kind: 'candy'; index: number } | { kind: 'checkpoint'; index: number };

export interface SolveResult { ok: boolean; inputs: SimInput[]; expanded: number; end?: string }

function gcd(a: number, b: number): number { return b ? gcd(b, a % b) : a; }

class Heap<T> {
  private a: { p: number; v: T }[] = [];
  get size() { return this.a.length; }
  push(p: number, v: T) {
    const a = this.a; a.push({ p, v }); let i = a.length - 1;
    while (i > 0) { const j = (i - 1) >> 1; if (a[j].p <= a[i].p) break; [a[i], a[j]] = [a[j], a[i]]; i = j; }
  }
  pop(): T {
    const a = this.a; const top = a[0]; const last = a.pop()!;
    if (a.length) {
      a[0] = last; let i = 0;
      for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && a[l].p < a[m].p) m = l; if (r < a.length && a[r].p < a[m].p) m = r; if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; i = m; }
    }
    return top.v;
  }
}

interface Node { state: string; parent: Node | null; action: number; ticks: number; steps: number }

export function solve(level: LevelDef, goal: Goal, fromState?: string, maxNodes = 600000): SolveResult {
  const sim = new Sim(level);
  if (fromState) sim.load(fromState);
  const periods = [...sim.platforms.map((p) => p.period), ...sim.bats.map((b) => b.period)];
  const lcm = periods.reduce((l, p) => (l * p) / gcd(l, p), 1);
  const target = goal.kind === 'win' ? { x: sim.exit.x + sim.exit.w / 2, y: sim.exit.y + sim.exit.h / 2 } : goal.kind === 'candy' ? sim.candies[goal.index] : sim.checkpoints[goal.index];
  const done = () => (goal.kind === 'win' ? sim.won : goal.kind === 'candy' ? sim.candies[goal.index].taken : sim.checkpoints[goal.index].active);
  const key = () => {
    const p = sim.p;
    const orbs = sim.orbs.reduce((m, o, i) => m | ((o.cool > 0 ? 1 : 0) << i), 0);
    return `${Math.round(p.x / 4)},${Math.round(p.y / 4)},${Math.round(p.vx)},${Math.round(p.vy / 2)},${p.g},${p.grounded ? 1 : 0},${p.airFlip ? 1 : 0},${orbs},${periods.length ? Math.floor((sim.tick % lcm) / HOLD) : 0}`;
  };
  const seen = new Set<string>();
  const heap = new Heap<Node>();
  const root: Node = { state: sim.save(), parent: null, action: -1, ticks: 0, steps: 0 };
  heap.push(0, root);
  seen.add(key());
  let expanded = 0;
  while (heap.size && expanded < maxNodes) {
    const node = heap.pop();
    expanded++;
    for (let a = 0; a < ACTIONS.length; a++) {
      sim.load(node.state);
      const act = ACTIONS[a];
      let dead = false;
      let steps = 0;
      for (let t = 0; t < HOLD; t++) {
        steps++;
        sim.step({ left: act.dir < 0, right: act.dir > 0, flip: act.flip && t === 0 });
        if (sim.p.dead > 0) { dead = true; break; }
        if (done()) break;
      }
      if (dead) continue;
      const child: Node = { state: sim.save(), parent: node, action: a, ticks: node.ticks + steps, steps };
      if (done()) return { ok: true, inputs: unroll(child), expanded, end: child.state };
      const k = key();
      if (seen.has(k)) continue;
      seen.add(k);
      const p = sim.p;
      const d = Math.hypot(p.x + p.w / 2 - target.x, p.y + p.h / 2 - target.y);
      heap.push(d + child.ticks * TICK_WEIGHT, child);
    }
  }
  return { ok: false, inputs: [], expanded };
}

function unroll(n: Node): SimInput[] {
  const acts: Node[] = [];
  for (let c: Node | null = n; c && c.parent; c = c.parent) acts.push(c);
  acts.reverse();
  const out: SimInput[] = [];
  for (const nd of acts) {
    const act = ACTIONS[nd.action];
    for (let t = 0; t < nd.steps; t++) out.push({ left: act.dir < 0, right: act.dir > 0, flip: act.flip && t === 0 });
  }
  return out;
}

/** Replays inputs from a fresh level and reports whether the run won without dying. */
export function replay(level: LevelDef, inputs: SimInput[]): { won: boolean; deaths: number; ticks: number; sim: Sim } {
  const sim = new Sim(level);
  let i = 0;
  for (; i < inputs.length && !sim.won; i++) sim.step(inputs[i]);
  return { won: sim.won, deaths: sim.deaths, ticks: i, sim };
}

/** Solves a level through its checkpoints in order, then the exit. */
export function solveChain(level: LevelDef, goals: Goal[], maxNodes = 400000): SolveResult & { failedAt?: number } {
  let state: string | undefined;
  const inputs: SimInput[] = [];
  let expanded = 0;
  for (let i = 0; i < goals.length; i++) {
    const r = solve(level, goals[i], state, maxNodes);
    expanded += r.expanded;
    if (!r.ok) return { ok: false, inputs, expanded, failedAt: i };
    inputs.push(...r.inputs);
    state = r.end;
  }
  return { ok: true, inputs, expanded, end: state };
}