// "Test it yourself" lab: two builds of the same game side by side, their recorded results,
// and live runs of the checks through the harness each build page loads (window.__dnaLab).
//
// Harness contract (same origin, written by the benchmark harness):
//   const lab = iframe.contentWindow.__dnaLab;
//   await lab.ready();                       // the game is ready
//   lab.tests                                // [{ id, title }]
//   await lab.run(id, { onProgress })        // { id, status, summary, metrics }
// A missing harness, a rejected promise or a bad result is shown as "could not run".
import { BUILD_LABELS, buildLabel, checksFor, chip, el, loadJSON, metricsBlock, normaliseResult } from './common.js';

const SIDES = ['kiro', 'dna'];
const BUILD_NAME = /^[a-z0-9][a-z0-9-]*$/;
const LOAD_TIMEOUT_MS = 60_000;
const READY_TIMEOUT_MS = 90_000;
const RUN_TIMEOUT_MS = 6 * 60_000;
const OFFLINE_NOTE = 'Recorded in headless Chromium; needs a phone or a touch screen';

const state = {
  results: null,
  game: null,
  free: false,
  running: false,
  frames: {},          // side -> frame controller for the current game
  checkUI: {},         // check id -> side -> result widgets
  live: {},            // check id -> side -> last live result (kept across tab switches)
  availability: new Map(), // build name -> Promise<boolean>
};

const $ = (id) => document.getElementById(id);

// ---------- Small async helpers ----------

function withTimeout(promise, ms, message) {
  let timer;
  const timeout = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(message)), ms); });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function errorText(err) {
  // Errors thrown inside a game page come from that page's realm, so `instanceof Error` is false here.
  if (err && typeof err === 'object' && typeof err.message === 'string' && err.message) return err.message;
  if (typeof err === 'string' && err) return err;
  return 'The check stopped with an unknown error.';
}

/** The build names in lab/builds.json (written by scripts/build-site.mjs), or null without it. */
let manifest = null;
function publishedBuilds() {
  manifest ??= loadJSON('lab/builds.json')
    .then((m) => (Array.isArray(m?.builds) ? m.builds.filter((b) => typeof b === 'string') : null))
    .catch(() => null);
  return manifest;
}

/** Whether lab/builds/<name>/index.html exists. Uses the manifest, else asks the server. Cached per build. */
function isAvailable(build) {
  if (!state.availability.has(build)) {
    const check = publishedBuilds().then((list) => list
      ? list.includes(build)
      : fetch(`lab/builds/${build}/index.html`, { method: 'HEAD', cache: 'no-cache' }).then((res) => res.ok, () => false));
    state.availability.set(build, check);
  }
  return state.availability.get(build);
}

// ---------- Frames ----------

function frameUrl(build) {
  const seed = Number.isInteger(state.results?.seed) ? state.results.seed : 7;
  return `lab/builds/${build}/index.html?dev${state.free ? '' : '&lab'}&seed=${seed}`;
}

function emptyScreen(screen, title, detail) {
  const box = el('div', 'empty');
  box.append(el('strong', '', title));
  if (detail) box.append(detail);
  screen.replaceChildren(box);
}

async function mountFrame(side) {
  const game = state.results.games[state.game];
  const build = String(game?.builds?.[side] ?? '');
  const ctl = { side, build, iframe: null, loaded: null, ready: null };
  state.frames[side] = ctl;

  const screen = $(`screen-${side}`);
  $(`build-${side}`).textContent = build;
  renderStats(side, build);
  emptyScreen(screen, 'Loading…');

  if (!BUILD_NAME.test(build)) {
    emptyScreen(screen, 'Build not available yet', el('span', '', 'No build is listed for this game.'));
    return;
  }
  const available = await isAvailable(build);
  if (state.frames[side] !== ctl) return; // the visitor switched games meanwhile
  if (!available) {
    const detail = el('span');
    detail.append('This build has not been published yet. It will load from ', el('code', '', `lab/builds/${build}/`), '.');
    emptyScreen(screen, 'Build not available yet', detail);
    return;
  }

  const iframe = document.createElement('iframe');
  iframe.title = `${game.title}, built by ${BUILD_LABELS[side]}`;
  ctl.loaded = new Promise((resolve) => iframe.addEventListener('load', () => resolve(), { once: true }));
  iframe.src = frameUrl(build);
  ctl.iframe = iframe;
  screen.replaceChildren(iframe);
}

function mountFrames() {
  for (const side of SIDES) mountFrame(side);
}

function renderStats(side, build) {
  const list = $(`stats-${side}`);
  const stats = state.results.builds?.[build] ?? {};
  const rows = [
    ['tests', 'tests'],
    ['gameLines', 'lines of game code'],
    ['kitModules', 'Kit modules'],
  ].filter(([key]) => typeof stats[key] === 'number');
  list.replaceChildren(...rows.map(([key, label]) => {
    const li = el('li');
    li.append(el('b', '', stats[key].toLocaleString('en')), ` ${label}`);
    return li;
  }));
  list.hidden = rows.length === 0;
}

/** Waits for the build page and its harness, then returns window.__dnaLab. */
async function getLab(ctl) {
  if (!ctl || !ctl.iframe) throw new Error('Build not available yet.');
  await withTimeout(ctl.loaded, LOAD_TIMEOUT_MS, 'The game page did not finish loading within a minute.');
  let lab;
  try {
    lab = ctl.iframe.contentWindow?.__dnaLab;
  } catch {
    throw new Error('The game page could not be reached from the lab.');
  }
  if (!lab || typeof lab.run !== 'function') throw new Error('The lab harness did not load in this build (window.__dnaLab is missing).');
  if (!ctl.ready) {
    ctl.ready = withTimeout(
      Promise.resolve().then(() => (typeof lab.ready === 'function' ? lab.ready() : undefined)),
      READY_TIMEOUT_MS,
      'The game did not report that it was ready within 90 seconds.',
    );
    ctl.ready.catch(() => { ctl.ready = null; });
  }
  await ctl.ready;
  return lab;
}

// ---------- Runs ----------

function liveResult(raw, id) {
  if (!raw || typeof raw !== 'object') return { status: 'could-not-run', summary: `The harness returned no result for ${id}.`, metrics: {} };
  const r = normaliseResult(raw);
  if (!['pass', 'fail', 'could-not-run'].includes(raw.status)) {
    return { status: 'could-not-run', summary: `The harness returned an unknown status (${String(raw.status)}).`, metrics: r.metrics };
  }
  return r;
}

async function runOne(check, side) {
  const ui = state.checkUI[check.id]?.[side];
  ui?.start();
  let result;
  try {
    const lab = await getLab(state.frames[side]);
    if (Array.isArray(lab.tests) && lab.tests.length && !lab.tests.some((t) => t && t.id === check.id)) {
      throw new Error(`This build's harness does not list check ${check.id}.`);
    }
    ui?.progress({ fraction: 0, note: 'Running' });
    const raw = await withTimeout(
      Promise.resolve().then(() => lab.run(check.id, { onProgress: (p) => ui?.progress(p) })),
      RUN_TIMEOUT_MS,
      'The check did not finish within 6 minutes.',
    );
    result = liveResult(raw, check.id);
  } catch (err) {
    result = { status: 'could-not-run', summary: errorText(err), metrics: {} };
  }
  (state.live[check.id] ??= {})[side] = result;
  ui?.finish(result);
  return result;
}

async function runOnBoth(check) {
  await Promise.allSettled(SIDES.map((side) => runOne(check, side)));
}

async function guardedRun(label, job) {
  if (state.running) return;
  setRunning(true, label);
  try {
    await job();
  } finally {
    setRunning(false);
  }
}

function setRunning(running, label = '') {
  state.running = running;
  document.querySelectorAll('[data-run], #run-all, #free-play, .tab').forEach((b) => { b.disabled = running || (b.matches('[data-run], #run-all') && state.free); });
  $('lab-panel').setAttribute('aria-busy', String(running));
  if (running) setStatus(label);
}

function setStatus(text) {
  $('lab-status').textContent = text;
}

// ---------- Check list ----------

function resultRow(kind) {
  const row = el('div', 'result-row');
  const body = el('div');
  row.append(el('span', 'kind', kind), body);
  return { row, body };
}

function fillResult(body, r) {
  const parts = [chip(r.status)];
  if (r.summary) parts.push(el('span', `summary${r.status === 'fail' ? ' is-fail' : ''}`, r.summary));
  const m = metricsBlock(r.metrics);
  if (m) parts.push(m);
  body.replaceChildren(...parts);
}

function makeSideUI(check, side) {
  const col = el('div', `result-col ${side}`);
  col.append(buildLabel(side, 'h4'));
  const recorded = resultRow('Recorded');
  fillResult(recorded.body, normaliseResult(check.results?.[side]));
  col.append(recorded.row);

  const live = resultRow('Live');
  live.row.hidden = true;
  col.append(live.row);

  let bar = null, note = null, pending = null, frame = 0;
  const api = {
    start() {
      live.row.hidden = false;
      const wrap = el('div', 'progress');
      bar = el('progress');
      bar.max = 1;
      bar.value = 0;
      bar.setAttribute('aria-label', `${check.id} progress, ${BUILD_LABELS[side]}`);
      note = el('span', 'note', 'Waiting for the game');
      wrap.append(bar, note);
      live.body.replaceChildren(chip('running'), wrap);
    },
    progress(p) {
      // The harness may report often; draw at most once per frame of this page.
      pending = p;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const f = Number(pending?.fraction);
        if (bar && Number.isFinite(f)) bar.value = Math.min(1, Math.max(0, f));
        if (note && typeof pending?.note === 'string' && pending.note) note.textContent = pending.note;
      });
    },
    finish(r) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      bar = note = null;
      live.row.hidden = false;
      fillResult(live.body, r);
    },
  };
  const previous = state.live[check.id]?.[side];
  if (previous) api.finish(previous);
  return { col, api };
}

function renderChecks() {
  const list = $('lab-list');
  state.checkUI = {};
  const checks = checksFor(state.results, state.game);
  const items = checks.map((check, i) => {
    const li = el('li', `lab-item paper ${i % 2 ? 'tilt-r' : 'tilt-l'}`);
    const sheet = el('div', i % 2 ? 'sheet sheet--alt' : 'sheet');
    const head = el('div', 'lab-item-head');
    const text = el('div');
    const h3 = el('h3');
    h3.append(el('span', 'check-id', check.id), el('span', '', check.title));
    text.append(h3, el('p', 'why', check.why));
    head.append(text);
    if (check.live) {
      const button = el('button', 'btn btn--small', 'Run on both');
      button.type = 'button';
      button.dataset.run = check.id;
      button.setAttribute('aria-label', `Run ${check.id}, ${check.title}, on both builds`);
      button.disabled = state.running || state.free;
      button.addEventListener('click', () => guardedRun(`Running ${check.id} on both builds…`, async () => {
        await runOnBoth(check);
        setStatus(`Finished ${check.id}. ${summaryLine(check.id)}`);
      }));
      head.append(button);
    } else {
      head.append(el('p', 'offline-note', OFFLINE_NOTE));
    }
    sheet.append(head);
    const grid = el('div', 'results-grid');
    state.checkUI[check.id] = {};
    for (const side of SIDES) {
      const { col, api } = makeSideUI(check, side);
      state.checkUI[check.id][side] = api;
      grid.append(col);
    }
    sheet.append(grid);
    li.append(sheet);
    return li;
  });
  list.replaceChildren(...items);
}

function summaryLine(id) {
  const r = state.live[id] ?? {};
  return SIDES.map((side) => `${BUILD_LABELS[side]}: ${r[side] ? r[side].status.replace(/-/g, ' ') : 'not run'}`).join('. ') + '.';
}

async function runAll() {
  const checks = checksFor(state.results, state.game).filter((c) => c.live);
  await guardedRun(`Running ${checks.length} live checks…`, async () => {
    for (const [i, check] of checks.entries()) {
      setStatus(`Running ${i + 1} of ${checks.length}: ${check.id}, ${check.title}…`);
      await runOnBoth(check);
    }
    setStatus(`Finished ${checks.length} live checks for ${state.results.games[state.game].title}.`);
  });
}

// ---------- Tabs and toggles ----------

function selectGame(id, { focus = false } = {}) {
  if (state.running || !state.results.games[id]) return;
  state.game = id;
  const game = state.results.games[id];
  document.querySelectorAll('.tab').forEach((tab) => {
    const on = tab.dataset.game === id;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    if (on && focus) tab.focus();
  });
  const panel = $('lab-panel');
  panel.setAttribute('aria-labelledby', `tab-${id}`);
  $('lab-pitch').textContent = `${game.title}: ${game.pitch}.`;
  if (location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`);
  setStatus('');
  mountFrames();
  renderChecks();
}

function renderTabs() {
  const tabs = $('lab-tabs');
  const ids = Object.keys(state.results.games);
  tabs.replaceChildren(...ids.map((id) => {
    const tab = el('button', 'tab');
    tab.type = 'button';
    tab.id = `tab-${id}`;
    tab.dataset.game = id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', 'lab-panel');
    tab.append(el('span', 'tab-id', id), state.results.games[id].title);
    tab.addEventListener('click', () => selectGame(id));
    tab.addEventListener('keydown', (e) => {
      const i = ids.indexOf(id);
      let next = null;
      if (e.key === 'ArrowRight') next = ids[(i + 1) % ids.length];
      else if (e.key === 'ArrowLeft') next = ids[(i - 1 + ids.length) % ids.length];
      else if (e.key === 'Home') next = ids[0];
      else if (e.key === 'End') next = ids[ids.length - 1];
      if (next) {
        e.preventDefault();
        document.getElementById(`tab-${next}`)?.focus();
      }
    });
    return tab;
  }));
}

function setFreePlay(on) {
  if (state.running) return;
  state.free = on;
  const toggle = $('free-play');
  toggle.setAttribute('aria-pressed', String(on));
  $('free-play-state').textContent = on ? 'On' : 'Off';
  document.querySelectorAll('[data-run], #run-all').forEach((b) => { b.disabled = on; });
  $('free-play-note').hidden = !on;
  setStatus(on ? 'Free play: both games reloaded without the lab harness hooks. Live checks are paused.' : 'Lab mode: both games reloaded for live checks.');
  for (const ctl of Object.values(state.frames)) {
    if (ctl?.iframe) {
      ctl.ready = null;
      ctl.loaded = new Promise((resolve) => ctl.iframe.addEventListener('load', () => resolve(), { once: true }));
      ctl.iframe.src = frameUrl(ctl.build);
    }
  }
}

// ---------- Start ----------

async function start() {
  try {
    state.results = await loadJSON('data/results.json');
  } catch (err) {
    $('lab-panel').replaceChildren(el('p', 'lab-foot', `The results could not be loaded (${errorText(err)}).`));
    return;
  }
  const ids = Object.keys(state.results?.games ?? {});
  if (!ids.length) return;
  renderTabs();
  $('run-all').addEventListener('click', runAll);
  $('free-play').addEventListener('click', () => setFreePlay(!state.free));
  window.addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    if (id !== state.game && ids.includes(id)) selectGame(id);
  });
  const fromHash = location.hash.slice(1);
  selectGame(ids.includes(fromHash) ? fromHash : ids[0]);
}

start();
