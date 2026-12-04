/**
 * Sunny-afternoon look: the numbers every visual system shares. Pure data, no three.js, so tests run in Node.
 * Colors are sRGB hex (what an artist picks); three.js converts them to linear when wrapped in THREE.Color.
 */

export type Quality = 'low' | 'medium' | 'high';

/** Unit vector toward the sun: about 38 degrees elevation, from the south-west. Long enough shadows to show shape. */
export const SUN_DIRECTION = (() => {
  const x = -0.5, y = 0.62, z = -0.6, l = Math.hypot(x, y, z);
  return { x: x / l, y: y / l, z: z / l } as const;
})();

export const PALETTE = {
  skyZenith: 0x2a66d9,
  /** Sky at the horizon. Fog uses exactly this color so distant geometry melts into the sky. */
  skyHorizon: 0xc4d8ea,
  sunColor: 0xfff0d6,
  hemiSky: 0xbcd6ff,
  /** Grass bounce under cars and barriers. */
  hemiGround: 0x5f6e3c,
  tireSmoke: 0xe4e3df,
  dustA: 0x8d8158,
  dustB: 0x77794a,
  skid: 0x121212,
  sparkHot: 0xfff1c2,
  sparkCool: 0xff7a1e,
} as const;

export const LIGHTING = {
  sunIntensity: 3.3,
  hemiIntensity: 0.4,
  environmentIntensity: 0.5,
  exposure: 0.95,
  fogNear: 300,
  fogFar: 2400,
  /**
   * HDR luminance a pixel must exceed to bloom. Sunlit paint stays near 1; emissive brake and start lights
   * should use emissiveIntensity >= 4 so they cross it.
   */
  bloomThreshold: 2.5,
  bloomStrength: 0.32,
  bloomRadius: 0.35,
  vignette: 0.26,
} as const;

export interface QualityPreset {
  pixelRatioCap: number;
  shadowMapSize: number;
  /** Half size (m) of the square shadow box that follows the focus. */
  shadowHalfExtent: number;
  /** Bloom, vignette, speed blur and heat shimmer. Off renders straight to the screen. */
  post: boolean;
}

export const QUALITY_PRESETS: Readonly<Record<Quality, QualityPreset>> = {
  high: { pixelRatioCap: 1.25, shadowMapSize: 2048, shadowHalfExtent: 50, post: true },
  medium: { pixelRatioCap: 1, shadowMapSize: 2048, shadowHalfExtent: 50, post: false },
  low: { pixelRatioCap: 1, shadowMapSize: 1024, shadowHalfExtent: 40, post: false },
};

/** Meters covered by one shadow-map texel. */
export function shadowTexel(p: QualityPreset): number {
  return (2 * p.shadowHalfExtent) / p.shadowMapSize;
}
