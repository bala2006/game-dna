import { describe, expect, it } from 'vitest';
import { MARKER_COUNT, SCALES } from '../src/contracts.js';
import { buildLayout, createCollider, insideBox, TRAIL_HALF_WIDTH } from '../src/layout.js';
import { SEEDS } from './helpers.js';

describe('layout', () => {
  it('is deterministic per seed and differs between seeds', () => {
    const hashes = SEEDS.map((s) => buildLayout(s).hash);
    expect(SEEDS.map((s) => buildLayout(s).hash)).toEqual(hashes);
    expect(new Set(hashes).size).toBe(SEEDS.length);
  });

  it('has eight markers, one inside the barn, all clear of solids, trunks and the world edge', () => {
    for (const seed of SEEDS) {
      const layout = buildLayout(seed), collider = createCollider(layout);
      expect(layout.markers).toHaveLength(MARKER_COUNT);
      expect(layout.markers.filter((m) => m.inside)).toHaveLength(1);
      const barnMarker = layout.markers.find((m) => m.inside)!;
      expect(insideBox(layout.barn.building, barnMarker.x, barnMarker.z, -1)).toBe(true);
      for (const m of layout.markers) {
        expect(collider.penetration(m.x, m.z, 1.0)).toBeLessThanOrEqual(0);
        expect(Math.hypot(m.x, m.z)).toBeLessThan(layout.boundsRadius - 2);
        expect(m.groundY).toBeCloseTo(layout.height(m.x, m.z), 9);
      }
    }
  });

  it('keeps the trail flat, clear of solids and trees, and the village with a car and several buildings', () => {
    for (const seed of SEEDS) {
      const layout = buildLayout(seed), collider = createCollider(layout);
      for (let s = 0; s < layout.frames.total; s += 2) {
        const p = layout.frames.at(s);
        expect(Math.abs(layout.height(p.x, p.z))).toBeLessThan(1e-9);
        expect(collider.penetration(p.x, p.z, TRAIL_HALF_WIDTH)).toBeLessThanOrEqual(0);
      }
      expect(layout.buildings.length).toBeGreaterThanOrEqual(4);
      expect(layout.solids.filter((b) => b.kind === 'car')).toHaveLength(1);
      expect(layout.trees.length).toBeGreaterThan(150);
      expect(collider.penetration(layout.spawn.x, layout.spawn.z, 2)).toBeLessThanOrEqual(0);
    }
  });

  it('walked ground stays gentle: slopes near the trail and markers under 25 degrees', () => {
    for (const seed of SEEDS) {
      const { height, frames, markers } = buildLayout(seed);
      const slope = (x: number, z: number) => {
        const e = 0.25, gx = (height(x + e, z) - height(x - e, z)) / (2 * e), gz = (height(x, z + e) - height(x, z - e)) / (2 * e);
        return (Math.atan(Math.hypot(gx, gz)) * 180) / Math.PI;
      };
      let worst = 0;
      for (let s = 0; s < frames.total; s += 6) for (const side of [-12, -6, 6, 12]) { const p = frames.at(s, side); worst = Math.max(worst, slope(p.x, p.z)); }
      for (const m of markers) worst = Math.max(worst, slope(m.x, m.z));
      expect(worst).toBeLessThan(25);
    }
  });

  it('records the human scale used by collision and art', () => {
    expect(SCALES.playerHeight).toBe(1.75);
    expect(SCALES.playerRadius).toBe(0.3);
    expect(SCALES.doorWidth).toBe(0.9);
  });
});
