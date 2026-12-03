// Runs the language-neutral fixtures in library/gamedna/modules/<category>/<name>/fixtures.json against
// the TypeScript reference implementation. The same file format is read by the portability runner in
// evaluations/portability/, so a port in another language is checked against the same expected values.
//
// A case is either:
//   { id, call, args, expect }                       a pure function call; expect is compared to its result
//   { id, scenario, create, steps }                  a stateful scenario; each step checks what it returns
// Numbers are compared with fx.tolerance (absolute). Strings, booleans, null and arrays are compared exactly
// or element by element. Unknown scenarios are reported as skipped, never as passed.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const repo = path.resolve(import.meta.dirname, '..');
const base = path.join(repo, 'library', 'gamedna', 'modules');

/** Every fixtures.json in the module tree, sorted. */
export const FIXTURE_FILES = [];
for (const cat of readdirSync(base).sort()) for (const name of readdirSync(path.join(base, cat)).sort()) {
  const file = path.join(base, cat, name, 'fixtures.json');
  if (existsSync(file)) FIXTURE_FILES.push(file);
}

function near(actual, expected, tol, where) {
  if (typeof expected === 'number') {
    if (typeof actual !== 'number' || !Number.isFinite(actual) || Math.abs(actual - expected) > tol) throw new Error(`${where}: expected ${expected}, got ${actual}`);
    return;
  }
  if (Array.isArray(expected)) {
    if (!Array.isArray(actual) || actual.length !== expected.length) throw new Error(`${where}: expected array ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
    expected.forEach((e, i) => near(actual[i], e, tol, `${where}[${i}]`));
    return;
  }
  if (expected !== null && typeof expected === 'object') {
    for (const [k, v] of Object.entries(expected)) near(actual?.[k], v, tol, `${where}.${k}`);
    return;
  }
  if (actual !== expected) throw new Error(`${where}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}

function runHealth(impl, c, tol) {
  const h = impl.createHealth(c.create);
  c.steps.forEach((s, i) => {
    const where = `${c.id}#${i}`;
    if (s.op === 'damage') near(h.damage(s.amount), s.expect, tol, where);
    else if (s.op === 'heal') near(h.heal(s.amount), s.expect, tol, where);
    else if (s.op === 'tick') for (let k = 0; k < (s.times ?? 1); k++) h.tick();
    else if (s.op === 'expect') near({ current: h.current, alive: h.alive }, { current: s.current, alive: s.alive }, tol, where);
    else throw new Error(`${where}: unknown op ${s.op}`);
  });
}

function runVoices(impl, c, tol) {
  const v = impl.createVoices(c.create);
  c.steps.forEach((s, i) => {
    const where = `${c.id}#${i}`;
    if (s.op === 'play') {
      const r = v.play(s.key, s.priority);
      near({ accepted: r.accepted, stolen: r.stolen?.key ?? null }, s.expect, tol, where);
    } else if (s.op === 'active') {
      near(v.active().map((x) => x.key), s.keys, tol, where);
    } else throw new Error(`${where}: unknown op ${s.op}`);
  });
}

/**
 * A generic stateful case: `construct` names an exported function (called, or used with `new` when
 * `construct.new` is true) and `steps` act on the object: `method` calls a method (its result is
 * checked against `expect` when given), `get` reads a property.
 */
function runConstruct(impl, c, tol) {
  const C = impl[c.construct.fn];
  if (typeof C !== 'function') throw new Error(`${c.id}: no exported ${c.construct.fn}`);
  const obj = c.construct.new ? new C(...(c.construct.args ?? [])) : C(...(c.construct.args ?? []));
  c.steps.forEach((step, i) => {
    const where = `${c.id}#${i}`;
    let got;
    if (step.method) {
      if (typeof obj[step.method] !== 'function') throw new Error(`${where}: no method ${step.method}`);
      got = obj[step.method](...(step.args ?? []));
    } else if (step.get) {
      got = obj[step.get];
    } else {
      throw new Error(`${where}: a step needs method or get`);
    }
    if (step.expect !== undefined) near(got, step.expect, tol, where);
  });
}

/** Runs one fixtures file. Returns counts and the failures, one per failing case. */
export async function runFixtureFile(file) {
  const fx = JSON.parse(readFileSync(file, 'utf8'));
  const impl = await import(pathToFileURL(path.join(path.dirname(file), 'implementation.ts')).href);
  const tol = fx.tolerance ?? 0;
  const failures = [];
  let passed = 0, skipped = 0;
  for (const c of fx.cases) {
    try {
      if (c.call) {
        const fn = impl[c.call];
        if (typeof fn !== 'function') throw new Error(`${c.id}: no exported function ${c.call}`);
        near(fn(...c.args), c.expect, tol, c.id);
      } else if (c.scenario === 'health') runHealth(impl, c, tol);
      else if (c.scenario === 'voices') runVoices(impl, c, tol);
      else if (c.construct) runConstruct(impl, c, tol);
      else { skipped++; continue; }
      passed++;
    } catch (e) {
      failures.push({ id: c.id, error: e instanceof Error ? e.message : String(e) });
    }
  }
  return { module: fx.module, passed, skipped, failures };
}
