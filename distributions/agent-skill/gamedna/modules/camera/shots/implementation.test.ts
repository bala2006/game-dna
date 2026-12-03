import { describe, expect, it } from 'vitest';
import { approach, clampPitch, pullInForOcclusion, shotPose, type ShotOptions } from './implementation.js';

const base: ShotOptions = { distance: 4, height: 1.6, yaw: 0, pitch: 0, minPitch: -1, maxPitch: 1 };
const close = (a: readonly number[], b: readonly number[], eps = 1e-9) => a.every((v, i) => Math.abs(v - (b[i] ?? NaN)) < eps);

describe('shot poses', () => {
  it('puts a first-person camera at eye height looking along the heading', () => {
    const s = shotPose('first-person', [0, 0, 0], 0, base);
    expect(close(s.position, [0, 1.6, 0])).toBe(true);
    expect(s.lookAt[2]).toBeCloseTo(1, 9); // a unit forward step at zero pitch
  });

  it('puts a third-person camera behind the target, relative to its heading', () => {
    const s = shotPose('third-person', [0, 0, 0], 0, base);
    expect(s.position[2]).toBeCloseTo(-4, 9);
    expect(s.position[1]).toBeCloseTo(1.6, 9);
    expect(close(s.lookAt, [0, 1.6, 0])).toBe(true);
  });

  it('keeps the chase camera behind the heading even when the look yaw changes', () => {
    const turned = shotPose('chase', [0, 0, 0], 0, { ...base, yaw: 1.2 });
    const straight = shotPose('chase', [0, 0, 0], 0, base);
    expect(close(turned.position, straight.position)).toBe(true);
  });

  it('places an orbit camera by its absolute yaw, not the heading', () => {
    const s = shotPose('orbit', [0, 0, 0], 2.5, { ...base, yaw: Math.PI / 2 });
    expect(s.position[0]).toBeCloseTo(-4, 9);
    expect(s.position[2]).toBeCloseTo(0, 9);
  });

  it('looks straight down from a top-down camera', () => {
    const s = shotPose('top-down', [3, 0, -2], 0.7, { ...base, distance: 12 });
    expect(close(s.position, [3, 12, -2])).toBe(true);
    expect(close(s.lookAt, [3, 0, -2])).toBe(true);
  });

  it('clamps pitch to the limits and rejects reversed limits', () => {
    expect(clampPitch(2, -1, 1)).toBe(1);
    expect(clampPitch(-2, -1, 1)).toBe(-1);
    expect(() => clampPitch(0, 1, -1)).toThrow(RangeError);
    expect(() => shotPose('orbit', [0, 0, 0], 0, { ...base, distance: -1 })).toThrow(RangeError);
  });
});

describe('smoothing and occlusion', () => {
  it('approaches a target the same at any frame rate', () => {
    const one = approach(0, 1, 1, 0.5);
    let two = 0;
    for (let i = 0; i < 2; i++) two = approach(two, 1, 0.5, 0.5);
    expect(two).toBeCloseTo(one, 12);
  });

  it('covers about 63% of the distance after one time constant, and snaps when tau is 0', () => {
    expect(approach(0, 1, 1, 1)).toBeCloseTo(1 - Math.exp(-1), 12);
    expect(approach(0, 5, 0.1, 0)).toBe(5);
  });

  it('pulls the camera in to just short of an obstruction', () => {
    const p = pullInForOcclusion([0, 0, 0], [0, 0, 10], 0.5, 0.05);
    expect(p[2]).toBeCloseTo(4.5, 9);
    expect(pullInForOcclusion([0, 0, 0], [0, 0, 10], 1)).toEqual([0, 0, 10]); // a clear view is not pulled in
    expect(pullInForOcclusion([0, 0, 0], [0, 0, 10], 0.99)[2]).toBeCloseTo(9.4, 9);
    expect(pullInForOcclusion([0, 0, 0], [0, 0, 10], 0.01, 0.05)).toEqual([0, 0, 0]);
  });
});
