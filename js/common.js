// Shared helpers for the GameDNA site: data loading and result chips.
// Every value from JSON or from a game page is written with textContent, never as HTML.

export const STATUS_LABELS = {
  pass: 'Pass',
  fail: 'Fail',
  'could-not-run': 'Could not run',
  pending: 'Pending',
  running: 'Running',
  unavailable: 'Not available',
};

export const BUILD_LABELS = { kiro: 'Kiro alone', dna: 'Kiro + GameDNA' };

/** Fetches a JSON file next to the page. Throws an Error with a readable message. */
export async function loadJSON(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${url} returned HTTP ${res.status}`);
  return res.json();
}

/** Creates an element with optional class name and text. */
export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

/** Normalises a recorded or live result so the page never trusts its shape. */
export function normaliseResult(r) {
  const status = r && typeof r.status === 'string' && r.status in STATUS_LABELS ? r.status : 'pending';
  const summary = r && typeof r.summary === 'string' ? r.summary : '';
  const metrics = r && r.metrics && typeof r.metrics === 'object' && !Array.isArray(r.metrics) ? r.metrics : {};
  return { status, summary, metrics };
}

/** A status chip. The visible word carries the meaning; colour only repeats it. */
export function chip(status) {
  const known = status in STATUS_LABELS ? status : 'pending';
  return el('span', `chip chip--${known}`, STATUS_LABELS[known]);
}

/** The label for a build column, with the highlighter on "GameDNA". */
export function buildLabel(side, tag = 'span') {
  const node = el(tag, side === 'dna' ? 'label-dna' : 'label-kiro');
  if (side === 'dna') {
    node.append('Kiro + ');
    node.append(el('span', 'hl', 'GameDNA'));
  } else {
    node.textContent = BUILD_LABELS.kiro;
  }
  return node;
}

/** A collapsible list of measured numbers, or null when there are none. */
export function metricsBlock(metrics) {
  const entries = Object.entries(metrics ?? {}).filter(([, v]) => typeof v === 'number' || typeof v === 'string');
  if (!entries.length) return null;
  const details = el('details', 'metrics');
  details.append(el('summary', '', 'Numbers'));
  const dl = el('dl');
  for (const [k, v] of entries) {
    dl.append(el('dt', '', k));
    dl.append(el('dd', '', typeof v === 'number' ? formatNumber(v) : v));
  }
  details.append(dl);
  return details;
}

function formatNumber(n) {
  if (!Number.isFinite(n)) return String(n);
  if (Number.isInteger(n)) return n.toLocaleString('en');
  return n.toLocaleString('en', { maximumFractionDigits: 3 });
}

/** Checks of one game, in file order. */
export function checksFor(results, gameId) {
  return (Array.isArray(results?.checks) ? results.checks : []).filter((c) => c && c.game === gameId);
}
