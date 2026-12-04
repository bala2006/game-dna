// SIM-01: the game rules are a pure fixed-step simulation. They import nothing from Phaser, so the solver runs them in Node.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const source = readFileSync(new URL('../src/game/sim.ts', import.meta.url), 'utf8');

describe('game rules boundary (SIM-01)', () => {
  it('imports nothing from Phaser', () => {
    expect(source).not.toMatch(/from\s+['"]phaser['"]/);
    expect(source).not.toMatch(/from\s+['"][^'"]*scenes/);
  });

  it('reads no randomness, clock or browser global', () => {
    expect(source).not.toMatch(/Math\.random|performance\.now|Date\.now|\bdocument\.|\bwindow\./);
  });
});
