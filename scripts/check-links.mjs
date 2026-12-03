#!/usr/bin/env node
// Checks that every relative link and every repository path quoted in the README, the CONTRIBUTING
// guide, the changelog and the documents in docs/ points at a file or folder that exists.
// External links (http, https, mailto) and pure anchors are not fetched and are not checked.
//
//   node scripts/check-links.mjs
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const FILES = ['README.md', 'CONTRIBUTING.md', 'CHANGELOG.md', ...readdirSync(path.join(ROOT, 'docs'))
  .filter((f) => f.endsWith('.md')).map((f) => path.join('docs', f)), ...readdirSync(path.join(ROOT, 'templates')).filter((f) => f.endsWith('.md')).map((f) => path.join('templates', f))];
// Documents whose history mentions old paths on purpose. Their links are checked, but their quoted paths are not.
const HISTORICAL = new Set(['CHANGELOG.md', 'docs/SUBMISSION.md', 'docs/GameDNA_PRD_v1.1_Kiroween.md', 'docs/MIGRATION_INVENTORY.md', 'docs/MIGRATION.md']);
const TOP = /^(library|scripts|integrations|distributions|packages|examples|evaluations|docs|tests|templates|site|\.github|integration)\//;

/** Problems found in one document: `[rel-file, line, target, reason]`. */
export function checkFile(rel, text) {
  const problems = [];
  const dir = path.dirname(path.join(ROOT, rel));
  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/\]\((?!https?:|mailto:|#)([^)\s]+)\)/g)) {
      const target = m[1].split('#')[0];
      if (target && !existsSync(path.resolve(dir, target))) problems.push([rel, i + 1, target, 'link target does not exist']);
    }
    if (!HISTORICAL.has(rel)) {
      for (const m of line.matchAll(/`([^`\s]+)`/g)) {
        const p = m[1];
        if (!TOP.test(p) || p.includes('<') || p.includes('*') || /\.(ts|mjs|md|json|jsonl|ts|yml|toml)$/.test(p) === false && !p.endsWith('/')) continue;
        if (!existsSync(path.join(ROOT, p.replace(/\/$/, '')))) problems.push([rel, i + 1, p, 'quoted repository path does not exist']);
      }
    }
  });
  return problems;
}

const isMain = import.meta.url === pathToFileURL(process.argv[1] ?? '').href;
if (isMain) {
  const problems = FILES.flatMap((f) => checkFile(f, readFileSync(path.join(ROOT, f), 'utf8')));
  for (const [f, line, target, reason] of problems) console.error(`${f}:${line}: ${reason}: ${target}`);
  console.log(`check-links: ${FILES.length} file(s), ${problems.length} problem(s)`);
  process.exit(problems.length ? 1 : 0);
}
