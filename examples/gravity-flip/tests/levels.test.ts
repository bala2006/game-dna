// Verifies every level: the map is valid, the exit is reachable without dying, and every candy is reachable.
// The winning input sequences go to tests/solutions.json, which the browser replay in tests/smoke.ts reads.
import { afterAll, describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { LEVELS } from '../src/game/levels';
import { Sim } from '../src/game/sim';
import { solve, solveChain, replay, type Goal } from './solver';

const solutions: Record<number, string> = {};

interface LevelReport {
  line: string;
  issues: string[];
}

function verifyLevel(i: number): LevelReport {
  const lv = LEVELS[i];
  const t0 = Date.now();
  const sim = new Sim(lv);
  const issues: string[] = [];
  if (sim.candies.length !== 3) issues.push(`expected 3 candies, found ${sim.candies.length}`);
  if (lv.map.some((r) => /[^#.PEKCOv^<>]/.test(r))) issues.push('unknown map character');
  // Idle for 5 s at spawn must be safe.
  for (let t = 0; t < 300; t++) sim.step({ left: false, right: false, flip: false });
  if (sim.deaths) issues.push('player dies while idle at spawn');

  const chain: Goal[] = sim.checkpoints
    .map((k, index) => ({ k, index }))
    .sort((a, b) => a.k.x - b.k.x)
    .map(({ index }) => ({ kind: 'checkpoint', index }));
  chain.push({ kind: 'win' });
  const win = solveChain(lv, chain);
  if (!win.ok) {
    issues.push(`exit unreachable: failed at waypoint ${win.failedAt} (expanded ${win.expanded})`);
  } else {
    const r = replay(lv, win.inputs);
    if (!r.won || r.deaths) issues.push(`replay mismatch won=${r.won} deaths=${r.deaths}`);
    solutions[i] = win.inputs.map((x) => (x.left ? 'L' : x.right ? 'R' : '_') + (x.flip ? 'F' : '')).join(' ');
  }

  const candyOk: boolean[] = [];
  for (let c = 0; c < sim.candies.length; c++) {
    const res = solve(lv, { kind: 'candy', index: c });
    candyOk.push(res.ok);
    if (!res.ok) issues.push(`candy ${c} at (${sim.candies[c].col},${sim.candies[c].row}) unreachable`);
  }

  const secs = win.ok ? (win.inputs.length / 60).toFixed(1) : '-';
  const line =
    `${issues.length ? 'FAIL' : 'PASS'} L${i + 1} ${lv.name}: solution ${secs}s, ` +
    `candies ${candyOk.filter(Boolean).length}/${sim.candies.length} (${Date.now() - t0} ms)`;
  return { line, issues };
}

describe('Gravity Flip levels (REQ-4)', () => {
  for (let i = 0; i < LEVELS.length; i++) {
    it(`level ${i + 1} (${LEVELS[i].name}) has a winning route and reachable candies`, () => {
      const { line, issues } = verifyLevel(i);
      console.log(line);
      for (const issue of issues) console.log(`   - ${issue}`);
      expect(issues).toEqual([]);
    }, 120_000);
  }

  afterAll(() => {
    writeFileSync(new URL('./solutions.json', import.meta.url), JSON.stringify(solutions));
  });
});
