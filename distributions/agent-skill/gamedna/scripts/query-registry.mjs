#!/usr/bin/env node
// Looks up GameDNA skills and modules in the registry by keyword. Deterministic: it counts
// keyword matches in each entry's id, description, topics and category. It uses no model, no
// embeddings and no network. Deciding relevance is the host agent's job; this only narrows the list.
//
//   node scripts/query-registry.mjs "third person camera" [--category interaction] [--modules] [--limit 8] [--json]
//
// Run from anywhere. Paths are resolved from this file's location, so the library can sit in any folder.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const REGISTRY = path.resolve(import.meta.dirname, '..', 'registry');
const STOP = new Set(['the', 'and', 'for', 'with', 'use', 'when', 'how', 'that', 'this', 'from', 'into', 'game', 'games']);

export function tokenize(text) {
  return [...new Set(String(text).toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP.has(w)))];
}

/** Scores entries by how many query words appear in their id, category, description or topics. */
export function rankEntries(entries, query, { category } = {}) {
  const words = tokenize(query);
  const scored = [];
  for (const e of entries) {
    if (category && e.category !== category) continue;
    const haystack = tokenize([e.id, e.category, e.description, ...(e.topics ?? []), e.title ?? ''].join(' '));
    const hit = words.filter((w) => haystack.includes(w) || haystack.some((h) => h.startsWith(w)));
    if (hit.length > 0) scored.push({ score: hit.length, matched: hit, entry: e });
  }
  return scored.sort((a, b) => b.score - a.score || (a.entry.id < b.entry.id ? -1 : 1));
}

function main(argv) {
  const json = argv.includes('--json');
  const modules = argv.includes('--modules');
  const get = (flag) => { const i = argv.indexOf(flag); return i >= 0 ? argv[i + 1] : undefined; };
  const limit = Number(get('--limit') ?? 8);
  const category = get('--category');
  const words = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--category' || argv[i] === '--limit') i++;
    else if (!argv[i].startsWith('--')) words.push(argv[i]);
  }
  const query = words.join(' ');
  if (!query.trim()) {
    console.error('usage: query-registry.mjs "<keywords>" [--category <id>] [--modules] [--limit <n>] [--json]');
    process.exit(2);
  }
  const entries = modules
    ? JSON.parse(readFileSync(path.join(REGISTRY, 'modules.json'), 'utf8')).modules.map((m) => ({ ...m, category: m.targetCategory, description: `${m.id} ${m.skills.join(' ')}` }))
    : JSON.parse(readFileSync(path.join(REGISTRY, 'skills.json'), 'utf8')).skills;
  const results = rankEntries(entries, query, { category }).slice(0, limit).map((r) => ({
    id: r.entry.id,
    category: r.entry.category,
    path: modules ? r.entry.implementation : r.entry.path,
    score: r.score,
    matched: r.matched,
    description: r.entry.description,
  }));
  if (json) console.log(JSON.stringify(results, null, 2));
  else if (results.length === 0) console.log('no matches; read registry/index.json for the category list');
  else for (const r of results) console.log(`${r.score}\t${r.id}\t${r.category}\t${r.path ?? ''}\t${r.description.slice(0, 120)}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main(process.argv.slice(2));
