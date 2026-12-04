/**
 * Trauma screen shake: a single value of trauma, 0 to 1, decays over time and sets an offset and roll
 * along seeded noise. The same seed and the same `dt` sequence give the same motion. Pure: callers apply
 * the offset to a camera or to a 2D view. Moved here from feedback; feedback re-exports these names.
 */
import { clamp, createNoise, deriveSeed } from '../../math/random/implementation.js';

export interface ShakeOffset { x: number; y: number; angle: number }

export interface ShakeOptions {
  seed?: number;
  /** Largest offset at full trauma, in the caller's units: pixels in 2D, meters in 3D. Default 1. */
  maxOffset?: number;
  /** Largest roll at full trauma, in radians. Default 0.05. */
  maxAngle?: number;
  /** Trauma lost per second. Default 1. */
  decay?: number;
  /** Noise lattice points per second; higher shakes faster. Default 18. */
  frequency?: number;
  /** Shake amount is trauma to this power, so small hits barely move and big ones jolt. Default 2. */
  exponent?: number;
  /** When true, `update` returns zero offsets. Trauma still decays. */
  reducedMotion?: boolean;
}

export interface Shake {
  /** Current trauma, 0 to 1. */
  readonly trauma: number;
  reducedMotion: boolean;
  /** Adds trauma, clamped to [0, 1]. A hit is about 0.3, an explosion 0.6 to 1. */
  add(amount: number): void;
  /** Decays trauma over `dt` seconds and returns this frame's offset. Returns the same object every call. */
  update(dt: number): Readonly<ShakeOffset>;
  reset(): void;
}

/** Trauma-based shake: offset = trauma^exponent * max, along smooth seeded noise. Apply x and y in camera space and `angle` as roll. */
export function createShake({ seed = 1, maxOffset = 1, maxAngle = 0.05, decay = 1, frequency = 18, exponent = 2, reducedMotion = false }: ShakeOptions = {}): Shake {
  const noise = createNoise(deriveSeed(seed, 'shake')), out: ShakeOffset = { x: 0, y: 0, angle: 0 };
  let trauma = 0, time = 0, still = reducedMotion;
  const wave = (channel: number) => noise.value(time * frequency, 0, channel) * 2 - 1;
  return {
    get trauma() { return trauma; },
    get reducedMotion() { return still; },
    set reducedMotion(v: boolean) { still = v; },
    add(amount) { trauma = clamp(trauma + amount, 0, 1); },
    update(dt) {
      time += dt;
      trauma = Math.max(0, trauma - decay * dt);
      const k = still ? 0 : trauma ** exponent;
      out.x = k === 0 ? 0 : k * maxOffset * wave(0);
      out.y = k === 0 ? 0 : k * maxOffset * wave(1);
      out.angle = k === 0 ? 0 : k * maxAngle * wave(2);
      return out;
    },
    reset() { trauma = 0; time = 0; out.x = out.y = out.angle = 0; },
  };
}
