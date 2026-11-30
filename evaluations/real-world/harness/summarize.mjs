#!/usr/bin/env node
// Writes site/data/results.json from evaluations/real-world/results/<build>.json and builds.json.
// The site shows each check's status, summary and headline metrics; the bulky details stay in results/.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '../../..');
const here = (p) => path.join(ROOT, 'evaluations/real-world', p);
const site = path.join(ROOT, 'site/data/results.json');
const current = JSON.parse(readFileSync(site, 'utf8'));
const builds = JSON.parse(readFileSync(here('builds.json'), 'utf8'));
const runs = Object.fromEntries(Object.keys(builds).map((b) => [b, JSON.parse(readFileSync(here(`results/${b}.json`), 'utf8'))]));

const keep = (m) => Object.fromEntries(Object.entries(m ?? {}).filter(([, v]) => typeof v === 'number' || typeof v === 'string'));
let latest = '';
for (const check of current.checks) {
  const game = current.games[check.game];
  for (const side of ['kiro', 'dna']) {
    const r = runs[game.builds[side]].results[check.id];
    if (!r) throw new Error(`${game.builds[side]} has no result for ${check.id}`);
    check.results[side] = { status: r.status, summary: r.summary, metrics: keep(r.metrics) };
    if (r.ran > latest) latest = r.ran;
  }
}
current.generated = latest;
current.chromium = runs[Object.keys(runs)[0]].chromium;
current.builds = Object.fromEntries(Object.entries(builds).map(([k, v]) => [k, { tests: v.tests, gameLines: v.gameLines, kitModules: v.kitModules }]));
current.score = Object.fromEntries(Object.entries(current.games).map(([g, game]) => [g, Object.fromEntries(['kiro', 'dna'].map((side) => [side, current.checks.filter((c) => c.game === g && c.results[side].status === 'pass').length]))]));
writeFileSync(site, JSON.stringify(current, null, 2) + '\n');
for (const c of current.checks) console.log(`${c.id.padEnd(5)} kiro ${c.results.kiro.status.padEnd(5)} | dna ${c.results.dna.status.padEnd(5)} | ${c.title}`);
console.log('score', JSON.stringify(current.score));
