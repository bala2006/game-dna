import { describe, expect, it } from 'vitest';
import { cameraRumble, loadReducedMotion, saveReducedMotion, type ComfortStore } from '../src/comfort.js';

const KEY = 'ridgeline-racer:settings';

function memoryStore(initial: Record<string, string> = {}): ComfortStore & { data: Record<string, string> } {
  const data = { ...initial };
  return {
    data,
    getItem: (key) => data[key] ?? null,
    setItem: (key, value) => {
      data[key] = value;
    },
  };
}

describe('camera rumble', () => {
  it('keeps off-road rumble and hit shake when reduced motion is off', () => {
    expect(cameraRumble({ reducedMotion: false, offroad: 0.03, shake: 0.25 })).toBeCloseTo(0.28, 12);
  });

  it('drops off-road rumble and hit shake under reduced motion', () => {
    expect(cameraRumble({ reducedMotion: true, offroad: 0.03, shake: 0.25 })).toBe(0);
  });
});

describe('reduced-motion setting', () => {
  it('defaults to shake on when the OS has no preference and nothing is saved', () => {
    expect(loadReducedMotion(memoryStore(), false)).toBe(false);
  });

  it('follows the OS reduced-motion preference when nothing is saved', () => {
    expect(loadReducedMotion(memoryStore(), true)).toBe(true);
  });

  it('lets a saved choice override the OS preference', () => {
    expect(loadReducedMotion(memoryStore({ [KEY]: '{"reducedMotion":false}' }), true)).toBe(false);
  });

  it('falls back to the OS preference for unreadable saved values', () => {
    expect(loadReducedMotion(memoryStore({ [KEY]: '{not json' }), true)).toBe(true);
    expect(loadReducedMotion(memoryStore({ [KEY]: '{"reducedMotion":"yes"}' }), false)).toBe(false);
  });

  it('works without any storage', () => {
    expect(loadReducedMotion(null, true)).toBe(true);
    expect(loadReducedMotion(null, false)).toBe(false);
  });

  it('saves the choice under the game key and reads it back', () => {
    const store = memoryStore();
    saveReducedMotion(true, store);
    expect(store.data[KEY]).toBe('{"reducedMotion":true}');
    expect(loadReducedMotion(store, false)).toBe(true);
  });

  it('keeps the setting for the session when storage refuses the write', () => {
    const refusing: ComfortStore = {
      getItem: () => null,
      setItem: () => {
        throw new Error('quota exceeded');
      },
    };
    expect(() => saveReducedMotion(true, refusing)).not.toThrow();
  });
});
