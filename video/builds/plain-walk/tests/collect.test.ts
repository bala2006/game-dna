import { describe, expect, it } from 'vitest';
import { BODY_CENTER, Game, REACH } from '../src/sim/game';
import { PLAYER } from '../src/sim/player';
import { generateWorld, MARKER_COUNT, spotNearMarker } from '../src/sim/world';

// One marker at the origin, centre 0.9 m above flat ground at y = 0.
const spot = { x: 0, y: BODY_CENTER, z: 0 };

describe('collect reach', () => {
  it('reach is 1.2 m', () => {
    expect(REACH).toBe(1.2);
  });

  it('standing next to a marker without pressing interact collects nothing', () => {
    const g = new Game([spot]);
    g.start();
    for (let i = 0; i < 600; i++) g.tick(1 / 60); // 10 s right beside it
    expect(g.inReach(0.5, 0, 0)).toBe(0); // it is in reach...
    expect(g.count).toBe(0); // ...but nothing happens without a press
    expect(g.markers[0].collected).toBe(false);
  });

  it('pressing interact from further than 1.2 m does nothing', () => {
    const g = new Game([spot]);
    for (const d of [1.21, 1.3, 2, 5]) {
      expect(g.interact(d, 0, 0)).toBe(-1);
      expect(g.interact(0, 0, -d)).toBe(-1);
    }
    expect(g.count).toBe(0);
  });

  it('pressing interact within 1.2 m collects the marker once', () => {
    const g = new Game([spot]);
    expect(g.interact(1.19, 0, 0)).toBe(0);
    expect(g.count).toBe(1);
    expect(g.markers[0].collected).toBe(true);
    expect(g.interact(1.0, 0, 0)).toBe(-1); // already collected
    expect(g.count).toBe(1);
  });

  it('exactly 1.2 m counts as within reach', () => {
    const g = new Game([spot]);
    expect(g.interact(0, 0, 1.2)).toBe(0);
  });

  it('reach is measured in 3D: high above the marker is out of reach', () => {
    const g = new Game([spot]);
    expect(g.interact(0, 1.5, 0)).toBe(-1);
  });

  it('collects the nearest of two markers in reach', () => {
    const g = new Game([spot, { x: 1.0, y: BODY_CENTER, z: 0 }]);
    expect(g.interact(0.9, 0, 0)).toBe(1);
    expect(g.interact(0.9, 0, 0)).toBe(0);
    expect(g.count).toBe(2);
  });

  it('no collecting while paused', () => {
    const g = new Game([spot]);
    g.setPaused(true);
    expect(g.interact(0.2, 0, 0)).toBe(-1);
    g.setPaused(false);
    expect(g.interact(0.2, 0, 0)).toBe(0);
  });

  it('standAtMarker spots in generated worlds are within reach and facing the marker', () => {
    for (const seed of ['meadow', 'alpha', '42', 'trail-walk']) {
      const w = generateWorld(seed);
      expect(w.markers).toHaveLength(MARKER_COUNT);
      const g = new Game(w.markers);
      w.markers.forEach((m, i) => {
        const s = spotNearMarker(w, i, PLAYER.radius);
        const y = w.groundHeight(s.x, s.z);
        expect(g.inReach(s.x, y, s.z)).toBe(i);
        const fx = Math.sin(s.yaw);
        const fz = Math.cos(s.yaw);
        const dx = m.x - s.x;
        const dz = m.z - s.z;
        const l = Math.hypot(dx, dz);
        expect((fx * dx + fz * dz) / l).toBeGreaterThan(0.99);
      });
    }
  });
});
