import { describe, expect, it, vi } from 'vitest';
import { onFirstGesture } from './implementation.js';

/** Stands in for `window`: records listeners per event type and runs them on `dispatch`. */
function fakeTarget() {
  const listeners = new Map<string, Set<EventListener>>();
  return {
    addEventListener(type: string, listener: EventListener): void {
      const set = listeners.get(type) ?? new Set<EventListener>();
      set.add(listener);
      listeners.set(type, set);
    },
    removeEventListener(type: string, listener: EventListener): void {
      listeners.get(type)?.delete(listener);
    },
    dispatch(type: string): void {
      for (const listener of [...(listeners.get(type) ?? [])]) listener(new Event(type));
    },
    listenerCount(): number {
      let total = 0;
      for (const set of listeners.values()) total += set.size;
      return total;
    },
  };
}

describe('onFirstGesture', () => {
  it.each(['pointerdown', 'touchend', 'keydown'])('starts once on the first %s', (type) => {
    const target = fakeTarget();
    const start = vi.fn();
    onFirstGesture(start, target);
    target.dispatch(type);
    expect(start).toHaveBeenCalledTimes(1);
  });

  it('removes its listeners after the first gesture so later gestures do nothing', () => {
    const target = fakeTarget();
    const start = vi.fn();
    onFirstGesture(start, target);
    target.dispatch('touchend');
    expect(target.listenerCount()).toBe(0);
    target.dispatch('pointerdown');
    target.dispatch('keydown');
    target.dispatch('touchend');
    expect(start).toHaveBeenCalledTimes(1);
  });

  it('ignores events that are not gestures', () => {
    const target = fakeTarget();
    const start = vi.fn();
    onFirstGesture(start, target);
    target.dispatch('mousemove');
    target.dispatch('touchmove');
    expect(start).not.toHaveBeenCalled();
    expect(target.listenerCount()).toBe(3);
  });
});
