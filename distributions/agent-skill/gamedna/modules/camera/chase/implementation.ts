/**
 * Chase camera pose: the camera sits behind the target on a circle of the chosen distance, following the heading. A yaw offset looks around without moving the camera.
 * A thin layer over `kit/shots`: the pose math stays in one place. Defaults are documented below and can be
 * overridden per call. Pure: returns positions and look points, not a three.js camera.
 */
import { shotPose, type Shot, type Vec3 } from '../shots/implementation.js';

export interface ChasePoseOptions {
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

/** Defaults for this shot. Distance 6.2 m, eye 1.9 m above the target, pitch 0, limited to -0.35 to 0.5 rad. */
export const CHASE_DEFAULTS = {
  distance: 6.2,
  height: 1.9,
  yaw: 0,
  pitch: 0,
  minPitch: -0.35,
  maxPitch: 0.5,
} as const;

/** Camera behind the target along its heading, looking at the eye point. */
export function chasePose(target: Vec3, heading: number, options: ChasePoseOptions = {}): Shot {
  return shotPose('chase', target, heading, { ...CHASE_DEFAULTS, ...options });
}
