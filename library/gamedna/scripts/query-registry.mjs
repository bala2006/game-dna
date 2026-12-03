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

// Weight positive domain metadata, ignore negative cross-references, and normalize common task terms.
function terms(text){const stop=new Set(['the','and','for','with','use','when','how','that','this','from','into','game','games','make','add','improve','reduce','many','once','they','them','number','playing','player']);const alias={enemies:'enemy',cameras:'camera',sounds:'sound',effects:'effect',frames:'frame',walls:'wall',drifting:'drift',braking:'brake',patrols:'patrol',spikes:'spike',objects:'object',spawning:'spawn',stutters:'stutter',stuttering:'stutter'};return [...new Set(String(text).toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>=3&&!stop.has(w)).map(w=>alias[w]??w))]}
function expand(words){const groups=[['enemy','patrol','chase','perception'],['sound','audio','mixing','voice'],['frame','spike','stutter','profiling','pooling'],['drift','brake','handling','vehicle']];const out=new Set(words);for(const g of groups)if(g.some(w=>out.has(w)))for(const w of g)out.add(w);return [...out]}
export function rankEntries(entries,query,{category}={}){const words=terms(query), expanded=expand(words);const scored=[];for(const e of entries){if(category&&e.category!==category)continue;const primary=terms([e.id,e.category,...(e.topics??[]),e.title??''].join(' '));const description=terms(String(e.description??'').split(/\bNot for\b/i)[0]);const scoreFor=w=>primary.includes(w)?5:description.includes(w)?2:0;const matched=words.filter(w=>scoreFor(w)>0);const score=words.reduce((n,w)=>n+scoreFor(w),0)+expanded.filter(w=>!words.includes(w)).reduce((n,w)=>n+scoreFor(w)*0.5,0);if(score>0)scored.push({score,matched,entry:e})}return scored.sort((a,b)=>b.score-a.score||(a.entry.id<b.entry.id?-1:1))}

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
