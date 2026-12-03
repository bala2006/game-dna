// Validates the activation dataset: required fields, allowed values, unique ids, and category coverage.
// It does not run any host. Run with: node evaluations/activation/check-dataset.mjs
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(here, 'dataset', 'cases.jsonl');
const REQUIRED_CATEGORIES = ['clear-game', 'ambiguous-game', 'existing-game-change', 'empty-workspace', 'non-game', 'mid-conversation-game', 'moving-away'];
const problems = [];
const ids = new Set();
const counts = {};
const lines = readFileSync(file, 'utf8').split('\n').filter(Boolean);
lines.forEach((line, i) => {
  let c;
  try { c = JSON.parse(line); } catch (e) { problems.push(`line ${i + 1}: invalid JSON`); return; }
  for (const k of ['id', 'category', 'prompt', 'expect']) if (typeof c[k] !== 'string' || c[k].trim() === '') problems.push(`${c.id ?? `line ${i + 1}`}: missing ${k}`);
  if (!['activate', 'stay-inactive'].includes(c.expect)) problems.push(`${c.id}: expect must be activate or stay-inactive`);
  if (ids.has(c.id)) problems.push(`${c.id}: duplicate id`);
  ids.add(c.id);
  counts[c.category] = (counts[c.category] ?? 0) + 1;
});
for (const cat of REQUIRED_CATEGORIES) if (!counts[cat]) problems.push(`category ${cat} has no cases`);
const expectCounts = lines.reduce((acc, l) => { const c = JSON.parse(l); acc[c.expect] = (acc[c.expect] ?? 0) + 1; return acc; }, {});
if (!expectCounts.activate || !expectCounts['stay-inactive']) problems.push('both activate and stay-inactive cases are required');
console.log(`activation dataset: ${lines.length} case(s), ${JSON.stringify(expectCounts)}, categories ${JSON.stringify(counts)}, ${problems.length} problem(s)`);
for (const p of problems) console.error(p);
process.exit(problems.length ? 1 : 0);
