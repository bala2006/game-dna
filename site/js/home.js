// Landing page: the demo video, the real-world scoreboard and the copy button.
import { buildLabel, checksFor, chip, el, loadJSON, normaliseResult } from './common.js';

const YOUTUBE_ID = /^[A-Za-z0-9_-]{6,20}$/;

async function setUpVideo() {
  const slot = document.getElementById('video-slot');
  const poster = document.getElementById('video-poster');
  if (!slot || !poster) return;
  let config;
  try {
    config = await loadJSON('data/config.json');
  } catch {
    return; // The poster in the HTML already links to the video on GitHub.
  }
  const fallback = typeof config.videoFallbackUrl === 'string' && /^https:\/\//.test(config.videoFallbackUrl) ? config.videoFallbackUrl : null;
  if (fallback) poster.href = fallback;
  const id = typeof config.youtubeId === 'string' ? config.youtubeId.trim() : '';
  if (!id || !YOUTUBE_ID.test(id)) return;
  const frame = document.createElement('iframe');
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0`;
  frame.title = 'GameDNA demo video';
  frame.loading = 'lazy';
  frame.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  slot.replaceChildren(frame);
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

setUpVideo();
setUpScoreboard();
setUpCopy();
