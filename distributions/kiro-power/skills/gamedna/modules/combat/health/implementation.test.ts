import { describe, expect, it } from 'vitest';
import { createHealth, resolveDamage } from './implementation.js';

describe('health', () => {
  it('removes damage up to the remaining health and never below zero', () => {
    const h = createHealth({ max: 100 });
    expect(h.damage(30)).toEqual({ applied: 30, ignored: false, killed: false });
    expect(h.current).toBe(70);
    expect(h.damage(500)).toEqual({ applied: 70, ignored: false, killed: true });
    expect(h.current).toBe(0);
  });

  it('kills once: later hits on a dead target are ignored', () => {
    const h = createHealth({ max: 10, invulnerableTicks: 0 });
    h.damage(10);
    expect(h.alive).toBe(false);
    expect(h.damage(5)).toEqual({ applied: 0, ignored: true, killed: false });
  });

  it('refuses hits during invulnerability frames, counted in ticks', () => {
    const h = createHealth({ max: 100, invulnerableTicks: 3 });
    expect(h.damage(10).applied).toBe(10);
    expect(h.damage(10)).toEqual({ applied: 0, ignored: true, killed: false });
    for (let i = 0; i < 3; i++) h.tick();
    expect(h.damage(10).applied).toBe(10);
  });

  it('does not restart invulnerability on a zero-damage hit', () => {
    const h = createHealth({ max: 100, invulnerableTicks: 5 });
    h.damage(0);
    expect(h.invulnerableTicks).toBe(0);
  });

  it('heals up to the maximum and never revives a dead target', () => {
    const h = createHealth({ max: 50, start: 40 });
    expect(h.heal(30)).toBe(10);
    expect(h.current).toBe(50);
    h.damage(50);
    expect(h.heal(10)).toBe(0);
    expect(h.alive).toBe(false);
  });

  it('rejects invalid configuration and amounts', () => {
    expect(() => createHealth({ max: 0 })).toThrow(RangeError);
    expect(() => createHealth({ max: 10, invulnerableTicks: -1 })).toThrow(RangeError);
    expect(() => createHealth({ max: 10 }).damage(-1)).toThrow(RangeError);
    expect(() => createHealth({ max: 10 }).heal(Number.NaN)).toThrow(RangeError);
  });

  it('applies armor before resistance and clamps resistance to 0.9', () => {
    expect(resolveDamage(20, { armor: 5 })).toBe(15);
    expect(resolveDamage(20, { resistance: 0.5 })).toBe(10);
    expect(resolveDamage(20, { armor: 5, resistance: 0.5 })).toBe(7.5);
    expect(resolveDamage(20, { armor: 50 })).toBe(0);
    expect(resolveDamage(100, { resistance: 2 })).toBeCloseTo(10, 10);
  });
});
