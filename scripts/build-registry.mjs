#!/usr/bin/env node
// Generates the registry in library/gamedna/registry/ from canonical metadata: skill frontmatter,
// role definitions, engine records and the Kit's package exports. The output is deterministic:
// the same library always produces byte-identical files, with no timestamps.
//
//   node scripts/build-registry.mjs            write the registry
//   node scripts/build-registry.mjs --check    exit 1 when committed registry files are stale
//
// Repository tooling. The library never runs this at install time.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseFrontmatter } from './validate-knowledge.mjs';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const LIB = path.join('library', 'gamedna');

const read = (p) => readFileSync(p, 'utf8');
const list = (v) => (Array.isArray(v) ? v : typeof v === 'string' ? v.split(',').map((s) => s.trim()).filter(Boolean) : []);
const json = (v) => `${JSON.stringify(v, null, 2)}\n`;
const dirs = (p) => (existsSync(p) ? readdirSync(p, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort() : []);
const files = (p, ext) => (existsSync(p) ? readdirSync(p).filter((f) => f.endsWith(ext)).sort() : []);

/** The text under one H2 heading, without the heading line. */
export function sectionText(body, title) {
  const lines = body.split('\n');
  const start = lines.findIndex((l) => l.trim() === `## ${title}`);
  if (start < 0) return '';
  const out = [];
  for (let i = start + 1; i < lines.length && !lines[i].startsWith('## '); i++) out.push(lines[i]);
  return out.join('\n').trim();
}

export const h2Titles = (body) => [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());

function firstSentence(text, max = 240) {
  const line = text.split('\n').map((l) => l.replace(/^[-*]\s+/, '').trim()).find(Boolean) ?? '';
  return line.length > max ? `${line.slice(0, max - 1)}...` : line;
}

function loadLibrary(root) {
  return JSON.parse(read(path.join(root, LIB, 'library.json')));
}

function loadAgents(root) {
  const dir = path.join(root, LIB, 'agents');
  return files(dir, '.md').map((f) => {
    const fm = parseFrontmatter(read(path.join(dir, f)));
    return { file: f, id: f.replace(/\.md$/, ''), data: fm.data ?? {}, body: fm.body };
  });
}

function loadSkills(root) {
  const base = path.join(root, LIB, 'skills');
  const out = [];
  for (const cat of dirs(base)) for (const d of dirs(path.join(base, cat))) {
    const file = path.join(base, cat, d, 'SKILL.md');
    if (!existsSync(file)) continue;
    const fm = parseFrontmatter(read(file));
    out.push({ category: cat, dir: d, data: fm.data ?? {}, body: fm.body });
  }
  return out;
}

function loadEngines(root) {
  const base = path.join(root, LIB, 'engines');
  return dirs(base).filter((d) => existsSync(path.join(base, d, 'engine.json'))).map((d) => JSON.parse(read(path.join(base, d, 'engine.json'))));
}

/** Module metadata from library/gamedna/modules/<category>/<name>/metadata.json, sorted by id. */
function loadModules(root) {
  const base = path.join(root, LIB, 'modules');
  const out = [];
  for (const cat of dirs(base)) for (const name of dirs(path.join(base, cat))) {
    const file = path.join(base, cat, name, 'metadata.json');
    if (!existsSync(file)) continue;
    out.push({ folder: `${cat}/${name}`, meta: JSON.parse(read(file)) });
  }
  return out.sort((x, y) => (x.meta.id < y.meta.id ? -1 : x.meta.id > y.meta.id ? 1 : 0));
}

/** Builds every registry document in memory. Pure: it reads the library and returns the contents. */
export function buildRegistry(root = ROOT) {
  const lib = loadLibrary(root);
  const skills = loadSkills(root);
  const agents = loadAgents(root);
  const engines = loadEngines(root);
  const modules = loadModules(root);
  const skillIds = new Set(skills.map((s) => s.data.name));

  const agentEntries = agents.map((a) => ({
    id: a.id,
    title: a.data.title ?? '',
    description: a.data.description ?? '',
    path: `agents/${a.file}`,
    skills: [...list(a.data.skills)].sort(),
    modules: [...list(a.data.modules)].sort(),
    sections: h2Titles(a.body),
  })).sort((x, y) => (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));

  const skillEntries = skills.map((s) => {
    const id = s.data.name;
    const md = s.data.metadata ?? {};
    const description = s.data.description ?? '';
    const notFor = description.match(/Not for (.*)$/)?.[1]?.trim() ?? '';
    const related = [...new Set([...s.body.matchAll(/`([a-z0-9]+(?:-[a-z0-9]+)*)`/g)].map((m) => m[1]))]
      .filter((x) => skillIds.has(x) && x !== id).sort();
    const roles = agentEntries.filter((a) => a.skills.includes(id)).map((a) => a.id).sort();
    return {
      id,
      category: s.category,
      description,
      path: `skills/${s.category}/${s.dir}/SKILL.md`,
      owner: md.owner ?? '',
      topics: list(md.topics),
      engines: list(md.engines),
      kit: list(md.kit),
      requires: list(md.requires),
      related,
      roles,
      notFor,
      verifySummary: firstSentence(sectionText(s.body, 'Verify')),
    };
  }).sort((x, y) => (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));

  const moduleEntries = modules.map(({ folder, meta }) => {
    const linked = skillEntries.filter((s) => meta.exports.some((e) => s.kit.includes(e)));
    return {
      id: meta.id,
      category: meta.category,
      description: meta.description,
      status: meta.verification.status,
      runtime: meta.runtime,
      engines: [...meta.engines],
      dependencies: [...meta.dependencies],
      implementation: `modules/${folder}/implementation.ts`,
      adapters: (meta.adapters ?? []).map((x) => `modules/${folder}/${x}`),
      fixtures: meta.fixtures ? `modules/${folder}/${meta.fixtures}` : null,
      guide: `modules/${folder}/SKILL.md`,
      tests: meta.verification.tests.map((t) => `modules/${folder}/${t}`),
      integrationTests: [...meta.verification.integrationTests],
      skills: linked.map((s) => s.id),
      roles: [...new Set(linked.flatMap((s) => s.roles))].sort(),
    };
  });

  const engineEntries = engines.map((e) => ({
    id: e.id,
    name: e.name,
    version: e.version,
    language: e.language,
    status: e.status,
    profile: `engines/${e.id}/${e.profile}`,
    evidence: [...(e.evidence ?? [])],
  })).sort((x, y) => (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));

  const categories = lib.categories.map((c) => {
    const inCat = skillEntries.filter((s) => s.category === c);
    return { id: c, file: `registry/categories/${c}.json`, skills: inCat.map((s) => s.id), roles: [...new Set(inCat.flatMap((s) => s.roles))].sort() };
  });

  const index = {
    schemaVersion: 1,
    library: lib.id,
    version: lib.version,
    root: 'SKILL.md',
    counts: { skills: skillEntries.length, agents: agentEntries.length, modules: moduleEntries.length, engines: engineEntries.length, categories: categories.length },
    files: { skills: 'registry/skills.json', agents: 'registry/agents.json', modules: 'registry/modules.json', engines: 'registry/engines.json', categories: 'registry/categories/' },
    categories: categories.map((c) => ({ id: c.id, file: c.file, skills: c.skills.length })),
    roles: agentEntries.map((a) => a.id),
    engines: engineEntries.map((e) => e.id),
    rules: [
      'Read this index first, then one category file or one registry query result.',
      'Use every path field exactly as written. Paths are relative to the library root, except `evidence` and `integrationTests`, which name repository paths that a distribution does not ship.',
      'Load a skill guide only when a decision needs it.',
    ],
  };

  const out = new Map();
  out.set('registry/index.json', json(index));
  out.set('registry/skills.json', json({ skills: skillEntries }));
  out.set('registry/agents.json', json({ agents: agentEntries }));
  out.set('registry/modules.json', json({ modules: moduleEntries }));
  out.set('registry/engines.json', json({ engines: engineEntries }));
  for (const c of categories) out.set(`registry/categories/${c.id}.json`, json({ category: c.id, skills: skillEntries.filter((s) => s.category === c.id), roles: c.roles }));
  return out;
}

/** Compares the committed registry with a fresh build. Returns the relative paths that differ or are missing. */
export function staleRegistryFiles(root = ROOT) {
  const stale = [];
  for (const [rel, text] of buildRegistry(root)) {
    const file = path.join(root, LIB, rel);
    if (!existsSync(file) || read(file) !== text) stale.push(`${LIB}/${rel}`);
  }
  return stale;
}

export function writeRegistry(root = ROOT) {
  const written = [];
  for (const [rel, text] of buildRegistry(root)) {
    const file = path.join(root, LIB, rel);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, text);
    written.push(`${LIB}/${rel}`);
  }
  return written;
}

const isMain = import.meta.url === pathToFileURL(process.argv[1] ?? '').href;
if (isMain) {
  const argv = process.argv.slice(2);
  if (argv.includes('--check')) {
    const stale = staleRegistryFiles();
    if (stale.length) {
      for (const f of stale) console.error(`stale: ${f}`);
      console.error('build-registry: run node scripts/build-registry.mjs and commit the result');
      process.exit(1);
    }
    console.log('build-registry: registry is up to date');
  } else {
    const written = writeRegistry();
    console.log(`build-registry: wrote ${written.length} file(s)`);
  }
}
