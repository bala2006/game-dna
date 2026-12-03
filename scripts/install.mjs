#!/usr/bin/env node
// Installs GameDNA into a coding agent host. Dependency-free Node.js 22+. Works on Windows, macOS and Linux.
//
//   node scripts/install.mjs --host kiro --project ./my-game
//   node scripts/install.mjs --host codex --global
//   node scripts/install.mjs --host claude-code --global
//   node scripts/install.mjs --host all --global
//   node scripts/install.mjs --host generic --target ./skills
//   node scripts/install.mjs --host kiro --project ./my-game --status | --verify | --update | --uninstall
//
// Flags: --dry-run  --json  --force (replace edited GameDNA files)  --no-agents  --kit (project only: src/kit)
//        --home <dir> (global install root, for tests and unusual setups)  --version  --help
//
// Exit codes: 0 done. 1 a conflict was left alone, or verification failed. 2 bad usage or an error.
import { existsSync, readFileSync, statSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './build-registry.mjs';
import { installPlanned, uninstallOwned, statusOf, listFiles, INSTALLER_VERSION, safeRelative, assertNoSymlink } from '../integrations/common/installer.mjs';
import { ADAPTERS, HOST_IDS } from '../integrations/index.mjs';

const HOST_NAMES = [...HOST_IDS, 'generic', 'all'];

const USAGE = `usage: install.mjs --host <${HOST_NAMES.join('|')}> (--global | --project <dir> | --target <dir>)
       [--status | --verify | --update | --uninstall] [--dry-run] [--json] [--force] [--no-agents] [--kit] [--home <dir>]
       install.mjs --detect [--project <dir>] [--home <dir>]
       install.mjs --version`;

function parseArgs(argv) {
  const opts = { detect: false, host: null, global: false, project: null, target: null, dryRun: false, json: false, force: false, agents: true, kit: false, home: null, mode: 'install', help: false, version: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => {
      const v = argv[++i];
      if (v === undefined || v.startsWith('--')) throw new Error(`${a} needs a value`);
      return v;
    };
    switch (a) {
      case '--host': opts.host = next(); break;
      case '--global': opts.global = true; break;
      case '--project': opts.project = next(); break;
      case '--target': opts.target = next(); break;
      case '--home': opts.home = next(); break;
      case '--dry-run': opts.dryRun = true; break;
      case '--json': opts.json = true; break;
      case '--force': opts.force = true; break;
      case '--no-agents': opts.agents = false; break;
      case '--kit': opts.kit = true; break;
      case '--status': opts.mode = 'status'; break;
      case '--verify': opts.mode = 'verify'; break;
      case '--update': opts.mode = 'update'; break;
      case '--uninstall': opts.mode = 'uninstall'; break;
      case '--version': opts.version = true; break;
      case '--detect': opts.detect = true; break;
      case '--help': case '-h': opts.help = true; break;
      default: throw new Error(`unknown option ${a}`);
    }
  }
  return opts;
}

/** Host names this run acts on. "all" means every host that supports the chosen scope. */
export function selectHosts(opts) {
  if (!opts.host) throw new Error(`choose a host with --host (${HOST_IDS.join(', ')}, all)`);
  if (opts.host === 'all') {
    if (!opts.global) throw new Error('--host all works with --global only; name a host for a project install');
    return HOST_IDS.filter((id) => ADAPTERS[id].scopes.global);
  }
  if (!ADAPTERS[opts.host]) throw new Error(`unknown host "${opts.host}"`);
  return [opts.host];
}

/** Resolves the install base and the scope entry for one host. */
export function resolveTarget(host, opts, { home = os.homedir() } = {}) {
  const adapter = ADAPTERS[host];
  if (host === 'generic') {
    if (!opts.target) throw new Error('--host generic needs --target <dir>');
    if (opts.global || opts.project) throw new Error('--host generic installs with --target only');
    const base = path.resolve(opts.target);
    return { adapter, scope: 'target', base, skillDir: adapter.scopes.target.skillDir, agentDir: null };
  }
  if (opts.target) throw new Error(`--target is for --host generic; use --project or --global with ${host}`);
  if (opts.global === Boolean(opts.project)) throw new Error('choose exactly one of --global or --project <dir>');
  if (opts.global) {
    const base = path.resolve(opts.home ?? home);
    return { adapter, scope: 'global', base, ...adapter.scopes.global };
  }
  const base = path.resolve(opts.project);
  if (!existsSync(base) || !statSync(base).isDirectory()) throw new Error(`project folder ${base} does not exist`);
  if (path.resolve(base) === ROOT) throw new Error('refusing to install into the GameDNA source repository itself');
  return { adapter, scope: 'project', base, ...adapter.scopes.project };
}

/** Files one host install writes: the skill folder, the agent files, and the optional Kit copy. */
export function planFor(target, opts, root = ROOT) {
  const planned = [];
  const skillSource = path.join(root, 'distributions', 'agent-skill', 'gamedna');
  if (!existsSync(skillSource)) throw new Error('distributions/agent-skill/gamedna is missing; run node scripts/build-distributions.mjs');
  for (const rel of listFiles(skillSource)) planned.push({ from: path.join(skillSource, rel), to: `${target.skillDir}/${rel}` });
  const { adapter } = target;
  if (opts.agents && target.agentDir && adapter.agentDistribution) {
    const dir = path.join(root, adapter.agentDistribution);
    for (const rel of listFiles(dir)) planned.push({ from: path.join(dir, rel), to: `${target.agentDir}/${rel}` });
  }
  if (opts.kit) {
    if (target.scope !== 'project') throw new Error('--kit installs into a project only');
    const kitDir = path.join(root, 'distributions', 'kit', 'src');
    for (const rel of listFiles(kitDir)) planned.push({ from: path.join(kitDir, rel), to: `src/kit/${rel}` });
  }
  return planned;
}

/** Read-only: reports which host folders exist in the home folder and, when given, in a project. Writes nothing. */
export function detectHosts({ home, project }) {
  const marks = {
    kiro: ['.kiro'],
    codex: ['.codex', '.agents'],
    'claude-code': ['.claude'],
  };
  return Object.entries(marks).map(([host, names]) => {
    const present = [];
    for (const n of names) {
      if (existsSync(path.join(home, n))) present.push(`~/${n}`);
      if (project && existsSync(path.join(path.resolve(project), n))) present.push(`project/${n}`);
    }
    return { host, present };
  });
}

function version(root = ROOT) {
  return JSON.parse(readFileSync(path.join(root, 'library', 'gamedna', 'library.json'), 'utf8')).version;
}

function ensureSafe(target, planned) {
  for (const p of planned) {
    const rel = safeRelative(p.to);
    assertNoSymlink(target.base, rel);
  }
}

/** Runs one mode for one host. Returns a result object for reporting. */
export function runHost(host, opts, { root = ROOT, home } = {}) {
  const target = resolveTarget(host, opts, { home });
  const legacyRel = target.adapter.legacyManifest;
  const gamednaVersion = version(root);
  if (opts.mode === 'status') return { host, scope: target.scope, base: target.base, ...statusOf({ base: target.base, host, legacyRel }) };
  if (opts.mode === 'uninstall') {
    const r = uninstallOwned({ base: target.base, host, legacyRel, dryRun: opts.dryRun, force: opts.force });
    return { host, scope: target.scope, base: target.base, mode: 'uninstall', ...r, dryRun: opts.dryRun };
  }
  if (opts.mode === 'verify') {
    const s = statusOf({ base: target.base, host, legacyRel });
    const skillFile = path.join(target.base, target.skillDir, 'SKILL.md');
    const ok = s.installed && s.modified.length === 0 && s.missing.length === 0 && existsSync(skillFile) && /^name: gamedna$/m.test(readFileSync(skillFile, 'utf8'));
    return { host, scope: target.scope, base: target.base, mode: 'verify', ok, ...s };
  }
  // install and update are the same operation: install is idempotent and removes files it no longer plans.
  const planned = planFor(target, opts, root);
  ensureSafe(target, planned);
  const r = installPlanned({ base: target.base, host, planned, gamednaVersion, legacyRel, dryRun: opts.dryRun, force: opts.force });
  return { host, scope: target.scope, base: target.base, mode: opts.mode === 'update' ? 'update' : 'install', ...r, dryRun: opts.dryRun };
}

function describe(result) {
  const label = ADAPTERS[result.host]?.label ?? result.host;
  const where = result.base;
  if (result.mode === undefined && result.files !== undefined) {
    const lines = [`${label} (${result.scope}, ${where}): ${result.installed ? `${result.files} file(s) owned by GameDNA ${result.gamedna ?? ''}` : 'not installed'}`];
    for (const f of result.modified) lines.push(`  edited since install: ${f}`);
    for (const f of result.missing) lines.push(`  missing: ${f}`);
    return lines;
  }
  const prefix = result.dryRun ? '[dry run] ' : '';
  const counts = ['created', 'updated', 'unchanged', 'removed', 'keptUserEdits', 'conflicts', 'obsoleteKept', 'missing']
    .filter((k) => Array.isArray(result[k]))
    .map((k) => `${k}: ${result[k].length}`).join(', ');
  const lines = [`${prefix}${label} (${result.scope}, ${where}): ${result.mode} ${counts}`];
  for (const f of result.conflicts ?? []) lines.push(`  not overwritten (exists and GameDNA did not install it): ${f}`);
  for (const f of result.keptUserEdits ?? []) lines.push(`  kept your edits: ${f}`);
  for (const f of result.obsoleteKept ?? []) lines.push(`  obsolete but edited, kept: ${f}`);
  if (result.mode === 'verify') lines.push(`  verify: ${result.ok ? 'ok' : 'FAILED'}`);
  return lines;
}

export function main(argv = process.argv.slice(2), { log = console.log, err = console.error, root = ROOT, home } = {}) {
  let opts;
  try {
    opts = parseArgs(argv);
  } catch (e) {
    err(`install.mjs: ${e.message}\n${USAGE}`);
    return 2;
  }
  if (opts.help) { log(USAGE); return 0; }
  if (opts.version) { log(`gamedna ${version(root)} (installer ${INSTALLER_VERSION})`); return 0; }
  if (opts.detect) {
    const report = detectHosts({ home: opts.home ?? home ?? os.homedir(), project: opts.project });
    if (opts.json) log(JSON.stringify(report, null, 2));
    else for (const r of report) log(`${r.host}: ${r.present.length ? `found ${r.present.join(', ')}` : 'no folders found'}`);
    return 0;
  }
  let hosts;
  const results = [];
  try {
    hosts = selectHosts(opts);
    for (const host of hosts) results.push(runHost(host, opts, { root, home }));
  } catch (e) {
    err(`install.mjs: ${e.message}`);
    return 2;
  }
  if (opts.json) log(JSON.stringify(results, null, 2));
  else for (const r of results) for (const line of describe(r)) log(line);
  const bad = results.some((r) => (r.conflicts?.length ?? 0) > 0 || r.ok === false);
  return bad ? 1 : 0;
}

const isMain = import.meta.url === pathToFileURL(process.argv[1] ?? '').href;
if (isMain) process.exitCode = main();
export { USAGE };
