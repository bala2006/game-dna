// Shared plain-data types for the village layout and game state.
// Everything here is JSON-friendly and three.js-free so it can be generated
// and asserted in deterministic unit tests.

export interface Vec2 {
  x: number;
  z: number;
}

/**
 * A house footprint. `(x, z)` is the centre; `w` is the width along the
 * house's local x axis and `d` the depth along its local z axis (metres);
 * `rot` is the rotation about the world y axis in radians, matching
 * three.js `rotation.y`. `height` is wall height; `storeys` and `kind`
 * only affect appearance.
 */
export interface House {
  x: number;
  z: number;
  w: number;
  d: number;
  rot: number;
  height: number;
  storeys: number;
  kind: number;
}

/** Footprint as exposed through the `houses()` dev hook. */
export interface HouseFootprint {
  x: number;
  z: number;
  w: number;
  d: number;
  rot: number;
}

export interface Tree {
  x: number;
  z: number;
  scale: number;
  kind: number;
}

export interface Lantern {
  x: number;
  z: number;
}

export interface Car {
  x: number;
  z: number;
  rot: number;
  hue: number;
}

export interface Bounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface PlayerStart {
  x: number;
  z: number;
  facing: number;
}

export interface Layout {
  seed: number;
  houses: House[];
  trees: Tree[];
  lanterns: Lantern[];
  car: Car;
  playerStart: PlayerStart;
  zombieStart: Vec2;
  bounds: Bounds;
}

export type Phase = 'playing' | 'won' | 'lost';

/** Per-frame control input fed into the pure game step. */
export interface GameInput {
  /** -1 (back) .. +1 (forward) along the player's facing. */
  forward: number;
  /** -1 (left) .. +1 (right) strafe. */
  right: number;
  /** Yaw change this frame, radians (positive turns right). */
  yawDelta: number;
  /** True on the frame the jump control was pressed. */
  jump: boolean;
  /** True on the frame the use control was pressed. */
  use: boolean;
}

export function emptyInput(): GameInput {
  return { forward: 0, right: 0, yawDelta: 0, jump: false, use: false };
}
