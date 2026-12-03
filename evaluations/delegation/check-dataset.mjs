// Validates the delegation dataset against the library: every role and skill named must exist, each mode must
// be known, and multi-system cases must name at least two roles. It runs no host and makes no selection claims.
// Run with: node evaluations/delegation/check-dataset.mjs
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const lib = path.resolve(here, '..', '..', 'library', 'gamedna', 'registry');
const roles = new Set(JSON.parse(readFileSync(path.join(lib, 'agents.json'), 'utf8')).agents.map((a) => a.id));
const skills = new Set(JSON.parse(readFileSync(path.join(lib, 'skills.json'), 'utf8')).skills.map((s) => s.id));
const MODES = ['A-direct', 'B-focused', 'C-multi-system', 'D-complete-game'];
const problems = [];
const ids = new Set();
const lines = readFileSync(path.join(here, 'dataset', 'cases.jsonl'), 'utf8').split('\n').filter(Boolean);
for (const [i, line] of lines.entries()) {
  let c;
  try { c = JSON.parse(line); } catch { problems.push(`line ${i + 1}: invalid JSON`); continue; }
  if (ids.has(c.id)) problems.push(`${c.id}: duplicate id`);
  ids.add(c.id);
  if (!c.request || c.request.length < 15) problems.push(`${c.id}: request missing or too short`);
  if (!MODES.includes(c.mode)) problems.push(`${c.id}: unknown mode ${c.mode}`);
  for (const r of c.roles ?? []) if (!roles.has(r)) problems.push(`${c.id}: unknown role ${r}`);
  for (const s of c.skills ?? []) if (!skills.has(s)) problems.push(`${c.id}: unknown skill ${s}`);
  if (c.mode === 'C-multi-system' && (c.roles ?? []).length < 2) problems.push(`${c.id}: multi-system cases name at least two roles`);
  if (c.mode === 'A-direct' && (c.roles ?? []).length > 0) problems.push(`${c.id}: direct cases delegate to no role`);
}
const byMode = lines.reduce((acc, l) => { const m = JSON.parse(l).mode; acc[m] = (acc[m] ?? 0) + 1; return acc; }, {});
console.log(`delegation dataset: ${lines.length} case(s), ${JSON.stringify(byMode)}, ${problems.length} problem(s)`);
for (const p of problems) console.error(p);
process.exit(problems.length ? 1 : 0);
