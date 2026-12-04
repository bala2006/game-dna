// KIT-01: every file under src/kit is a copy of a GameDNA library module and must stay byte-identical to it.
// The check runs only inside the GameDNA repository, where library/gamedna/modules exists.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const gameRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const kitDir = path.join(gameRoot, 'src', 'kit');
const libraryDir = path.resolve(gameRoot, '..', '..', 'library', 'gamedna', 'modules');

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const sha256 = (file: string) => createHash('sha256').update(readFileSync(file)).digest('hex');

describe('GameDNA kit copies (KIT-01)', () => {
  it.skipIf(!existsSync(libraryDir))('every src/kit file matches its library module byte for byte', () => {
    const files = walk(kitDir);
    expect(files.length).toBeGreaterThan(0);
    const mismatches = files
      .filter((file) => {
        const library = path.join(libraryDir, path.relative(kitDir, file));
        return !existsSync(library) || sha256(library) !== sha256(file);
      })
      .map((file) => path.relative(kitDir, file));
    expect(mismatches).toEqual([]);
  });
});
