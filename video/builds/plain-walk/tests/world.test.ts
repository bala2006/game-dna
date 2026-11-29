import { describe, expect, it } from 'vitest';
import { circleBlocked } from '../src/sim/collision';
import { PLAYER } from '../src/sim/player';
import { generateWorld, MARKER_COUNT } from '../src/sim/world';

describe('seeded world', () => {
  it('the same seed gives the same world; different seeds differ', () => {
    const a = generateWorld('valley');
    const b = generateWorld('valley');
    const c = generateWorld('other');
    expect(b.markers).toEqual(a.markers);
    expect(b.trees.length).toBe(a.trees.length);
    expect(b.heights[12345]).toBe(a.heights[12345]);
    expect(c.markers).not.toEqual(a.markers);
  });

  it('many seeds generate valid worlds', () => {
    for (let s = 0; s < 40; s++) {
      const w = generateWorld(String(s));
      expect(w.markers).toHaveLength(MARKER_COUNT);
      expect(w.markers.filter((m) => m.indoor)).toHaveLength(1);
      expect(w.trees.length).toBeGreaterThan(100);
      expect(w.buildings.length).toBeGreaterThanOrEqual(3);
      expect(circleBlocked(w.colliders, w.start.x, w.start.z, PLAYER.radius)).toBe(false);
      for (const m of w.markers) {
        expect(m.y - w.groundHeight(m.x, m.z)).toBeCloseTo(0.9, 6);
        expect(circleBlocked(w.colliders, m.x, m.z, 0.5)).toBe(false);
      }
    }
  });
});
