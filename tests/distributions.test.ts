import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain ESM script without type declarations
import { buildDistributions, staleDistributionFiles } from '../scripts/build-distributions.mjs';
// @ts-expect-error plain ESM module without type declarations
import { listFiles } from '../integrations/common/installer.mjs';

const repo = path.resolve(import.meta.dirname, '..');
const skillDist = path.join(repo, 'distributions', 'agent-skill', 'gamedna');

describe('generated distributions', () => {
  it('match a fresh build of the canonical library', () => {
    expect(staleDistributionFiles(repo)).toEqual([]);
  });

  it('expose one SKILL.md, the root, so hosts do not discover every guide', () => {
    const skillFiles = listFiles(skillDist).filter((f: string) => f.endsWith('SKILL.md'));
    expect(skillFiles).toEqual(['SKILL.md']);
    expect(readFileSync(path.join(skillDist, 'SKILL.md'), 'utf8')).toBe(readFileSync(path.join(repo, 'library', 'gamedna', 'SKILL.md'), 'utf8'));
  });

  it('renames nested guides and rewrites registry paths to match', () => {
    const skills = JSON.parse(readFileSync(path.join(skillDist, 'registry', 'skills.json'), 'utf8')).skills;
    expect(skills.length).toBe(22);
    for (const s of skills) {
      const guide = s.path.replace(/SKILL\.md$/, 'GUIDE.md');
      expect(existsSync(path.join(skillDist, guide)), guide).toBe(true);
    }
  });

  it('keeps the Power to one skill plus the Kit source', () => {
    const power = path.join(repo, 'distributions', 'kiro-power');
    expect(JSON.parse(readFileSync(path.join(power, 'plugin.json'), 'utf8')).name).toBe('gamedna');
    expect(listFiles(path.join(power, 'skills')).filter((f: string) => f.endsWith('SKILL.md'))).toEqual(['gamedna/SKILL.md']);
    expect(existsSync(path.join(power, 'kit', 'src', 'random.ts'))).toBe(true);
  });

  it('renders Kiro agents as JSON with one root skill resource', () => {
    const dir = path.join(repo, 'distributions', 'kiro', 'agents');
    const files = readdirSync(dir);
    expect(files.length).toBe(12);
    for (const f of files) {
      const agent = JSON.parse(readFileSync(path.join(dir, f), 'utf8'));
      expect(agent.name).toBe(f.replace(/\.json$/, ''));
      expect(agent.resources).toEqual(['skill://gamedna']);
      expect(agent.includePowers).toBe(false);
      const delegates = agent.tools.filter((t: string) => t.startsWith('subagent/'));
      expect(delegates.length).toBe(agent.name === 'director' ? 11 : 0);
      expect(agent.prompt).toContain('GameDNA');
    }
  });

  it('renders Codex agents as TOML with the required fields', () => {
    const dir = path.join(repo, 'distributions', 'codex', 'agents');
    for (const f of readdirSync(dir)) {
      const text = readFileSync(path.join(dir, f), 'utf8');
      expect(text).toMatch(/^name = "[a-z-]+"\ndescription = ".+"\ndeveloper_instructions = '''\n/);
      expect(text.trimEnd().endsWith("'''")).toBe(true);
    }
  });

  it('renders Claude Code subagents with name and description frontmatter', () => {
    const dir = path.join(repo, 'distributions', 'claude-code', 'agents');
    for (const f of readdirSync(dir)) {
      const text = readFileSync(path.join(dir, f), 'utf8');
      expect(text).toMatch(/^---\nname: [a-z-]+\ndescription: ".+"\n---\n\n/);
    }
  });

  it('builds the same content every time', () => {
    const a = [...buildDistributions(repo).entries()].map(([k, v]: [string, unknown]) => [k, String(v)]);
    const b = [...buildDistributions(repo).entries()].map(([k, v]: [string, unknown]) => [k, String(v)]);
    expect(a).toEqual(b);
  });
});

describe('registry paths in the distribution', () => {
  it('resolves every library-relative path the registry names', () => {
    const read = (rel: string) => JSON.parse(readFileSync(path.join(skillDist, rel), 'utf8'));
    const paths: string[] = [];
    for (const s of read('registry/skills.json').skills) paths.push(s.path);
    for (const m of read('registry/modules.json').modules) {
      paths.push(m.implementation, m.guide, ...m.tests);
    }
    for (const a of read('registry/agents.json').agents) paths.push(a.path);
    expect(paths.length).toBeGreaterThanOrEqual(22 + 32 * 2 + 12); // skills, module implementations and guides, agents
    for (const p of paths) expect(existsSync(path.join(skillDist, p)), p).toBe(true);
  });

  it('names repository paths only in evidence and integrationTests', () => {
    const modules = JSON.parse(readFileSync(path.join(skillDist, 'registry/modules.json'), 'utf8')).modules;
    for (const m of modules) {
      for (const t of m.integrationTests ?? []) expect(t.startsWith('packages/') || t.startsWith('tests/')).toBe(true);
    }
  });
});

describe('flattened Kit copy', () => {
  it('typechecks on its own, as a game would copy it into src/kit', () => {
    // Keep the scratch project on the checkout drive so TypeScript and its dependencies resolve on Windows too.
    const dir = mkdtempSync(path.join(repo, '.gamedna-flat-'));
    try {
      cpSync(path.join(repo, 'distributions/kit/src'), path.join(dir, 'src/kit'), { recursive: true });
      const inputs = listFiles(path.join(dir, 'src/kit')).filter((file: string) => file.endsWith('.ts'));
      expect(inputs.length).toBeGreaterThanOrEqual(32);
      writeFileSync(path.join(dir, 'tsconfig.json'), JSON.stringify({
        extends: '../tsconfig.json',
        compilerOptions: { noEmit: true, types: [] },
        include: ['src/kit/**/*.ts'],
      }));
      const r = spawnSync(process.execPath, [path.join(repo, 'node_modules/typescript/bin/tsc'), '-p', path.join(dir, 'tsconfig.json')], { encoding: 'utf8' });
      expect(r.status, `${r.stdout}${r.stderr}`).toBe(0);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 120_000);
});


describe('redistributed first-party license', () => {
  it('ships the full MIT notice with independently copied skill and Kit artifacts', () => {
    const files = buildDistributions(repo);
    const license = String(files.get('distributions/agent-skill/gamedna/LICENSE'));
    expect(license).toContain('Permission is hereby granted');
    for (const p of ['distributions/kit/src/LICENSE', 'distributions/kiro-power/LICENSE', 'distributions/kiro-power/skills/gamedna/LICENSE', 'distributions/kiro-power/kit/src/LICENSE']) {
      expect(String(files.get(p))).toBe(license);
    }
  });
});


describe('GameDNA 3.0 release contract', () => {
  it('matches the manifest, package, registry and generated host distributions', () => {
    const read = (file: string) => JSON.parse(readFileSync(path.join(repo, file), 'utf8'));
    const lib = read('library/gamedna/library.json');
    const index = read('library/gamedna/registry/index.json');
    const modules = read('library/gamedna/registry/modules.json').modules;
    expect(lib.version).toMatch(/^3\.0\.0(?:-|$)/);
    expect(read('package.json').version).toBe(lib.version);
    expect(read('packages/kit/package.json').version).toBe(lib.version);
    expect(read('distributions/kiro-power/plugin.json').version).toBe(lib.version);
    expect(read('distributions/agent-skill/gamedna/library.json').version).toBe(lib.version);
    expect(index.version).toBe(lib.version);
    expect(index.counts).toMatchObject({ skills: 22, modules: 32, agents: 12, engines: 6, categories: 12 });
    expect(existsSync(path.resolve(repo, 'library/gamedna', lib.$schema))).toBe(true);
    expect(modules).toHaveLength(index.counts.modules);
    for (const module of modules) {
      expect(module.fixtures, module.id).toBeTruthy();
      expect(existsSync(path.join(skillDist, module.fixtures)), module.id).toBe(true);
    }
  });
});
