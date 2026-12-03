// Validates the development-quality briefs: unique ids, a brief long enough to test, a definition of done, and
// rubric criteria that exist in rubric.md. It builds nothing and scores nothing.
// Run with: node evaluations/development-quality/check.mjs
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

// Criterion names are the first cell of each row of the rubric table.
const criteria = new Set(
  readFileSync(path.join(here, 'rubric.md'), 'utf8')
    .split('\n')
    .filter((l) => l.startsWith('| ') && !l.startsWith('| Criterion') && !l.startsWith('| ---'))
    .map((l) => l.split('|')[1].trim()),
);

const problems = [];
const ids = new Set();
const lines = readFileSync(path.join(here, 'dataset', 'briefs.jsonl'), 'utf8').split('\n').filter(Boolean);
for (const [i, line] of lines.entries()) {
  let b;
  try { b = JSON.parse(line); } catch { problems.push(`line ${i + 1}: invalid JSON`); continue; }
  if (!b.id || !/^[a-z][a-z0-9-]*$/.test(b.id)) problems.push(`${b.id}: id must be lowercase words joined by hyphens`);
  if (ids.has(b.id)) problems.push(`${b.id}: duplicate id`);
  ids.add(b.id);
  if (!b.brief || b.brief.length < 200) problems.push(`${b.id}: brief missing or shorter than 200 characters`);
  if (!Array.isArray(b.definitionOfDone) || b.definitionOfDone.length === 0) problems.push(`${b.id}: definitionOfDone must list commands`);
  if (!b.provenance) problems.push(`${b.id}: provenance is required`);
  if (!Array.isArray(b.rubricFocus) || b.rubricFocus.length < 2) problems.push(`${b.id}: name at least two rubric criteria`);
  for (const c of b.rubricFocus ?? []) if (!criteria.has(c)) problems.push(`${b.id}: unknown rubric criterion "${c}"`);
}
if (criteria.size !== 11) problems.push(`rubric.md has ${criteria.size} criteria, expected 11`);
console.log(`development-quality briefs: ${lines.length} brief(s), ${criteria.size} rubric criteria, ${problems.length} problem(s)`);
for (const p of problems) console.error(p);
process.exit(problems.length ? 1 : 0);
