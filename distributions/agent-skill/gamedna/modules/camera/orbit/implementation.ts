/**
 * Orbit camera pose: the camera circles the target at a set distance, placed by its own yaw and pitch. The target heading does not move it.
 * A thin layer over `kit/shots`: the pose math stays in one place. Defaults are documented below and can be
 * overridden per call. Pure: returns positions and look points, not a three.js camera.
 */
import { shotPose, type Shot, type Vec3 } from '../shots/implementation.js';

export interface OrbitPoseOptions {
  /** Distance from the target, meters. */
  distance?: number;
  /** Eye height above the target, meters. */
  height?: number;
  /** Yaw offset, radians. */
  yaw?: number;
  /** Pitch, radians, positive looking up. */
  pitch?: number;
  minPitch?: number;
  maxPitch?: number;
}

/** Defaults for this shot. Distance 5 m, eye 1.5 m above the target, pitch 0, limited to -0.2 to 1.2 rad. */
export const ORBIT_DEFAULTS = {
  distance: 5,
  height: 1.5,
  yaw: 0,
  pitch: 0,
  minPitch: -0.2,
  maxPitch: 1.2,
} as const;

/** Camera on a circle around the target at the yaw and pitch given. */
export function orbitPose(target: Vec3, heading: number, options: OrbitPoseOptions = {}): Shot {
  return shotPose('orbit', target, heading, { ...ORBIT_DEFAULTS, ...options });
}
