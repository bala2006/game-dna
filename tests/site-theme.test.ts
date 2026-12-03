import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..', 'site');
const read = (file: string) => readFileSync(path.join(root, file), 'utf8');

describe('Kiroween paper edition', () => {
  it('keeps the homepage and lab on the same theme without replacing their functional hooks', () => {
    const home = read('index.html'), lab = read('lab.html'), css = read('css/site.css');
    for (const html of [home, lab]) {
      expect(html).toContain('class="kiroween-theme"');
      expect(html).toContain('Skeleton Crew');
      expect(html).toContain('css/site.css');
    }
    for (const id of ['video-slot', 'boards', 'play', 'kiro', 'install', 'agent-install-prompt', 'copy-agent-install', 'copy-status']) {
      expect(home).toContain('id="' + id + '"');
    }
    for (const id of ['lab-tabs', 'lab-panel', 'run-all', 'free-play', 'screen-kiro', 'screen-dna', 'lab-list']) {
      expect(lab).toContain('id="' + id + '"');
    }
    for (const game of ['gravity-shift', 'neon-survivor', 'ridgeline-racer', 'trail-walk']) expect(home).toContain('./play/' + game + '/');
    expect(home).toContain('src="art/skeleton-crew.svg"');
    expect(read('art/skeleton-crew.svg')).toContain('viewBox="0 0 720 600"');
    expect(css).toContain('.hero-layout');
    expect(css).toContain('@media (max-width: 560px)');
  });
});
