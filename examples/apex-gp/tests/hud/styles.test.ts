import { describe, expect, it } from 'vitest';
import { HUD_CSS } from '../../src/hud/styles';

describe('HUD stylesheet comfort rules', () => {
  it('turns off every HUD animation and transition under prefers-reduced-motion', () => {
    const block = HUD_CSS.slice(HUD_CSS.indexOf('@media (prefers-reduced-motion:reduce)'));
    expect(block.length).toBeGreaterThan(0);
    expect(block).toContain('transition:none!important');
    expect(block).toContain('animation:none!important');
  });
  it('keeps body text at 14 px or more and labels at 11 px or more', () => {
    expect(HUD_CSS).toContain('--fs:clamp(14px,');
    expect(HUD_CSS).toContain('--fl:clamp(11px,');
  });
  it('uses no external fonts or network resources', () => {
    expect(HUD_CSS).not.toMatch(/@import|url\(|@font-face/);
  });
});
