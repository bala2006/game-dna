/**
 * Synthetic straight Track for sim tests: centerline along +Z from z = 0 to `length`, heading 0,
 * left normal +X (so lat = x). Not closed: s is clamped to [0, length).
 */
import { SAMPLE_STEP, type Track, type TrackSample } from '../../src/track/track';

export function createStraightTrack(length = 6000, halfWidth = 7, kerbWidth = 1.2, barrierOffset = 18): Track {
  const count = Math.round(length / SAMPLE_STEP);
  const samples: TrackSample[] = [];
  for (let i = 0; i < count; i++) {
    samples.push({ x: 0, z: i * SAMPLE_STEP, tx: 0, tz: 1, nx: 1, nz: 0, s: i * SAMPLE_STEP, curvature: 0, heading: 0 });
  }
  const at = (i: number) => samples[((i % count) + count) % count];
  return {
    samples,
    length,
    halfWidth,
    kerbWidth,
    barrierOffset,
    checkpoints: [0],
    grid: [{ x: 0, z: 20, heading: 0 }],
    project(x: number, z: number) {
      const index = Math.max(0, Math.min(count - 1, Math.round(z / SAMPLE_STEP)));
      const s = Math.max(0, Math.min(length - 1e-6, z));
      return { index, s, lat: x, dist: Math.abs(x) };
    },
    at,
    pointAt(s: number) {
      return { x: 0, z: s, tx: 0, tz: 1, nx: 1, nz: 0 };
    },
    ahead(s0: number, s1: number) {
      let d = (s1 - s0) % length;
      if (d < 0) d += length;
      return d;
    },
  };
}
