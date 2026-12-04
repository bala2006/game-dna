// SIM-01: the race physics is pure. It reads no clock, no DOM and no three.js object, so it runs the same in any host.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const source = readFileSync(new URL('../../src/sim/physics.ts', import.meta.url), 'utf8');

describe('race simulation boundary (SIM-01)', () => {
  it('imports no three.js, DOM or wall-clock code', () => {
    const imports = source.split('\n').filter((line) => /^\s*import\b/.test(line)).join('\n');
    expect(imports).not.toMatch(/['"]three['"]/);
    expect(imports).not.toMatch(/\bdom\b/i);
  });

  it('reads no randomness, clock or browser global', () => {
    expect(source).not.toMatch(/Math\.random|performance\.now|Date\.now|\bdocument\.|\bwindow\./);
  });
});
