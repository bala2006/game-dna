// Estimates the knowledge text each arm would place in an agent's context, for sample game tasks.
//
// IMPORTANT: these are ESTIMATES. They count characters of the library files each arm would read and
// divide by four. They are not host token counts, and they include no model telemetry. The evaluation
// in docs/CONTEXT-EFFICIENCY.md needs real host usage reports before any efficiency claim is made.
//
//   node evaluations/context-efficiency/measure.mjs            print the table
//   node evaluations/context-efficiency/measure.mjs --write    also write results/estimate-<date>.json
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rankEntries } from '../../library/gamedna/scripts/query-registry.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '..', '..');
const lib = path.join(repo, 'library', 'gamedna');
const tokensFromChars = (n) => Math.ceil(n / 4);
const read = (p) => readFileSync(p, 'utf8');

/** Every markdown file under a folder, sorted. */
function mdFiles(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...mdFiles(full));
    else if (e.name.endsWith('.md')) out.push(full);
  }
  return out;
}

// Everything a bulk-loaded host would have to hold: all guides, profiles, genres, roles and procedures.
const bulkFiles = [
  ...mdFiles(path.join(lib, 'skills')),
  ...mdFiles(path.join(lib, 'modules')),
  ...mdFiles(path.join(lib, 'genres')),
  ...mdFiles(path.join(lib, 'engines')),
  ...mdFiles(path.join(lib, 'agents')),
  ...mdFiles(path.join(lib, 'orchestration')),
];
const bulkChars = bulkFiles.reduce((n, f) => n + read(f).length, 0);

const skills = JSON.parse(read(path.join(lib, 'registry', 'skills.json'))).skills;
const agents = JSON.parse(read(path.join(lib, 'registry', 'agents.json'))).agents;
const root = read(path.join(lib, 'SKILL.md'));
const index = read(path.join(lib, 'registry', 'index.json'));

// Sample game tasks. Each task is a request a player or developer would type.
const TASKS = [
  { id: 'camera', request: 'Add a smooth third-person camera that avoids walls' },
  { id: 'vehicle', request: 'Improve the drifting and braking of the car' },
  { id: 'enemy', request: 'Make enemies patrol and chase the player when they see them' },
  { id: 'audio', request: 'Limit the number of sound effects playing at once' },
  { id: 'performance', request: 'Reduce frame spikes when many objects spawn' },
];

const SPECIALIST_PACKET_CHARS = 1200; // a typical packet near 300 tokens, per orchestration/delegation.md

function measureTask(task) {
  const ranked = rankEntries(skills, task.request).slice(0, 3);
  const top = ranked[0]?.entry;
  const expected = { camera: 'camera-systems', vehicle: 'vehicle-dynamics', enemy: 'enemy-ai', audio: 'audio-design', performance: 'performance-budgets' }[task.id];
  if (top?.id !== expected) throw new Error(`${task.id}: expected ${expected}, got ${top?.id ?? 'none'}`);
  const cat = top?.category ?? 'simulation';
  const categoryFile = read(path.join(lib, 'registry', 'categories', `${cat}.json`));
  const queryResult = JSON.stringify(ranked.map((r) => ({ id: r.entry.id, path: r.entry.path, description: r.entry.description })));
  const guides = ranked.slice(0, 1).map((r) => read(path.join(lib, r.entry.path)));
  const dynamic = root.length + index.length + categoryFile.length + queryResult.length + guides.reduce((n, g) => n + g.length, 0);

  // Specialists: the roles that own the top skill, at most two.
  const roles = (top?.roles ?? []).slice(0, 2).map((id) => agents.find((a) => a.id === id)).filter(Boolean);
  const specialistChars = roles.map((role) => {
    const roleText = read(path.join(lib, role.path));
    const domain = top && role.skills.includes(top.id) ? read(path.join(lib, top.path)).length : 0;
    return { role: role.id, context: roleText.length + domain + SPECIALIST_PACKET_CHARS };
  });
  const delegatedTotal = dynamic + specialistChars.reduce((n, s) => n + s.context, 0);
  const delegatedMax = Math.max(dynamic, ...specialistChars.map((s) => s.context));

  return {
    task: task.id,
    request: task.request,
    topSkill: top?.id ?? null,
    roles: roles.map((r) => r.id),
    estTokens: {
      armA_noGameDNA: 0,
      armB_bulk: tokensFromChars(bulkChars),
      armC_dynamic: tokensFromChars(dynamic),
      armD_delegated_total: tokensFromChars(delegatedTotal),
      armD_delegated_largest_agent: tokensFromChars(delegatedMax),
    },
  };
}

const results = TASKS.map(measureTask);
const summary = {
  method: 'Estimates: characters divided by 4 of the files each arm would read. No host telemetry.',
  bulkFiles: bulkFiles.length,
  bulkChars,
  tasks: results,
};

console.log('Estimated knowledge text per arm (characters / 4). Not host token counts.');
console.log(`bulk library: ${bulkFiles.length} files, about ${tokensFromChars(bulkChars)} estimated tokens`);
for (const r of results) {
  const e = r.estTokens;
  console.log(`${r.task.padEnd(12)} B bulk ${String(e.armB_bulk).padStart(6)}  C dynamic ${String(e.armC_dynamic).padStart(6)}  D total ${String(e.armD_delegated_total).padStart(6)}  D largest agent ${String(e.armD_delegated_largest_agent).padStart(6)}  skill ${r.topSkill}`);
}
if (process.argv.includes('--write')) {
  const date = new Date().toISOString().slice(0, 10);
  const out = path.join(here, 'results');
  mkdirSync(out, { recursive: true });
  writeFileSync(path.join(out, `estimate-${date}.json`), `${JSON.stringify(summary, null, 2)}\n`);
  console.log(`wrote results/estimate-${date}.json`);
}
