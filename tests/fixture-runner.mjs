// Runs the language-neutral fixtures in library/gamedna/modules/<category>/<name>/fixtures.json against
// the TypeScript reference implementation. The same file format is read by the Python portability runner,
// so a port in another language is checked against the same expected values.
//
// A case is one of:
//   { id, call, args, expect, module? }                 a module function call; expect is compared to its result
//   { id, construct: { fn, args, new?, module? }, steps } a stateful case: build an object, then run steps
//   { id, scenario: 'health' | 'voices', create, steps }  legacy stateful scenarios (kept for the ports)
//
// Steps on a constructed object:
//   { method, args?, expect? }   call a method on the object
//   { get, expect }              read a property
//   { fn, module?, args?, expect? } call a module function; "$self" in args stands for the object
//
// Argument values may use these forms (resolved before the call):
//   { "$rng": seed }             createRng(seed) from math/random
//   { "$noise": seed }           createNoise(seed) from math/random
//   { "$memoryStorage": true }   memoryStorage() from persistence/save
//   { "$grid": { width, height, walls: [[x, y], ...] } }   createGrid with blocked cells from navigation/nav
//   { "$camera": true }          a three.js PerspectiveCamera
//   { "$mesh": true }            a three.js Mesh with a BoxGeometry and a MeshStandardMaterial
//   { "$node": "sequence" | "selector" | "inverter" | "action", children?, act? }   behavior tree nodes
//   { "$fn": "success" | "failure" | "running" | "zero" | "half" | "counter" | "resetCounter" }   named functions
//   { "$self": true }            the constructed object (only inside fn steps)
//   { "$var": name }             a value saved by an earlier step (see "save" below)
//   { "$object": true }          a three.js Object3D
//   { "$view": name }            a camera preset from camera/camera, such as "chase"
//   { "$node": "repeat", times, children } and "$node": "sequence" | "selector" | "inverter" | "action"
//                                behavior tree nodes; a node built from the same spec is reused within a case
//   { "$memoryStorage": { key: text } }  in-memory storage pre-filled with the given slots
//
// Extra step keys: "save": name stores the step's result for a later "$var"; "set": { field: value } assigns
// fields on the constructed object before the next step.
// Numbers are compared with fx.tolerance (absolute); strings, booleans, null and arrays exactly, element by
// element; objects by the keys the expectation names. Unknown kinds are reported as skipped, never as passed.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as THREE from 'three';

const repo = path.resolve(import.meta.dirname, '..');
const base = path.join(repo, 'library', 'gamedna', 'modules');

/** Every fixtures.json in the module tree, sorted. */
export const FIXTURE_FILES = [];
for (const cat of readdirSync(base).sort()) for (const name of readdirSync(path.join(base, cat)).sort()) {
  const file = path.join(base, cat, name, 'fixtures.json');
  if (existsSync(file)) FIXTURE_FILES.push(file);
}

/** Named functions available to fixtures through { "$fn": name }. */
const FNS = {
  success: () => 'success',
  failure: () => 'failure',
  running: () => 'running',
  zero: () => 0,
  half: () => 0.5,
  counter: () => ({ n: 0 }),
  resetCounter: (o) => { o.n = 0; },
  migrateV1: (d) => ({ ...d, lives: 3 }),
  isSaveV2: (d) => typeof d?.lives === 'number',
};

const libCache = new Map();
/** The implementation module for a module folder such as "math/random". */
async function lib(folder) {
  if (!libCache.has(folder)) libCache.set(folder, import(pathToFileURL(path.join(base, folder, 'implementation.ts')).href));
  return libCache.get(folder);
}

async function resolveValue(v, ctx) {
  if (Array.isArray(v)) {
    const out = [];
    for (const x of v) out.push(await resolveValue(x, ctx));
    return out;
  }
  if (v === null || typeof v !== 'object') return v;
  if ('$rng' in v) return (await lib('math/random')).createRng(v.$rng);
  if ('$noise' in v) return (await lib('math/random')).createNoise(v.$noise);
  if ('$memoryStorage' in v) {
    const store = (await lib('persistence/save')).memoryStorage();
    if (v.$memoryStorage && typeof v.$memoryStorage === 'object') for (const [k, x] of Object.entries(v.$memoryStorage)) store.setItem(k, x);
    return store;
  }
  if ('$fn' in v) {
    const fn = FNS[v.$fn];
    if (!fn) throw new Error(`unknown $fn ${v.$fn}`);
    return fn;
  }
  if ('$var' in v) {
    if (!(v.$var in ctx.vars)) throw new Error(`unknown $var ${v.$var}`);
    return ctx.vars[v.$var];
  }
  if ('$object' in v) return new THREE.Object3D();
  if ('$view' in v) return (await lib('camera/camera')).VIEW_PRESETS[v.$view];
  if ('$self' in v) {
    if (!ctx.self) throw new Error('$self used outside a stateful case');
    return ctx.self;
  }
  if ('$camera' in v) return new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
  if ('$mesh' in v) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial());
    return mesh;
  }
  if ('$grid' in v) {
    const nav = await lib('navigation/nav');
    const g = nav.createGrid(v.$grid.width, v.$grid.height);
    for (const [x, y] of v.$grid.walls ?? []) nav.setCost(g, x, y, 0);
    return g;
  }
  if ('$node' in v) {
    // Nodes are cached per case by their spec, so a stateful node (repeat, cooldown) keeps its memory across steps.
    const key = JSON.stringify(v);
    if (ctx.nodes.has(key)) return ctx.nodes.get(key);
    const bt = await lib('ai/behavior');
    let node;
    if (v.$node === 'action') node = bt.action(await resolveValue(v.act, ctx));
    else {
      const kids = await Promise.all((v.children ?? []).map((c) => resolveValue(c, ctx)));
      if (v.$node === 'sequence') node = bt.sequence(...kids);
      else if (v.$node === 'selector') node = bt.selector(...kids);
      else if (v.$node === 'inverter') node = bt.inverter(kids[0]);
      else if (v.$node === 'repeat') node = bt.repeat(v.times, kids[0]);
      else throw new Error(`unknown $node ${v.$node}`);
    }
    ctx.nodes.set(key, node);
    return node;
  }
  const out = {};
  for (const [k, x] of Object.entries(v)) out[k] = await resolveValue(x, ctx);
  return out;
}

function near(actual, expected, tol, where) {
  if (expected !== null && typeof expected === 'object' && !Array.isArray(expected) && '$length' in expected) {
    if (!actual || typeof actual.length !== 'number') throw new Error(`${where}: expected a length, got ${JSON.stringify(actual)}`);
    near(actual.length, expected.$length, tol, `${where}.length`);
    return;
  }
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

/** Converts a value to a comparable plain form: typed arrays become arrays, Maps become objects. */
function plain(v) {
  if (ArrayBuffer.isView(v)) return Array.from(v);
  if (v instanceof Map) return Object.fromEntries(v);
  if (v && v.isColor) return v.getHex();
  return v;
}

async function runCall(impl, c, tol, moduleFolder, ctx) {
  const mod = c.module ? await lib(c.module) : impl;
  const fn = mod[c.call];
  if (typeof fn !== 'function') throw new Error(`${c.id}: no exported function ${c.call}`);
  const args = await resolveValue(c.args ?? [], ctx);
  near(plain(await fn(...args)), c.expect, tol, c.id);
  void moduleFolder;
}

async function runConstruct(impl, c, tol, ctx) {
  const spec = c.construct;
  const mod = spec.module ? await lib(spec.module) : impl;
  const C = mod[spec.fn];
  if (typeof C !== 'function') throw new Error(`${c.id}: no exported ${spec.fn}`);
  const args = await resolveValue(spec.args ?? [], ctx);
  ctx.self = spec.new ? new C(...args) : C(...args);
  for (const [i, step] of c.steps.entries()) {
    const where = `${c.id}#${i}`;
    if (step.fn) {
      const m = step.module ? await lib(step.module) : impl;
      const fn = m[step.fn];
      if (typeof fn !== 'function') throw new Error(`${where}: no exported function ${step.fn}`);
      const args = await resolveValue(step.args ?? [], ctx);
      const r = fn(...args);
      if (step.save) ctx.vars[step.save] = r;
      if (step.expect !== undefined) near(plain(r), step.expect, tol, where);
    } else if (step.method) {
      if (typeof ctx.self[step.method] !== 'function') throw new Error(`${where}: no method ${step.method}`);
      const args = await resolveValue(step.args ?? [], ctx);
      const r = ctx.self[step.method](...args);
      if (step.save) ctx.vars[step.save] = r;
      if (step.expect !== undefined) near(plain(r), step.expect, tol, where);
    } else if (step.get) {
      near(plain(ctx.self[step.get]), step.expect, tol, where);
    } else if (step.set) {
      Object.assign(ctx.self, await resolveValue(step.set, ctx));
    } else {
      throw new Error(`${where}: a step needs fn, method or get`);
    }
  }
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

/** Runs one fixtures file. Returns counts and the failures, one per failing case. */
export async function runFixtureFile(file) {
  const fx = JSON.parse(readFileSync(file, 'utf8'));
  const folder = path.relative(base, path.dirname(file));
  const impl = await import(pathToFileURL(path.join(path.dirname(file), 'implementation.ts')).href);
  const tol = fx.tolerance ?? 0;
  const failures = [];
  let passed = 0, skipped = 0;
  for (const c of fx.cases) {
    const ctx = { self: undefined, vars: {}, nodes: new Map() };
    try {
      if (c.call) await runCall(impl, c, tol, folder, ctx);
      else if (c.scenario === 'health') runHealth(impl, c, tol);
      else if (c.scenario === 'voices') runVoices(impl, c, tol);
      else if (c.construct) await runConstruct(impl, c, tol, ctx);
      else { skipped++; continue; }
      passed++;
    } catch (e) {
      failures.push({ id: c.id, error: e instanceof Error ? e.message : String(e) });
    }
  }
  return { module: fx.module, passed, skipped, failures };
}
