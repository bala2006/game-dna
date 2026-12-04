// Behaviour shared by the site's pages. Each part runs only on pages that have its elements:
// old landing-page anchors, demo chapters, the real-world scoreboard, copy buttons and game loops.
import { buildLabel, checksFor, chip, el, loadJSON, normaliseResult } from './common.js';

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// The landing page used to hold every section. Links to its old anchors open the new section pages.
const MOVED = { video: 'demo.html', what: 'inside.html', test: 'results.html', play: 'games.html#play', kiro: 'built-with-kiro.html', install: 'install.html' };

function redirectOldAnchors() {
  const id = location.hash.slice(1);
  if (/\/(index\.html)?$/.test(location.pathname) && Object.hasOwn(MOVED, id)) location.replace(MOVED[id]);
}

// Chapter links reload the embedded player at their time; without JavaScript they open YouTube there.
function setUpChapters() {
  const frame = document.querySelector('#video-slot iframe');
  if (!frame) return;
  const base = new URL(frame.src);
  for (const link of document.querySelectorAll('[data-seek]')) {
    link.addEventListener('click', (event) => {
      const seconds = Number(link.dataset.seek);
      if (!Number.isInteger(seconds) || seconds < 0) return;
      event.preventDefault();
      const url = new URL(base);
      url.searchParams.set('start', String(seconds));
      url.searchParams.set('autoplay', '1');
      frame.src = url.href;
      frame.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'center' });
    });
  }
}

// Game footage loops play muted while on screen. With reduced motion they keep their controls and wait.
function setUpLoops() {
  const videos = [...document.querySelectorAll('video[loop]')];
  if (!videos.length || reducedMotion() || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => { target.controls = true; });
      else target.pause();
    }
  }, { threshold: 0.35 });
  for (const video of videos) {
    video.controls = false;
    video.preload = 'auto';
    observer.observe(video);
  }
}

function tallyText(checks, side) {
  const statuses = checks.map((c) => normaliseResult(c.results?.[side]).status);
  const measured = statuses.filter((s) => s !== 'pending');
  if (!measured.length) return { value: '–', of: `/ ${checks.length}`, label: 'not measured yet' };
  const passed = statuses.filter((s) => s === 'pass').length;
  return { value: String(passed), of: `/ ${checks.length}`, label: 'checks passed' };
}

function renderBoard(results, gameId, game) {
  const checks = checksFor(results, gameId);
  const article = el('article', `board paper tape ${gameId === 'LL' ? 'tilt-l' : 'tilt-r'}`);
  article.setAttribute('aria-labelledby', `board-${gameId}`);
  const sheet = el('div', gameId === 'LL' ? 'sheet' : 'sheet sheet--alt');
  const title = el('h3', '', game.title);
  title.id = `board-${gameId}`;
  sheet.append(title, el('p', 'pitch', game.pitch));

  const tally = el('dl', 'tally');
  for (const side of ['kiro', 'dna']) {
    const t = tallyText(checks, side);
    const box = el('div', side);
    const dt = el('dt');
    dt.append(buildLabel(side));
    const dd = el('dd');
    dd.append(t.value, ' ', el('small', '', t.of));
    dd.append(el('span', 'visually-hidden', ` ${t.label}`));
    box.append(dt, dd);
    tally.append(box);
  }
  sheet.append(tally);

  const list = el('ol', 'checklist');
  for (const c of checks) {
    const li = el('li');
    const head = el('p', 'check-title');
    head.append(el('span', 'check-id', c.id), el('span', '', c.title));
    li.append(head);
    const pair = el('dl', 'pair');
    for (const side of ['kiro', 'dna']) {
      const r = normaliseResult(c.results?.[side]);
      const box = el('div');
      const dt = el('dt');
      dt.append(buildLabel(side));
      const dd = el('dd');
      dd.append(chip(r.status));
      if (r.summary) dd.append(el('span', `summary${r.status === 'fail' ? ' is-fail' : ''}`, r.summary));
      box.append(dt, dd);
      pair.append(box);
    }
    li.append(pair);
    list.append(li);
  }
  sheet.append(list);

  const foot = el('p', 'board-foot');
  const link = el('a', '', `Run the ${game.title} checks yourself`);
  link.href = `lab.html#${gameId}`;
  foot.append(link);
  sheet.append(foot);
  article.append(sheet);
  return article;
}

function formatDate(value) {
  const d = new Date(String(value));
  return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

async function setUpScoreboard() {
  const boards = document.getElementById('boards');
  if (!boards) return;
  try {
    const results = await loadJSON('data/results.json');
    const games = results && typeof results.games === 'object' ? Object.entries(results.games) : [];
    boards.replaceChildren(...games.map(([id, game]) => renderBoard(results, id, game)));
    const note = document.getElementById('boards-note');
    if (note) {
      note.textContent = results.generated
        ? `Recorded on ${formatDate(results.generated)} with seed ${String(results.seed)}.`
        : 'The builds have not been measured yet. Results appear here once they are recorded.';
      note.hidden = false;
    }
  } catch (err) {
    boards.replaceChildren(el('p', 'board-foot', `The results could not be loaded (${err instanceof Error ? err.message : String(err)}).`));
  }
}

function setUpCopy() {
  const status = document.getElementById('copy-status');
  for (const button of document.querySelectorAll('[data-copy-target]')) {
    const label = button.dataset.copyLabel ?? button.textContent.trim();
    let reset;
    button.addEventListener('click', async () => {
      const target = document.getElementById(button.dataset.copyTarget ?? '');
      if (!target) return;
      const text = target.textContent
        .split('\n')
        .filter((line) => button.id !== 'copy-install' || !line.trim().startsWith('#'))
        .join('\n')
        .trim();
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = 'Copied';
        if (status) status.textContent = 'Installation text copied to the clipboard.';
      } catch {
        button.textContent = 'Select and copy';
        if (status) status.textContent = 'Copying is blocked. Select the installation text and copy it.';
      }
      reset = setTimeout(() => { button.textContent = label; }, 2500);
    });
  }
}

redirectOldAnchors();
addEventListener('hashchange', redirectOldAnchors);
setUpChapters();
setUpLoops();
setUpScoreboard();
setUpCopy();
