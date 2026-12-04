import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const repo = path.resolve(import.meta.dirname, '..');
const root = path.join(repo, 'site');
const read = (file: string) => readFileSync(path.join(root, file), 'utf8');

const SECTIONS = ['demo.html', 'inside.html', 'how-it-works.html', 'games.html', 'results.html', 'built-with-kiro.html', 'install.html'];
const NAV = [...SECTIONS, 'lab.html'];
const PAGES = ['index.html', ...NAV];
const GAMES = ['gravity-shift', 'neon-survivor', 'ridgeline-racer', 'trail-walk', 'apex-gp', 'gravity-flip'];
const YOUTUBE = 'https://www.youtube-nocookie.com/embed/ir2jNC5PtHk';

const navLinks = (html: string) => {
  const nav = /<nav class="nav" aria-label="Main">([\s\S]*?)<\/nav>/.exec(html)?.[1] ?? '';
  return [...nav.matchAll(/href="([^"]+)"/g)].map((m) => m[1] ?? '');
};

describe('Kiroween paper edition, one page per section', () => {
  it('gives every page the same theme, stylesheet, main navigation and footer', () => {
    const footer = /<footer class="footer on-dark">[\s\S]*?<\/footer>/.exec(read('index.html'))?.[0];
    expect(footer).toBeTruthy();
    for (const file of PAGES) {
      const html = read(file);
      expect(html, file).toContain('class="kiroween-theme"');
      expect(html, file).toContain('Skeleton Crew');
      expect(html, file).toContain('css/site.css');
      expect(navLinks(html), file).toEqual(NAV);
      expect(html, file).toContain(footer);
      if (file !== 'index.html') expect(html, file).toContain(`<a href="${file}" aria-current="page">`);
    }
  });

  it('keeps the landing page short: a hero, the demo video and one door per section page', () => {
    const home = read('index.html');
    const doors = /<div class="doors">([\s\S]*?)\n      <\/div>\n    <\/div>\n  <\/section>/.exec(home)?.[1] ?? '';
    expect([...doors.matchAll(/<h3><a href="([^"]+)">/g)].map((m) => m[1])).toEqual(SECTIONS);
    expect(home).toContain('src="art/crew.webp"');
    expect(home).toContain(YOUTUBE);
    expect(home.match(/<section /g)).toHaveLength(3);
  });

  it('keeps each section page\'s functional hooks', () => {
    const demo = read('demo.html');
    expect(demo).toMatch(new RegExp(`id="video-slot">\\s*<iframe src="${YOUTUBE}`));
    expect([...demo.matchAll(/data-seek="(\d+)"/g)].length).toBeGreaterThan(5);
    for (const id of ['boards', 'boards-loading', 'boards-note']) expect(read('results.html')).toContain(`id="${id}"`);
    for (const id of ['agent-install-prompt', 'copy-agent-install', 'copy-install', 'copy-status']) expect(read('install.html')).toContain(`id="${id}"`);
    const games = read('games.html');
    expect(games).toContain('id="play"');
    for (const game of GAMES) expect(games).toContain(`./play/${game}/`);
    for (const id of ['lab-tabs', 'lab-panel', 'run-all', 'free-play', 'screen-kiro', 'screen-dna', 'lab-list']) expect(read('lab.html')).toContain(`id="${id}"`);
    const css = read('css/site.css');
    for (const rule of ['.hero-layout', '.doors', '.page-hero', '.pager', '@media (max-width: 560px)', '@media (max-width: 700px)']) expect(css).toContain(rule);
  });

  it('points every local link, image, video and script at a file the site build provides', () => {
    for (const file of PAGES) {
      for (const match of read(file).matchAll(/(?:src|href|poster)="([^"]+)"/g)) {
        const ref = match[1] ?? '';
        if (/^(https?:|mailto:|#)/.test(ref)) continue;
        const target = (ref.split(/[?#]/)[0] ?? '').replace(/^\.\//, '');
        if (target === '' || target === '.') continue;
        const play = /^play\/([^/]+)\/$/.exec(target);
        if (play) expect(GAMES, `${file} -> ${ref}`).toContain(play[1]);
        else if (target.startsWith('img/')) expect(existsSync(path.join(repo, 'docs/images', target.slice(4))), `${file} -> ${ref}`).toBe(true);
        else expect(existsSync(path.join(root, target)), `${file} -> ${ref}`).toBe(true);
      }
    }
  });

  it('lists every registry skill, module, role and engine on the inside page', () => {
    const inside = read('inside.html');
    const registry = (name: string) => JSON.parse(readFileSync(path.join(repo, 'library/gamedna/registry', name), 'utf8'));
    const items = (data: unknown, key: string): Array<{ id: string; name?: string }> =>
      Array.isArray(data) ? data : ((data as Record<string, unknown>)[key] as Array<{ id: string }>) ?? Object.values(data as object);
    for (const s of items(registry('skills.json'), 'skills')) expect(inside).toContain(`<code>${s.id}</code>`);
    for (const m of items(registry('modules.json'), 'modules')) expect(inside).toContain(`<code>${m.id.replace(/^kit\//, '')}</code>`);
    for (const a of items(registry('agents.json'), 'agents')) expect(inside).toContain(`<code>${a.id}</code>`);
    for (const e of items(registry('engines.json'), 'engines')) expect(inside).toContain(`<th scope="row">${e.name}</th>`);
  });
});
