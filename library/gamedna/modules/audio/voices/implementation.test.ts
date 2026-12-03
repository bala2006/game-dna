import { describe, expect, it } from 'vitest';
import { createVoices } from './implementation.js';

describe('voices', () => {
  it('plays while voices are free and reports the new handle', () => {
    const v = createVoices({ limit: 2 });
    const a = v.play('shot', 1);
    expect(a.accepted).toBe(true);
    expect(a.handle?.id).toBe(1);
    expect(v.count).toBe(1);
  });

  it('steals the lowest-priority voice only for a strictly higher priority', () => {
    const v = createVoices({ limit: 2 });
    v.play('ambient', 1);
    v.play('music', 5);
    const tie = v.play('ambient', 1);
    expect(tie.accepted).toBe(false);
    const hit = v.play('hit', 3);
    expect(hit.accepted).toBe(true);
    expect(hit.stolen?.key).toBe('ambient');
    expect(v.active().map((x) => x.key)).toEqual(['music', 'hit']);
  });

  it('breaks priority ties by stealing the oldest voice', () => {
    const v = createVoices({ limit: 2 });
    v.play('a', 1);
    v.play('b', 1);
    expect(v.play('c', 2).stolen?.key).toBe('a');
  });

  it('caps the voices one key may hold', () => {
    const v = createVoices({ limit: 4, perKeyLimit: 2 });
    v.play('footstep', 1);
    v.play('footstep', 1);
    expect(v.play('footstep', 9).accepted).toBe(false);
    expect(v.play('shot', 1).accepted).toBe(true);
  });

  it('stops a voice by id and reports unknown ids', () => {
    const v = createVoices({ limit: 1 });
    const { handle } = v.play('x', 1);
    expect(v.stop(handle!.id)).toBe(true);
    expect(v.stop(handle!.id)).toBe(false);
    expect(v.count).toBe(0);
  });

  it('validates the limits', () => {
    expect(() => createVoices({ limit: 0 })).toThrow(RangeError);
    expect(() => createVoices({ limit: 2.5 })).toThrow(RangeError);
    expect(() => createVoices({ limit: 2, perKeyLimit: 0 })).toThrow(RangeError);
    expect(() => createVoices({ limit: 1 }).play('x', Number.NaN)).toThrow(RangeError);
  });
});
