import { describe, expect, it } from 'vitest';
import { CAMERA_LABELS, CAMERA_MODES, CameraRig, fovForAspect } from '../src/gfx/cameraRig';
import {
  asphaltPixels,
  barrierPixels,
  blobPixels,
  checkerPixels,
  curbPixels,
  grassPixels,
  skyPixels,
  tirePixels,
  type PixelImage,
} from '../src/gfx/pixels';

const opaque = (img: PixelImage) => {
  for (let i = 3; i < img.data.length; i += 4) if (img.data[i] !== 255) return false;
  return true;
};

describe('procedural textures', () => {
  const all: [string, () => PixelImage][] = [
    ['asphalt', () => asphaltPixels(64)],
    ['grass', () => grassPixels(64)],
    ['curb', curbPixels],
    ['barrier', barrierPixels],
    ['checker', () => checkerPixels()],
    ['sky', () => skyPixels(64, 32)],
    ['tire', tirePixels],
  ];

  it.each(all)('%s is generated deterministically with the right size', (_, make) => {
    const a = make();
    const b = make();
    expect(a.data.length).toBe(a.width * a.height * 4);
    expect(Array.from(a.data)).toEqual(Array.from(b.data));
    expect(opaque(a)).toBe(true);
  });

  it('paints white edge lines on the asphalt', () => {
    const img = asphaltPixels(256);
    const at = (x: number, y: number) => img.data[(y * 256 + x) * 4];
    expect(at(Math.round(0.042 * 256), 100)).toBeGreaterThan(180);
    expect(at(Math.round(0.25 * 256), 100)).toBeLessThan(120);
  });

  it('makes a soft blob shadow: dark centre, transparent edge', () => {
    const img = blobPixels(64);
    const alpha = (x: number, y: number) => img.data[(y * 64 + x) * 4 + 3];
    expect(alpha(32, 32)).toBeGreaterThan(150);
    expect(alpha(0, 0)).toBe(0);
  });

  it('has a sky that is bluer at the zenith than at the horizon', () => {
    const img = skyPixels(16, 64);
    const blueness = (y: number) => img.data[(y * 16) * 4 + 2] - img.data[(y * 16) * 4];
    expect(blueness(63)).toBeGreaterThan(blueness(33));
  });
});

describe('cameras', () => {
  it('offers a chase view and a driver seat view, cycled with C', () => {
    expect(CAMERA_MODES).toContain('chase');
    expect(CAMERA_MODES).toContain('driver');
    const rig = new CameraRig();
    expect(rig.mode).toBe('chase');
    const seen = new Set<string>();
    for (let i = 0; i < CAMERA_MODES.length; i++) seen.add(rig.cycle());
    expect(seen.size).toBe(CAMERA_MODES.length);
    expect(rig.mode).toBe('chase');
    for (const m of CAMERA_MODES) expect(CAMERA_LABELS[m].length).toBeGreaterThan(0);
  });

  it('widens the vertical field of view on portrait phones', () => {
    expect(fovForAspect(60, 16 / 9)).toBe(60);
    const portrait = fovForAspect(60, 390 / 844);
    expect(portrait).toBeGreaterThan(80);
    expect(portrait).toBeLessThanOrEqual(100);
  });
});
