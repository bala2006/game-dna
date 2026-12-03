import { existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
// @ts-expect-error plain ESM script without type declarations
import { main, planFor, resolveTarget } from '../scripts/install.mjs';
// @ts-expect-error plain ESM module without type declarations
import { safeRelative, installPlanned, uninstallOwned, statusOf, listFiles } from '../integrations/common/installer.mjs';

const repo = path.resolve(import.meta.dirname, '..');
// Symbolic links need a privilege on some Windows setups. Tests that need one are skipped visibly, never passed silently.
const canLink = (() => {
  const probeDir = mkdtempSync(path.join(os.tmpdir(), 'gamedna-link-'));
  try { symlinkSync(probeDir, path.join(probeDir, 'l'), 'dir'); return true; } catch { return false; } finally { rmSync(probeDir, { recursive: true, force: true }); }
})();
const tmp = mkdtempSync(path.join(os.tmpdir(), 'gamedna-install-'));
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

let counter = 0;
const fresh = (name: string) => {
  const dir = path.join(tmp, `${name}-${++counter}`);
  mkdirSync(dir, { recursive: true });
  return dir;
};

function run(args: string[], home?: string) {
  const out: string[] = [];
  const errs: string[] = [];
  const argv = home ? [...args, '--home', home] : args;
  const code = main(argv, { log: (s: string) => out.push(s), err: (s: string) => errs.push(s), root: repo });
  return { code, out: out.join('\n'), err: errs.join('\n') };
}

describe('path safety', () => {
  it('refuses absolute, parent and empty install paths', () => {
    expect(() => safeRelative('../outside.txt')).toThrow(/unsafe/);
    expect(() => safeRelative('.kiro/../../x')).toThrow(/unsafe/);
    expect(() => safeRelative('/etc/passwd')).toThrow(/absolute/);
    expect(() => safeRelative('C:/Windows/x')).toThrow(/absolute/);
    expect(() => safeRelative('')).toThrow(/empty/);
    expect(safeRelative('.kiro\\skills\\gamedna\\SKILL.md')).toBe('.kiro/skills/gamedna/SKILL.md');
  });

  it.skipIf(!canLink)('refuses to write through a symbolic link', () => {
    const base = fresh('symlink');
    const outside = fresh('outside');
    symlinkSync(outside, path.join(base, '.kiro'), 'dir');
    expect(() => installPlanned({ base, host: 'kiro', planned: [{ from: path.join(repo, 'package.json'), to: '.kiro/x.json' }], gamednaVersion: 'test' })).toThrow(/symbolic link/);
    expect(existsSync(path.join(outside, 'x.json'))).toBe(false);
    expect(lstatSync(path.join(base, '.kiro')).isSymbolicLink()).toBe(true);
  });
});

describe('plans', () => {
  it('installs one skill entry and the role files for a Kiro project, and role files globally', () => {
    const project = fresh('plan-kiro');
    const target = resolveTarget('kiro', { project, global: false, target: null, home: null }, {});
    const files = planFor(target, { agents: true, kit: false }, repo).map((p: { to: string }) => p.to);
    expect(files).toContain('.kiro/skills/gamedna/SKILL.md');
    expect(files.filter((f: string) => f.startsWith('.kiro/agents/')).length).toBe(12);
    expect(files.filter((f: string) => f.endsWith('/SKILL.md')).length).toBe(1);
    const global = resolveTarget('kiro', { project: null, global: true, target: null, home: tmp }, {});
    expect(planFor(global, { agents: true, kit: false }, repo).filter((p: { to: string }) => p.to.startsWith('.kiro/agents/'))).toHaveLength(12);
    expect(planFor(global, { agents: false, kit: false }, repo).some((p: { to: string }) => p.to.startsWith('.kiro/agents/'))).toBe(false);
  });

  it('places Codex and Claude Code files in their documented folders', () => {
    const home = fresh('home-plan');
    const codex = resolveTarget('codex', { global: true, project: null, target: null, home }, {});
    expect(codex.skillDir).toBe('.agents/skills/gamedna');
    expect(codex.agentDir).toBe('.codex/agents');
    const claude = resolveTarget('claude-code', { global: true, project: null, target: null, home }, {});
    expect(claude.skillDir).toBe('.claude/skills/gamedna');
    expect(claude.agentDir).toBe('.claude/agents');
  });

  it('requires a clear choice of host and scope', () => {
    expect(run([]).code).toBe(2);
    expect(run(['--host', 'kiro']).code).toBe(2);
    expect(run(['--host', 'kiro', '--global', '--project', fresh('both')]).code).toBe(2);
    expect(run(['--host', 'generic']).code).toBe(2);
    expect(run(['--host', 'all', '--project', fresh('all-project')]).code).toBe(2);
    expect(run(['--host', 'nope', '--global']).code).toBe(2);
  });
});

describe('installing into a project', () => {
  it('installs, verifies, and reports unchanged files on a second run', () => {
    const project = fresh('kiro-project');
    const first = run(['--host', 'kiro', '--project', project]);
    expect(first.code).toBe(0);
    expect(first.out).toContain('created');
    expect(existsSync(path.join(project, '.kiro/skills/gamedna/SKILL.md'))).toBe(true);
    expect(existsSync(path.join(project, '.kiro/agents/simulation-engineer.json'))).toBe(true);
    expect(existsSync(path.join(project, '.gamedna/install-kiro.json'))).toBe(true);
    expect(run(['--host', 'kiro', '--project', project, '--verify']).code).toBe(0);
    const second = run(['--host', 'kiro', '--project', project, '--json']);
    const parsed = JSON.parse(second.out);
    expect(parsed[0].created).toEqual([]);
    expect(parsed[0].unchanged.length).toBeGreaterThan(0);
  });

  it('never overwrites a file GameDNA did not install', () => {
    const project = fresh('foreign');
    mkdirSync(path.join(project, '.kiro/skills/gamedna'), { recursive: true });
    writeFileSync(path.join(project, '.kiro/skills/gamedna/SKILL.md'), 'my own skill\n');
    const r = run(['--host', 'kiro', '--project', project]);
    expect(r.code).toBe(1);
    expect(r.out).toContain('not overwritten');
    expect(readFileSync(path.join(project, '.kiro/skills/gamedna/SKILL.md'), 'utf8')).toBe('my own skill\n');
  });

  it('keeps the user edits to its own files and replaces them only with force', () => {
    const project = fresh('edits');
    run(['--host', 'kiro', '--project', project]);
    const file = path.join(project, '.kiro/skills/gamedna/SKILL.md');
    writeFileSync(file, `${readFileSync(file, 'utf8')}\nmy note\n`);
    const kept = run(['--host', 'kiro', '--project', project, '--update']);
    expect(kept.out).toContain('kept your edits');
    expect(readFileSync(file, 'utf8')).toContain('my note');
    run(['--host', 'kiro', '--project', project, '--update', '--force']);
    expect(readFileSync(file, 'utf8')).not.toContain('my note');
  });

  it('uninstalls only unchanged files and keeps edited ones', () => {
    const project = fresh('uninstall');
    run(['--host', 'kiro', '--project', project]);
    const edited = path.join(project, '.kiro/agents/gameplay-engineer.json');
    writeFileSync(edited, `${readFileSync(edited, 'utf8')} `);
    const r = run(['--host', 'kiro', '--project', project, '--uninstall']);
    expect(r.code).toBe(0);
    expect(existsSync(edited)).toBe(true);
    expect(existsSync(path.join(project, '.kiro/skills/gamedna/SKILL.md'))).toBe(false);
    expect(statusOf({ base: project, host: 'kiro' }).files).toBe(1);
  });

  it('dry runs change nothing', () => {
    const project = fresh('dry');
    const r = run(['--host', 'kiro', '--project', project, '--dry-run']);
    expect(r.out).toContain('[dry run]');
    expect(existsSync(path.join(project, '.kiro'))).toBe(false);
  });

  it('adopts a manifest written by the 2.0 installer and retires it', () => {
    const project = fresh('legacy');
    mkdirSync(path.join(project, '.kiro'), { recursive: true });
    writeFileSync(path.join(project, '.kiro/gamedna-install.json'), JSON.stringify({ version: 1, files: { '.kiro/skills/gamedna-director/SKILL.md': 'deadbeef' } }));
    mkdirSync(path.join(project, '.kiro/skills/gamedna-director'), { recursive: true });
    writeFileSync(path.join(project, '.kiro/skills/gamedna-director/SKILL.md'), 'old copy\n');
    const r = run(['--host', 'kiro', '--project', project]);
    expect(r.code).toBe(0);
    expect(existsSync(path.join(project, '.kiro/gamedna-install.json'))).toBe(false);
    expect(existsSync(path.join(project, '.gamedna/install-kiro.json'))).toBe(true);
    expect(existsSync(path.join(project, '.kiro/skills/gamedna-director/SKILL.md'))).toBe(true);
  });

  it('copies the Kit source only on request for a project', () => {
    const project = fresh('kit');
    expect(run(['--host', 'kiro', '--project', project, '--kit']).code).toBe(0);
    expect(existsSync(path.join(project, 'src/kit/random.ts'))).toBe(true);
    expect(run(['--host', 'generic', '--target', fresh('kit-generic'), '--kit']).code).toBe(2);
  });
});

describe('installing for user-level hosts', () => {
  it('installs Codex files under the home folder, with the skill and TOML agents', () => {
    const home = fresh('home-codex');
    expect(run(['--host', 'codex', '--global'], home).code).toBe(0);
    expect(existsSync(path.join(home, '.agents/skills/gamedna/SKILL.md'))).toBe(true);
    const toml = readFileSync(path.join(home, '.codex/agents/gameplay-engineer.toml'), 'utf8');
    expect(toml).toContain('name = "gameplay-engineer"');
    expect(toml).toContain("developer_instructions = '''");
  });

  it('installs Claude Code files under the home folder, with the skill and Markdown agents', () => {
    const home = fresh('home-claude');
    expect(run(['--host', 'claude-code', '--global'], home).code).toBe(0);
    expect(existsSync(path.join(home, '.claude/skills/gamedna/SKILL.md'))).toBe(true);
    expect(readFileSync(path.join(home, '.claude/agents/director.md'), 'utf8')).toMatch(/^---\nname: director\n/);
  });

  it('installs every global host with --host all and leaves the others alone', () => {
    const home = fresh('home-all');
    const r = run(['--host', 'all', '--global'], home);
    expect(r.code).toBe(0);
    expect(existsSync(path.join(home, '.kiro/skills/gamedna/SKILL.md'))).toBe(true);
    expect(existsSync(path.join(home, '.agents/skills/gamedna/SKILL.md'))).toBe(true);
    expect(existsSync(path.join(home, '.claude/skills/gamedna/SKILL.md'))).toBe(true);
    expect(existsSync(path.join(home, '.kiro/agents/director.json'))).toBe(true);
  });

  it('installs the skill folder to a generic target with no agents', () => {
    const target = fresh('generic');
    expect(run(['--host', 'generic', '--target', target]).code).toBe(0);
    expect(existsSync(path.join(target, 'gamedna/SKILL.md'))).toBe(true);
    expect(existsSync(path.join(target, 'gamedna/agents/director.md'))).toBe(true);
  });
});

describe('status and version', () => {
  it('reports the version and the install status', () => {
    expect(run(['--version']).out).toMatch(/^gamedna \S+ \(installer /);
    const project = fresh('status');
    expect(run(['--host', 'kiro', '--project', project, '--status']).out).toContain('not installed');
    run(['--host', 'kiro', '--project', project]);
    expect(run(['--host', 'kiro', '--project', project, '--status']).out).toContain('owned by GameDNA');
  });
});

describe('uninstall core', () => {
  it('removes the manifest when nothing is left', () => {
    const base = fresh('core-uninstall');
    installPlanned({ base, host: 'generic', planned: [{ from: path.join(repo, 'package.json'), to: 'a/b.json' }], gamednaVersion: 'x' });
    const r = uninstallOwned({ base, host: 'generic' });
    expect(r.removed).toEqual(['a/b.json']);
    expect(existsSync(path.join(base, '.gamedna/install-generic.json'))).toBe(false);
  });
});

describe('manifest and symlink safety', () => {
  it('refuses a manifest key that points outside the project, and deletes nothing', () => {
    const root = fresh('traversal');
    const project = path.join(root, 'project');
    const victim = path.join(root, 'victim.txt');
    mkdirSync(project, { recursive: true });
    writeFileSync(victim, 'keep me\n');
    run(['--host', 'kiro', '--project', project]);
    mkdirSync(path.join(project, '.gamedna'), { recursive: true });
    const manifest = JSON.parse(readFileSync(path.join(project, '.gamedna/install-kiro.json'), 'utf8'));
    manifest.files['../victim.txt'] = 'deadbeef';
    writeFileSync(path.join(project, '.gamedna/install-kiro.json'), JSON.stringify(manifest));
    const r = run(['--host', 'kiro', '--project', project, '--update', '--force']);
    expect(r.code).toBe(2);
    expect(r.err).toMatch(/unsafe install path refused/);
    expect(readFileSync(victim, 'utf8')).toBe('keep me\n');
  });

  it.skipIf(!canLink)('refuses a manifest folder that is a symbolic link', () => {
    const project = fresh('linked-manifest');
    const outside = fresh('linked-outside');
    symlinkSync(outside, path.join(project, '.gamedna'), 'dir');
    const r = run(['--host', 'kiro', '--project', project]);
    expect(r.code).toBe(2);
    expect(existsSync(path.join(outside, 'install-kiro.json'))).toBe(false);
  });

  it('does not adopt an identical file it did not install, so uninstall keeps it', () => {
    const project = fresh('adopt');
    const planned = path.join(repo, 'distributions', 'agent-skill', 'gamedna', 'SKILL.md');
    mkdirSync(path.join(project, '.kiro/skills/gamedna'), { recursive: true });
    writeFileSync(path.join(project, '.kiro/skills/gamedna/SKILL.md'), readFileSync(planned));
    const first = run(['--host', 'kiro', '--project', project, '--json']);
    expect(JSON.parse(first.out)[0].unchanged).toContain('.kiro/skills/gamedna/SKILL.md');
    run(['--host', 'kiro', '--project', project, '--uninstall']);
    expect(existsSync(path.join(project, '.kiro/skills/gamedna/SKILL.md'))).toBe(true);
  });

  it('writes its manifest even when a step fails, so written files stay recorded', () => {
    const project = fresh('partial');
    const planned = [
      { from: path.join(repo, 'package.json'), to: 'ok/one.json' },
      { from: path.join(repo, 'does-not-exist.txt'), to: 'ok/two.json' },
    ];
    expect(() => installPlanned({ base: project, host: 'generic', planned, gamednaVersion: 'x' })).toThrow();
    expect(existsSync(path.join(project, 'ok/one.json'))).toBe(true);
    expect(statusOf({ base: project, host: 'generic' }).files).toBe(1);
  });
});

describe('installed content', () => {
  it('installs a skill folder that matches the distribution byte for byte', () => {
    const project = fresh('same-bytes');
    run(['--host', 'kiro', '--project', project]);
    const dist = path.join(repo, 'distributions', 'agent-skill', 'gamedna');
    for (const rel of listFiles(dist)) {
      expect(readFileSync(path.join(project, '.kiro/skills/gamedna', rel)).equals(readFileSync(path.join(dist, rel))), rel).toBe(true);
    }
  });

  it.each(['project', 'global'] as const)('resolves named Kiro skill resources and specialists in %s scope', (scope) => {
    const base = fresh('resources-' + scope);
    const args = scope === 'project' ? ['--host', 'kiro', '--project', base] : ['--host', 'kiro', '--global', '--home', base];
    expect(run(args).code).toBe(0);
    expect(run([...args, '--verify']).code).toBe(0);
    const skillRoot = path.join(base, '.kiro/skills/gamedna');
    const root = readFileSync(path.join(skillRoot, 'SKILL.md'), 'utf8');
    expect(root).toMatch(/^name: gamedna$/m);
    expect(listFiles(skillRoot).filter((file: string) => file.endsWith('SKILL.md'))).toEqual(['SKILL.md']);
    const dir = path.join(base, '.kiro/agents');
    const registry = JSON.parse(readFileSync(path.join(skillRoot, 'registry/agents.json'), 'utf8'));
    const roleIds = registry.agents.map((role: { id: string }) => role.id).sort();
    const files = readdirSync(dir);
    expect(files.sort()).toEqual(roleIds.map((id: string) => id + '.json'));
    for (const f of files) {
      const agent = JSON.parse(readFileSync(path.join(dir, f), 'utf8'));
      // Kiro 3.0 resources are named skill URIs, not project-relative file paths.
      expect(agent.resources).toEqual(['skill://gamedna']);
      expect(agent.name).toBe(f.replace(/\.json$/, ''));
      const delegates = agent.tools.filter((tool: string) => tool.startsWith('subagent/')).sort();
      expect(delegates).toEqual(agent.name === 'director' ? roleIds.filter((id: string) => id !== agent.name).map((id: string) => 'subagent/' + id) : []);
    }
  });

  it('refuses to install into the GameDNA source repository', () => {
    const r = run(['--host', 'kiro', '--project', repo]);
    expect(r.code).toBe(2);
    expect(r.err).toMatch(/source repository/);
  });
});

describe('host detection', () => {
  it('reports host folders that exist, and writes nothing', () => {
    const home = fresh('detect-home');
    mkdirSync(path.join(home, '.claude'), { recursive: true });
    const r = run(['--detect'], home);
    expect(r.code).toBe(0);
    expect(r.out).toContain('claude-code: found ~/.claude');
    expect(r.out).toContain('kiro: no folders found');
    expect(existsSync(path.join(home, '.kiro'))).toBe(false);
  });
});
