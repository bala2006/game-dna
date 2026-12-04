import { describe, expect, it } from 'vitest';
import { createTrack } from '../../src/track/track';
import { mapTransform, trackBounds } from '../../src/hud/minimap';

describe('minimap transform', () => {
  const track = createTrack();
  const b = trackBounds(track);

  it('finds the circuit bounds', () => {
    expect(b.minX).toBeLessThan(5);
    expect(b.maxX).toBeGreaterThan(590);
    expect(b.minZ).toBeLessThan(-570);
    expect(b.maxZ).toBeGreaterThan(590);
  });

  it('fits every sample inside the padded canvas', () => {
    const w = 120, h = 230, pad = 10;
    const tf = mapTransform(b, w, h, pad);
    for (const s of track.samples) {
      const [x, y] = tf.toScreen(s.x, s.z);
      expect(x).toBeGreaterThanOrEqual(pad - 1e-6);
      expect(x).toBeLessThanOrEqual(w - pad + 1e-6);
      expect(y).toBeGreaterThanOrEqual(pad - 1e-6);
      expect(y).toBeLessThanOrEqual(h - pad + 1e-6);
    }
  });

  it('draws +Z up and +X to the left, as seen from above', () => {
    const tf = mapTransform(b, 200, 200, 0);
    const [x0, y0] = tf.toScreen(100, 0);
    const [x1] = tf.toScreen(200, 0);
    const [, y1] = tf.toScreen(100, 100);
    expect(x1).toBeLessThan(x0);
    expect(y1).toBeLessThan(y0);
  });
});
