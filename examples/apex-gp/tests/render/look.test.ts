import { describe, expect, it } from 'vitest';
import { QUALITY_PRESETS, SUN_DIRECTION, shadowTexel } from '../../src/render/look';

describe('look presets', () => {
  it('keeps near shadow texels at 5 cm or less on medium and high', () => {
    expect(shadowTexel(QUALITY_PRESETS.high)).toBeLessThanOrEqual(0.05);
    expect(shadowTexel(QUALITY_PRESETS.medium)).toBeLessThanOrEqual(0.05);
  });

  it('caps the pixel ratio at 1.25 high and 1 low, with post only on high', () => {
    expect(QUALITY_PRESETS.high.pixelRatioCap).toBe(1.25);
    expect(QUALITY_PRESETS.low.pixelRatioCap).toBe(1);
    expect(QUALITY_PRESETS.low.post).toBe(false);
    expect(QUALITY_PRESETS.medium.post).toBe(false);
  });

  it('puts the sun at an afternoon elevation (25-50 degrees)', () => {
    const { x, y, z } = SUN_DIRECTION;
    expect(Math.hypot(x, y, z)).toBeCloseTo(1, 6);
    const elevation = (Math.asin(y) * 180) / Math.PI;
    expect(elevation).toBeGreaterThan(25);
    expect(elevation).toBeLessThan(50);
  });
});
