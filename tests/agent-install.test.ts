import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const repo = path.resolve(import.meta.dirname, '..');

describe('agent-first installation', () => {
  it('keeps the README, agent instructions and website prompt identical', () => {
    const read = (file: string) => readFileSync(path.join(repo, file), 'utf8');
    const prompt = read('INSTALL_FOR_AGENTS.md').match(/\x60\x60\x60text\n([^\n]+)\n\x60\x60\x60/)?.[1];
    expect(prompt).toBeTruthy();
    expect(read('README.md')).toContain('\x60\x60\x60text\n' + prompt + '\n\x60\x60\x60');
    const html = read('site/install.html');
    expect(html).toContain('data-copy-target="agent-install-prompt"');
    expect(html).toContain('<code>' + prompt + '</code>');
    expect(html).toContain('Manual terminal installation (alternative)');
    expect(prompt).toContain('INSTALL_FOR_AGENTS.md');
  });
});
