#!/usr/bin/env node
// Validates the canonical GameDNA library: structure, the root skill's size and discovery shape,
// role definitions, engine records, host neutrality, dependency cycles, relative paths, and whether
// the generated registry is fresh. Skill content rules come from scripts/validate-knowledge.mjs.
// Repository tooling. Prints one line per problem and exits 1 when any are found.
//
//   node scripts/validate-library.mjs [--json]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseFrontmatter, validate as validateSkills } from './validate-knowledge.mjs';
import { h2Titles, LIB, ROOT, staleRegistryFiles } from './build-registry.mjs';
import { loadModuleMeta, staleFacades } from './build-kit-facades.mjs';

export const ROOT_SKILL_TOKEN_BUDGET = 2000;
export const AGENT_SECTIONS = [
  'Identity', 'Purpose', 'Responsibilities', 'Non-responsibilities', 'Skill categories', 'Module categories',
  'Delegation criteria', 'Inputs', 'Outputs', 'File ownership', 'Verification', 'Context management', 'Failure handling',
];
export const AGENT_FIELDS = ['id', 'title', 'description', 'skills', 'modules'];
export const MODULE_SECTIONS = [
  'What it does', 'When to use', 'When not to use', 'Public interface', 'Algorithm and invariants',
  'Reuse and customization', 'Porting notes', 'Failure cases', 'Acceptance criteria', 'Related',
];
export const MODULE_RUNTIMES = ['portable', 'browser-hooks', 'three.js'];
export const ENGINE_STATUSES = ['reference-tested', 'engine-integration-tested', 'portable-reference', 'experimental', 'unsupported', 'unknown'];
const HOST_TOKENS = [
  [/skill:\/\//, 'skill:// resource URI (a Kiro form)'],
  [/\.kiro\b/, '.kiro path (a Kiro location)'],
  [/~\/\.(claude|codex|kiro|agents)\b/, 'home-directory host path'],
  [/\bsubagent\//, 'subagent/<name> tool form (a Kiro form)'],
  [/\bBash\(/, 'Claude tool specifier'],
  [/\b(Kiro|Codex|Claude|kiro|codex|claude)\b/, 'host name'],
];
const LINK_ROOTS = ['skills', 'agents', 'engines', 'genres', 'contracts', 'orchestration', 'registry', 'scripts', 'schemas', 'modules'];

/** Returns one cycle (as a list of ids) for each strongly connected loop in a directed graph, or [] when acyclic. */
export function findCycles(graph) {
  const cycles = [];
  const state = new Map();
  const stack = [];
  const visit = (node) => {
    state.set(node, 'open');
    stack.push(node);
    for (const next of graph.get(node) ?? []) {
      if (state.get(next) === 'open') cycles.push([...stack.slice(stack.indexOf(next)), next]);
      else if (!state.has(next)) visit(next);
    }
    stack.pop();
    state.set(node, 'done');
  };
  for (const node of graph.keys()) if (!state.has(node)) visit(node);
  return cycles;
}

/** Host-specific terms that must not appear in canonical library text. */
export function hostTokenHits(text) {
  const hits = [];
  for (const [re, label] of HOST_TOKENS) {
    const m = text.match(re);
    if (m) hits.push(`${label}: "${m[0]}"`);
  }
  return hits;
}

const estimateTokens = (text) => Math.ceil(text.length / 4);
const walk = (dir, out = []) => {
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
};

export function validateLibrary(root = ROOT) {
  const problems = [];
  const add = (file, rule, message) => problems.push({ file: path.relative(root, file).split(path.sep).join('/'), rule, message });
  const lib = path.join(root, LIB);

  // 1. Library manifest and directories.
  const manifestFile = path.join(lib, 'library.json');
  let manifest;
  try { manifest = JSON.parse(readFileSync(manifestFile, 'utf8')); } catch (e) { add(manifestFile, 'manifest', `library.json does not parse: ${e.message}`); return problems; }
  for (const key of ['id', 'name', 'version', 'schemaVersion', 'license', 'root', 'registry', 'categories', 'moduleCategories', 'roles', 'engines', 'distribution']) {
    if (manifest[key] === undefined) add(manifestFile, 'manifest', `missing "${key}"`);
  }
  if (manifest.id !== 'gamedna') add(manifestFile, 'manifest', 'id must be "gamedna"');

  const skillsRoot = path.join(lib, 'skills');
  const categoriesOnDisk = readdirSync(skillsRoot).filter((d) => statSync(path.join(skillsRoot, d)).isDirectory()).sort();
  for (const c of manifest.categories) {
    if (!categoriesOnDisk.includes(c)) add(manifestFile, 'category', `category "${c}" has no folder under skills/`);
    else if (readdirSync(path.join(skillsRoot, c)).length === 0) add(path.join(skillsRoot, c), 'empty-folder', 'category folder is empty');
  }
  for (const c of categoriesOnDisk) if (!manifest.categories.includes(c)) add(path.join(skillsRoot, c), 'category', `folder "${c}" is not listed in library.json`);

  const enginesOnDisk = readdirSync(path.join(lib, 'engines')).filter((d) => statSync(path.join(lib, 'engines', d)).isDirectory()).sort();
  if (JSON.stringify(enginesOnDisk) !== JSON.stringify([...manifest.engines].sort())) add(manifestFile, 'engine', `engines in library.json (${manifest.engines.join(', ')}) do not match folders (${enginesOnDisk.join(', ')})`);

  for (const sub of ['orchestration', 'agents', 'contracts', 'genres', 'schemas', 'registry', 'engines', 'skills', 'scripts']) {
    const dir = path.join(lib, sub);
    if (!existsSync(dir)) add(dir, 'structure', `missing ${sub}/`);
  }
  for (const f of ['routing', 'delegation', 'task-decomposition', 'context-management', 'dependency-planning', 'engine-detection', 'integration', 'verification', 'recovery', 'principles']) {
    if (!existsSync(path.join(lib, 'orchestration', `${f}.md`))) add(path.join(lib, 'orchestration'), 'structure', `missing orchestration/${f}.md`);
  }
  for (const f of ['exploration', 'first-person', 'open-world', 'platformer', 'puzzle', 'racing', 'roguelike', 'rpg', 'strategy', 'survival', 'third-person']) {
    if (!existsSync(path.join(lib, 'genres', `${f}.md`))) add(path.join(lib, 'genres'), 'structure', `missing genres/${f}.md`);
  }

  // 2. Root skill: discovery metadata, size and no bulk loading.
  const rootSkill = path.join(lib, 'SKILL.md');
  if (!existsSync(rootSkill)) add(rootSkill, 'root', 'SKILL.md is missing');
  else {
    const text = readFileSync(rootSkill, 'utf8');
    const fm = parseFrontmatter(text);
    for (const e of fm.errors) add(rootSkill, 'root', e);
    if (fm.data?.name !== 'gamedna') add(rootSkill, 'root', 'name must be "gamedna"');
    const d = fm.data?.description ?? '';
    if (d.length < 100 || d.length > 1024) add(rootSkill, 'root', `description is ${d.length} characters; it must be 100 to 1024`);
    if (!/\bNot for\b/.test(d)) add(rootSkill, 'root', 'description must state what it does not cover ("Not for ...")');
    const tokens = estimateTokens(text);
    if (tokens > ROOT_SKILL_TOKEN_BUDGET) add(rootSkill, 'root', `root SKILL.md is about ${tokens} tokens; the budget is ${ROOT_SKILL_TOKEN_BUDGET}`);
    if (/#\[\[file:|@\S+\.md\b/.test(text)) add(rootSkill, 'root', 'root must not include other files');
    const skillPaths = (text.match(/skills\//g) ?? []).length;
    if (skillPaths > 3) add(rootSkill, 'root', `root names the skills folder ${skillPaths} times; list skills in the registry instead of the root`);
    for (const h of hostTokenHits(text)) add(rootSkill, 'host', h);
  }

  // 3. Skill content rules from the knowledge validator, plus the skill name spec.
  const { problems: skillProblems, skills } = validateSkills(root, { compile: false });
  for (const p of skillProblems) problems.push(p);
  for (const s of skills) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.dir) || s.dir.length > 64) add(s.file, 'name', `skill folder "${s.dir}" must be lowercase words joined by single hyphens, at most 64 characters`);
  }

  // 4. Roles.
  const agentsDir = path.join(lib, 'agents');
  const agentFiles = readdirSync(agentsDir).filter((f) => f.endsWith('.md')).sort();
  const roles = new Set(manifest.roles);
  for (const r of manifest.roles) if (!agentFiles.includes(`${r}.md`)) add(path.join(agentsDir, `${r}.md`), 'role', `role "${r}" has no definition file`);
  const skillIds = new Set(skills.map((s) => s.fm.name));
  const roleSkills = new Map();
  for (const f of agentFiles) {
    const file = path.join(agentsDir, f);
    const id = f.replace(/\.md$/, '');
    if (!roles.has(id)) add(file, 'role', `"${id}" is not listed in library.json roles`);
    const text = readFileSync(file, 'utf8');
    const fm = parseFrontmatter(text);
    for (const e of fm.errors) add(file, 'frontmatter', e);
    const data = fm.data ?? {};
    for (const k of Object.keys(data)) if (!AGENT_FIELDS.includes(k)) add(file, 'role', `field "${k}" is not allowed in a role definition`);
    if (data.id !== id) add(file, 'role', `id "${data.id}" must equal the file name "${id}"`);
    if (typeof data.description !== 'string' || data.description.length < 40 || data.description.length > 600) add(file, 'role', 'description must be 40 to 600 characters and say when to delegate');
    for (const s of data.skills ?? []) if (!skillIds.has(s)) add(file, 'role', `skill "${s}" does not exist`);
    for (const m of data.modules ?? []) if (!manifest.moduleCategories.includes(m)) add(file, 'role', `module category "${m}" is not in library.json moduleCategories`);
    roleSkills.set(id, new Set(data.skills ?? []));
    const titles = h2Titles(fm.body);
    const missing = AGENT_SECTIONS.filter((t) => !titles.includes(t));
    if (missing.length) add(file, 'role', `missing sections: ${missing.join(', ')}`);
    const order = AGENT_SECTIONS.filter((t) => titles.includes(t));
    if (order.join('|') !== AGENT_SECTIONS.filter((t) => titles.includes(t)).join('|')) add(file, 'role', 'sections are out of order');
    for (const h of hostTokenHits(text)) add(file, 'host', h);
  }

  // 5. Each skill's owner must be a role that lists the skill.
  for (const s of skills) {
    const owner = s.fm.metadata?.owner;
    if (!roles.has(owner)) add(s.file, 'owner', `owner "${owner}" is not a role in library.json`);
    else if (!roleSkills.get(owner)?.has(s.fm.name)) add(s.file, 'owner', `owner "${owner}" does not list this skill in its role definition`);
    const discoveredBy = [...roleSkills.entries()].filter(([, set]) => set.has(s.fm.name)).map(([id]) => id);
    if (discoveredBy.length === 0) add(s.file, 'discovery', 'no role lists this skill, so no delegated task can reach it');
  }

  // 6. Dependency cycles between skills (metadata.requires).
  const requires = new Map(skills.map((s) => [s.fm.name, (s.fm.metadata?.requires ?? '').split(',').map((x) => x.trim()).filter(Boolean)]));
  for (const [from, targets] of requires) for (const t of targets) if (!requires.has(t)) add(path.join(skillsRoot), 'dependency', `${from} requires "${t}", which is not a skill`);
  for (const cycle of findCycles(requires)) add(skillsRoot, 'dependency', `dependency cycle: ${cycle.join(' -> ')}`);

  // 7. Engine records.
  const statusSeen = new Set();
  for (const e of enginesOnDisk) {
    const file = path.join(lib, 'engines', e, 'engine.json');
    if (!existsSync(file)) { add(path.join(lib, 'engines', e), 'engine', 'engine.json is missing'); continue; }
    let rec;
    try { rec = JSON.parse(readFileSync(file, 'utf8')); } catch (err) { add(file, 'engine', `does not parse: ${err.message}`); continue; }
    for (const key of ['id', 'name', 'version', 'language', 'status', 'detection', 'profile', 'evidence', 'notes']) if (rec[key] === undefined) add(file, 'engine', `missing "${key}"`);
    if (rec.id !== e) add(file, 'engine', `id "${rec.id}" must equal the folder "${e}"`);
    if (!ENGINE_STATUSES.includes(rec.status)) add(file, 'engine', `status "${rec.status}" is not one of ${ENGINE_STATUSES.join(', ')}`);
    statusSeen.add(rec.status);
    if (!existsSync(path.join(lib, 'engines', e, rec.profile ?? 'profile.md'))) add(file, 'engine', `profile "${rec.profile}" does not exist`);
    const evidence = rec.evidence ?? [];
    for (const ev of evidence) if (!existsSync(path.join(root, ev))) add(file, 'engine', `evidence "${ev}" does not exist`);
    if (rec.status === 'reference-tested' && evidence.length === 0) add(file, 'engine', 'reference-tested needs evidence paths');
    if (['unknown', 'unsupported'].includes(rec.status) && evidence.length > 0) add(file, 'engine', `${rec.status} engines must not list test evidence`);
  }

  // 8. Relative paths in library text must resolve from the library root.
  for (const file of walk(lib).filter((f) => f.endsWith('.md'))) {
    const text = readFileSync(file, 'utf8');
    for (const m of text.matchAll(/\]\((?!https?:|#|mailto:)([^)\s]+)\)/g)) {
      const target = m[1].split('#')[0];
      if (!target || target.includes('<') || target.includes('*')) continue;
      if (!existsSync(path.resolve(path.dirname(file), target))) add(file, 'link', `link "${m[1]}" does not resolve`);
    }
    for (const m of text.matchAll(/`((?:skills|agents|engines|genres|contracts|orchestration|registry|scripts|schemas|modules)\/[^`\s]+)`/g)) {
      const target = m[1];
      if (target.includes('<') || target.includes('*') || target.endsWith('/')) continue;
      if (!existsSync(path.join(lib, target))) add(file, 'link', `path "${target}" does not exist under the library root`);
    }
  }

  // 9. Host neutrality for every library text file.
  for (const file of walk(lib).filter((f) => /\.(md|json|mjs|ts)$/.test(f))) {
    for (const h of hostTokenHits(readFileSync(file, 'utf8'))) add(file, 'host', h);
  }

  if (statusSeen.size === 0) add(path.join(lib, 'engines'), 'engine', 'no engine records found');

  // 11. Modules: guide, metadata and implementation per module, consistent with the registry rules.
  const modulesRoot = path.join(lib, 'modules');
  const moduleCategories = new Set(manifest.moduleCategories);
  const moduleIds = new Set();
  const moduleDirs = [];
  if (existsSync(modulesRoot)) for (const cat of readdirSync(modulesRoot).sort()) for (const name of readdirSync(path.join(modulesRoot, cat)).sort()) moduleDirs.push({ cat, name });
  if (moduleDirs.length === 0) add(modulesRoot, 'module', 'no modules found');
  for (const { cat, name } of moduleDirs) {
    const dir = path.join(modulesRoot, cat, name);
    if (!moduleCategories.has(cat)) add(dir, 'module', `category "${cat}" is not in library.json moduleCategories`);
    for (const need of ['SKILL.md', 'metadata.json', 'implementation.ts']) {
      if (!existsSync(path.join(dir, need))) add(dir, 'module', `missing ${need}`);
    }
    if (!existsSync(path.join(dir, 'metadata.json'))) continue;
    // A pure implementation may not import three.js; only a module whose runtime is three.js may.
    const implText = existsSync(path.join(dir, 'implementation.ts')) ? readFileSync(path.join(dir, 'implementation.ts'), 'utf8') : '';
    if (/from 'three/.test(implText) && (() => { try { return JSON.parse(readFileSync(path.join(dir, 'metadata.json'), 'utf8')).runtime !== 'three.js'; } catch { return false; } })()) {
      add(path.join(dir, 'implementation.ts'), 'module', 'implementation imports three.js, but the module runtime is not three.js');
    }
    let meta;
    try { meta = JSON.parse(readFileSync(path.join(dir, 'metadata.json'), 'utf8')); } catch (err) { add(dir, 'module', `metadata.json does not parse: ${err.message}`); continue; }
    const mfile = path.join(dir, 'metadata.json');
    if (meta.id !== `kit/${name}`) add(mfile, 'module', `id "${meta.id}" must be "kit/${name}"`);
    if (meta.category !== cat) add(mfile, 'module', `category "${meta.category}" must match the folder "${cat}"`);
    moduleIds.add(meta.id);
    if (typeof meta.description !== 'string' || meta.description.length < 40) add(mfile, 'module', 'description must be at least 40 characters');
    if (meta.language !== 'typescript' || meta.referenceLanguage !== 'typescript') add(mfile, 'module', 'reference language must be typescript');
    if (!MODULE_RUNTIMES.includes(meta.runtime)) add(mfile, 'module', `runtime "${meta.runtime}" is not one of ${MODULE_RUNTIMES.join(', ')}`);
    if (!Array.isArray(meta.exports) || meta.exports.length === 0) add(mfile, 'module', 'exports must list at least one kit export');
    if (meta.license !== 'MIT') add(mfile, 'module', 'license must be MIT');
    for (const t of meta.verification?.tests ?? []) if (!existsSync(path.join(dir, t))) add(mfile, 'module', `test "${t}" does not exist in the module folder`);
    for (const t of meta.verification?.integrationTests ?? []) if (!existsSync(path.join(root, t))) add(mfile, 'module', `integration test "${t}" does not exist`);
    if (meta.exports?.length !== 1) add(mfile, 'module', 'a module must declare exactly one export, which names its facade');
    // Fixtures: a fixture file must be declared, name this module, and contain cases.
    const fxFile = path.join(dir, 'fixtures.json');
    if (existsSync(fxFile)) {
      if (meta.fixtures !== 'fixtures.json') add(mfile, 'module', 'fixtures.json exists but metadata.fixtures does not name it');
      try {
        const fx = JSON.parse(readFileSync(fxFile, 'utf8'));
        if (fx.module !== meta.id) add(fxFile, 'module', `fixtures name module "${fx.module}", expected "${meta.id}"`);
        if (!Array.isArray(fx.cases) || fx.cases.length === 0) add(fxFile, 'module', 'fixtures must contain at least one case');
        for (const c of fx.cases ?? []) if (!c.id || (!c.call && !c.construct && !c.scenario)) add(fxFile, 'module', `case "${c.id ?? '?'}" needs an id and a call, construct or scenario`);
      } catch (err) { add(fxFile, 'module', `fixtures.json does not parse: ${err.message}`); }
    } else if (meta.fixtures) {
      add(mfile, 'module', 'metadata.fixtures names a file that does not exist');
    }
    for (const a of meta.adapters ?? []) {
      if (a === 'implementation.ts' || !/^[a-z-]+\.ts$/.test(a)) add(mfile, 'module', `adapter "${a}" must be a file name such as browser.ts`);
      else if (!existsSync(path.join(dir, a))) add(mfile, 'module', `adapter "${a}" does not exist`);
    }
    if (meta.verification?.status === 'unit-tested' && (meta.verification.tests ?? []).length + (meta.verification.integrationTests ?? []).length === 0) add(mfile, 'module', 'unit-tested needs at least one test file');
    if (meta.engines?.includes('three@0.170.0') === false && meta.runtime === 'three.js') add(mfile, 'module', 'a three.js module must declare three@0.170.0');
    const guide = path.join(dir, 'SKILL.md');
    if (existsSync(guide)) {
      const titles = h2Titles(readFileSync(guide, 'utf8'));
      const missing = MODULE_SECTIONS.filter((t) => !titles.includes(t));
      if (missing.length) add(guide, 'module', `missing sections: ${missing.join(', ')}`);
      for (const h of hostTokenHits(readFileSync(guide, 'utf8'))) add(guide, 'host', h);
    }
  }
  // Module dependencies must name real modules.
  for (const { meta } of loadModuleMeta(root)) for (const d of meta.dependencies ?? []) if (!moduleIds.has(d)) add(path.join(modulesRoot), 'module', `${meta.id} depends on "${d}", which is not a module`);
  // Every export has a facade in packages/kit that matches the generator, and a package export entry.
  const pkgFile = path.join(root, 'packages', 'kit', 'package.json');
  const pkgExports = existsSync(pkgFile) ? JSON.parse(readFileSync(pkgFile, 'utf8')).exports ?? {} : {};
  for (const { meta } of loadModuleMeta(root)) for (const e of meta.exports ?? []) {
    const name = e.replace(/^kit\//, '');
    if (pkgExports[`./${name}`] !== `./src/${name}.ts`) add(pkgFile, 'module', `package export "./${name}" must point to ./src/${name}.ts`);
  }
  for (const f of staleFacades(root)) add(path.join(root, f), 'module', 'facade is missing or out of date: run node scripts/build-kit-facades.mjs');

  // 12. Registry freshness.
  for (const f of staleRegistryFiles(root)) add(path.join(root, f), 'registry', 'stale: run node scripts/build-registry.mjs and commit the result');

  return problems.map((p) => ({ ...p, file: p.file.split(path.sep).join('/') }));
}

const isMain = import.meta.url === pathToFileURL(process.argv[1] ?? '').href;
if (isMain) {
  const argv = process.argv.slice(2);
  const problems = validateLibrary(ROOT);
  if (argv.includes('--json')) console.log(JSON.stringify(problems, null, 2));
  else for (const p of problems) console.error(`${p.file}: [${p.rule}] ${p.message}`);
  console.log(`validate-library: ${problems.length} problem(s)`);
  process.exit(problems.length ? 1 : 0);
}

