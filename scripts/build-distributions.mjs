#!/usr/bin/env node
// Generates every host distribution from the canonical library. Nothing under distributions/ is
// edited by hand.
//
//   distributions/agent-skill/gamedna/     the portable skill folder. Its only SKILL.md is the root.
//                                          Nested guides are renamed GUIDE.md so hosts that discover
//                                          nested SKILL.md files do not load every guide.
//   distributions/kit/src/                 the flat Kit source, one file per module (copied by --kit)
//   distributions/kiro-power/              the optional Kiro Power: one skill plus the Kit source
//   distributions/kiro/agents/             Kiro custom agents (JSON)
//   distributions/codex/agents/            Codex custom agents (TOML)
//   distributions/claude-code/agents/      Claude Code subagents (Markdown)
//
//   node scripts/build-distributions.mjs           write the distributions
//   node scripts/build-distributions.mjs --check   exit 1 when the committed files differ
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, LIB } from './build-registry.mjs';
import { listFiles } from '../integrations/common/installer.mjs';
import { loadModuleMeta } from './build-kit-facades.mjs';
import { loadRoles, rolePrompt } from '../integrations/common/roles.mjs';
import kiro from '../integrations/kiro/adapter.mjs';
import codex from '../integrations/codex/adapter.mjs';
import claude from '../integrations/claude-code/adapter.mjs';

const SKILL_ROOT_DIST = 'distributions/agent-skill/gamedna';
// Nested guides (skills and modules) are renamed so a host that discovers SKILL.md files sees only the root.
const GUIDE = (text) => text.replace(/((?:skills|modules)\/[a-z0-9-]+\/[a-z0-9-]+\/)SKILL\.md/g, '$1GUIDE.md');
const guidePath = (rel) => rel.replace(/^((?:skills|modules)\/[a-z0-9-]+\/[a-z0-9-]+)\/SKILL\.md$/, '$1/GUIDE.md');
const TEXT = /\.(md|json|mjs|ts|toml|txt)$/;

/** Flat Kit files: { "<name>.ts": text } with each module import rewritten to "./<name>.js". */
export function kitFlat(root = ROOT) {
  const mods = loadModuleMeta(root);
  // Map each module source file to its flat file name. Imports between modules go through the facade
  // (`./<name>.js`); imports inside one module go to that module's own flat file.
  const flatOf = new Map();
  for (const { folder, meta } of mods) {
    const name = meta.exports[0].replace(/^kit\//, '');
    const dir = path.join(root, LIB, 'modules', folder);
    flatOf.set(path.join(dir, 'implementation.ts'), { name, file: `${name}.impl.js` });
    for (const a of meta.adapters ?? []) flatOf.set(path.join(dir, a), { name, file: `${name}.${a.replace(/\.ts$/, '')}.js` });
  }
  const out = new Map();
  for (const { folder, meta } of mods) {
    const name = meta.exports[0].replace(/^kit\//, '');
    const dir = path.join(root, LIB, 'modules', folder);
    const sources = ['implementation.ts', ...(meta.adapters ?? [])];
    for (const src of sources) {
      const file = path.join(dir, src);
      const text = readFileSync(file, 'utf8').replace(/from '(\.[^']+)'/g, (m, spec) => {
        const target = path.resolve(path.dirname(file), spec).replace(/\.js$/, '.ts');
        const hit = flatOf.get(target);
        if (!hit) throw new Error(`${folder} imports ${spec}, which is not a module file`);
        return hit.name === name ? `from './${hit.file}'` : `from './${hit.name}.js'`;
      });
      out.set(flatOf.get(file).file.replace(/\.js$/, '.ts'), text);
    }
    out.set(`${name}.ts`, [...sources].map((src) => `export * from './${flatOf.get(path.join(dir, src)).file}';`).join('\n') + '\n');
  }
  return out;
}

/** Every file the generated distributions must contain, as a map from relative path to content. */
export function buildDistributions(root = ROOT) {
  const out = new Map();
  const libDir = path.join(root, LIB);

  // 1. Portable skill folder: the library with guide files renamed and registry paths rewritten.
  for (const rel of listFiles(libDir)) {
    const dist = `${SKILL_ROOT_DIST}/${guidePath(rel)}`;
    const data = readFileSync(path.join(libDir, rel));
    out.set(dist, TEXT.test(rel) ? GUIDE(data.toString('utf8')) : data);
  }

  // Include the complete first-party license in each independently copied artifact.
  const license = readFileSync(path.join(root, 'LICENSE'));
  out.set(`${SKILL_ROOT_DIST}/LICENSE`, license);
  out.set('distributions/kit/src/LICENSE', license);

  // 2a. Flat Kit copy: one file per module export, with imports rewritten to sibling file names, so a
  // game can copy the folder as src/kit/ without the library tree.
  for (const [rel, text] of kitFlat(root)) out.set(`distributions/kit/src/${rel}`, text);

  // 2. Kiro Power: one skill and the Kit source for games.
  const power = JSON.parse(readFileSync(path.join(root, 'integrations', 'kiro', 'power.json'), 'utf8'));
  const version = JSON.parse(readFileSync(path.join(libDir, 'library.json'), 'utf8')).version;
  out.set('distributions/kiro-power/plugin.json', `${JSON.stringify({ ...power, version }, null, 2)}\n`);
  out.set('distributions/kiro-power/README.md', [
    '# GameDNA Kiro Power',
    '',
    'Generated from the canonical library. Install it only instead of the workspace or global skill, so GameDNA is not listed twice.',
    '',
    'The Power contains one skill, `skills/gamedna/SKILL.md`. Its guides are in `skills/gamedna/skills/` and are named `GUIDE.md`.',
    '',
  ].join('\n'));
  for (const [rel, data] of [...out]) {
    if (rel.startsWith(`${SKILL_ROOT_DIST}/`)) out.set(`distributions/kiro-power/skills/gamedna/${rel.slice(SKILL_ROOT_DIST.length + 1)}`, data);
  }
  for (const [rel, text] of kitFlat(root)) out.set(`distributions/kiro-power/kit/src/${rel}`, text);

  out.set('distributions/kiro-power/LICENSE', license);
  out.set('distributions/kiro-power/kit/src/LICENSE', license);

  // 3. Host agents, rendered from the canonical roles.
  const roles = loadRoles(root);
  for (const role of roles) {
    if (!role.id) throw new Error('a role definition has no id');
    const kiroPrompt = rolePrompt(role, { libraryLocations: kiro.libraryLocations });
    out.set(`distributions/kiro/agents/${role.id}${kiro.agentExtension}`, kiro.renderAgent(role, kiroPrompt, { skillUri: 'skill://gamedna', roleIds: roles.map((r) => r.id) }));
    const codexPrompt = rolePrompt(role, { libraryLocations: codex.libraryLocations });
    out.set(`distributions/codex/agents/${role.id}${codex.agentExtension}`, codex.renderAgent(role, codexPrompt));
    const claudePrompt = rolePrompt(role, { libraryLocations: claude.libraryLocations });
    out.set(`distributions/claude-code/agents/${role.id}${claude.agentExtension}`, claude.renderAgent(role, claudePrompt));
  }
  return out;
}

const DIST_DIRS = ['distributions/agent-skill', 'distributions/kit', 'distributions/kiro-power', 'distributions/kiro', 'distributions/codex', 'distributions/claude-code'];

/** Files on disk under the distribution folders that the build does not produce. */
export function staleDistributionFiles(root = ROOT) {
  const expected = buildDistributions(root);
  const stale = [];
  for (const [rel, data] of expected) {
    const file = path.join(root, rel);
    if (!existsSync(file)) { stale.push(`missing ${rel}`); continue; }
    const expectedBytes = Buffer.isBuffer(data) ? data : Buffer.from(data, 'utf8');
    if (!readFileSync(file).equals(expectedBytes)) stale.push(`changed ${rel}`);
  }
  for (const dir of DIST_DIRS) {
    for (const rel of listFiles(path.join(root, dir))) {
      const full = `${dir}/${rel}`;
      if (!expected.has(full)) stale.push(`unexpected ${full}`);
    }
  }
  return stale;
}

export function writeDistributions(root = ROOT) {
  for (const dir of DIST_DIRS) rmSync(path.join(root, dir), { recursive: true, force: true });
  const expected = buildDistributions(root);
  for (const [rel, data] of expected) {
    const file = path.join(root, rel);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, data);
  }
  return expected.size;
}

const isMain = import.meta.url === pathToFileURL(process.argv[1] ?? '').href;
if (isMain) {
  if (process.argv.includes('--check')) {
    const stale = staleDistributionFiles(ROOT);
    if (stale.length) {
      for (const s of stale) console.error(`stale: ${s}`);
      console.error('build-distributions: run node scripts/build-distributions.mjs and commit the result');
      process.exit(1);
    }
    console.log('build-distributions: distributions are up to date');
  } else {
    console.log(`build-distributions: wrote ${writeDistributions(ROOT)} file(s)`);
  }
}
