// Objective metrics for one game project, printed as JSON. It reads files only: it does not build, test or
// run the game. Counts follow the benchmark's "Code shape" and "Reuse" rows in README.md.
//
//   node evaluations/development-quality/measure.mjs <project-dir>
//
// Source: every .ts and .tsx file outside src/kit/ and outside test files, including build scripts and vite.config.ts. Tests: *.test.* and *.spec.* files, with
// their it() and test() calls. Kit modules: distinct kit imports (@gamedna/kit/<name>, or a relative path into kit/).
// Commits: git rev-list --count HEAD, when the project is a git repository.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const SKIP = new Set(['node_modules', 'dist', '.git', '.gamedna', 'coverage']);
const TEST = /\.(test|spec)\.(ts|tsx|js|mjs)$/;
const SOURCE = /\.(ts|tsx)$/;

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (SKIP.has(entry)) continue;
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) yield* walk(full);
    else yield full;
  }
}

export function measure(root) {
  if (!existsSync(root) || !statSync(root).isDirectory()) throw new Error(`not a directory: ${root}`);
  const kitDir = path.join(root, 'src', 'kit');
  const source = { files: 0, lines: 0 };
  const tests = { files: 0, lines: 0, cases: 0 };
  const kitModules = new Set();

  for (const file of walk(root)) {
    if (!SOURCE.test(file)) continue;
    const text = readFileSync(file, 'utf8');
    if (TEST.test(file)) {
      tests.files++;
      tests.lines += text.split('\n').length;
      tests.cases += (text.match(/\b(it|test)\s*\(/g) ?? []).length;
      continue;
    }
    for (const m of text.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
      const spec = m[1];
      const kit = spec.match(/^@gamedna\/kit\/([\w-]+)/) ?? spec.match(/kit\/([\w-]+)(?:\.js|\.ts)?$/);
      if (kit && (spec.startsWith('@gamedna/kit') || spec.includes('kit/'))) kitModules.add(kit[1]);
    }
    if (file.startsWith(kitDir + path.sep)) continue;
    source.files++;
    source.lines += text.split('\n').length;
  }

  let commits = null;
  if (existsSync(path.join(root, '.git'))) {
    try {
      commits = Number(execFileSync('git', ['-C', root, 'rev-list', '--count', 'HEAD'], { encoding: 'utf8' }).trim());
    } catch {
      commits = null;
    }
  }
  return { root: path.basename(root), source, tests, kitModulesImported: [...kitModules].sort(), commits };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname;
if (isMain) {
  const dir = process.argv[2];
  if (!dir) {
    console.error('usage: node evaluations/development-quality/measure.mjs <project-dir>');
    process.exit(2);
  }
  console.log(JSON.stringify(measure(path.resolve(dir)), null, 2));
}
