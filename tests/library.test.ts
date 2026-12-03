import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain ESM script without type declarations
import { validateLibrary, findCycles, hostTokenHits, ROOT_SKILL_TOKEN_BUDGET } from '../scripts/validate-library.mjs';
// @ts-expect-error plain ESM script without type declarations
import { buildRegistry, staleRegistryFiles, sectionText } from '../scripts/build-registry.mjs';
// @ts-expect-error plain ESM script without type declarations
import { rankEntries, tokenize } from '../library/gamedna/scripts/query-registry.mjs';

const repo = path.resolve(import.meta.dirname, '..');
const lib = path.join(repo, 'library', 'gamedna');

describe('canonical library on this repository', () => {
  it('passes every library check', () => {
    expect(validateLibrary(repo)).toEqual([]);
  });

  it('keeps the root skill small and discoverable', () => {
    const text = readFileSync(path.join(lib, 'SKILL.md'), 'utf8');
    expect(Math.ceil(text.length / 4)).toBeLessThanOrEqual(ROOT_SKILL_TOKEN_BUDGET);
    expect(text.startsWith('---\nname: gamedna\n')).toBe(true);
  });

  it('has a registry that matches a fresh build', () => {
    expect(staleRegistryFiles(repo)).toEqual([]);
    const a = [...buildRegistry(repo).entries()];
    const b = [...buildRegistry(repo).entries()];
    expect(a).toEqual(b);
  });

  it('keeps every role file in the registry with its skills', () => {
    const roles = JSON.parse(readFileSync(path.join(lib, 'registry', 'agents.json'), 'utf8')).agents;
    expect(roles.map((r: { id: string }) => r.id).sort()).toEqual(readdirSync(path.join(lib, 'agents')).map((f) => f.replace(/\.md$/, '')).sort());
  });
});

describe('library rules', () => {
  it('finds dependency cycles and accepts an acyclic graph', () => {
    expect(findCycles(new Map([['a', ['b']], ['b', ['c']], ['c', []]]))).toEqual([]);
    const cycles = findCycles(new Map([['a', ['b']], ['b', ['a']]]));
    expect(cycles.length).toBeGreaterThan(0);
    expect(cycles[0]).toEqual(['a', 'b', 'a']);
  });

  it('flags host-specific terms in library text', () => {
    expect(hostTokenHits('Load skill://.kiro/skills/x/SKILL.md')).toHaveLength(3);
    expect(hostTokenHits('Use the Codex subagent')).toHaveLength(1);
    expect(hostTokenHits('A neutral role with no host names')).toEqual([]);
  });

  it('reads section text by its heading', () => {
    const body = '## Scope\n\nOne.\n\n## Verify\n\n- Run the tests.\n- Check again.\n';
    expect(sectionText(body, 'Verify')).toBe('- Run the tests.\n- Check again.');
    expect(sectionText(body, 'Missing')).toBe('');
  });
});

describe('registry queries', () => {
  it('ranks the camera skill first for a camera request', () => {
    const skills = JSON.parse(readFileSync(path.join(lib, 'registry', 'skills.json'), 'utf8')).skills;
    const ranked = rankEntries(skills, 'third person camera follow');
    expect(ranked[0].entry.id).toBe('camera-systems');
  });

  it('returns nothing for an unrelated request', () => {
    const skills = JSON.parse(readFileSync(path.join(lib, 'registry', 'skills.json'), 'utf8')).skills;
    expect(rankEntries(skills, 'quarterly tax accounting spreadsheet')).toEqual([]);
  });

  it('drops short and stop words when tokenizing', () => {
    expect(tokenize('the game and a jump')).toEqual(['jump']);
  });
});

// @ts-expect-error plain ESM script without type declarations
import { buildFacades, facadeFor } from '../scripts/build-kit-facades.mjs';
// @ts-expect-error plain ESM script without type declarations
import { kitFlat } from '../scripts/build-distributions.mjs';

describe('module packaging', () => {
  it('writes each Kit export as a facade that re-exports its module', () => {
    const f = facadeFor('kit/random', 'math/random');
    expect(f.file).toBe('packages/kit/src/random.ts');
    expect(f.text).toContain("export * from '../../../library/gamedna/modules/math/random/implementation.js';");
    expect(buildFacades(repo).size).toBe(32);
  });

  it('flattens the Kit so each import is a sibling file or three', () => {
    const flat = kitFlat(repo) as Map<string, string>;
    // One facade per module, plus an implementation file and any adapter files.
    expect([...flat.keys()].filter((k) => !k.includes('.') || /^[a-z][a-z-]*\.ts$/.test(k)).length).toBe(32);
    for (const [name, text] of flat) {
      for (const m of text.matchAll(/from '([^']+)'/g)) {
        const spec = m[1] ?? '';
        expect(spec === 'three' || spec.startsWith('three/') || /^\.\/[a-z][a-z-]*(\.[a-z]+)?\.js$/.test(spec), `${name} imports ${spec}`).toBe(true);
      }
    }
  });
});


describe('routing regression cases', () => {
  it.each([["Add a smooth third-person camera that avoids walls","camera-systems"],["Improve the drifting and braking of the car","vehicle-dynamics"],["Make enemies patrol and chase the player when they see them","enemy-ai"],["Limit the number of sound effects playing at once","audio-design"],["Reduce frame spikes when many objects spawn","performance-budgets"]])('prioritizes the relevant skill for %s', (request, expected) => {
    const skills = JSON.parse(readFileSync(path.join(lib, 'registry', 'skills.json'), 'utf8')).skills;
    expect(rankEntries(skills, request)[0]?.entry.id).toBe(expected);
  });
});
