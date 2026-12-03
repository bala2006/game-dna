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
      expect(agent.resources).toEqual(['skill://.kiro/skills/gamedna/SKILL.md']);
      expect(agent.includePowers).toBe(false);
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
