import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain ESM script without type declarations
import { runFixtureFile, FIXTURE_FILES } from './fixture-runner.mjs';

const repo = path.resolve(import.meta.dirname, '..');

describe('language-neutral fixtures', () => {
  it('lists every module fixture file', () => {
    const base = path.join(repo, 'library/gamedna/modules');
    const found: string[] = [];
    for (const cat of readdirSync(base)) for (const name of readdirSync(path.join(base, cat))) {
      const file = path.join(base, cat, name, 'fixtures.json');
      if (existsSync(file)) found.push(file);
    }
    expect(found.sort()).toEqual([...FIXTURE_FILES].sort());
    expect(found.length).toBeGreaterThanOrEqual(3);
  });

  for (const file of FIXTURE_FILES as string[]) {
    it(`passes ${path.relative(repo, file)}`, async () => {
      const result = await runFixtureFile(file);
      expect(result.failures, JSON.stringify(result.failures, null, 2)).toEqual([]);
      expect(result.passed).toBeGreaterThan(0);
      expect(result.skipped, 'skipped cases are not passes').toBe(0);
      expect(JSON.parse(readFileSync(file, 'utf8')).cases.length).toBe(result.passed);
    });
  }
});
