/**
 * Top-down camera pose: the camera sits straight above the target, looking down at it. Heading and pitch do not change the pose.
 * A thin layer over `kit/shots`: the pose math stays in one place. Defaults are documented below and can be
 * overridden per call. Pure: returns positions and look points, not a three.js camera.
 */
import { shotPose, type Shot, type Vec3 } from '../shots/implementation.js';

export interface TopDownPoseOptions {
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

/** Defaults for this shot. Camera 18 m above the target. */
export const TOP_DOWN_DEFAULTS = {
  distance: 18,
  height: 0,
  yaw: 0,
  pitch: 0,
  minPitch: 0,
  maxPitch: 0,
} as const;

/** Camera directly above the target at the given distance, looking straight down. */
export function topDownPose(target: Vec3, heading: number, options: TopDownPoseOptions = {}): Shot {
  return shotPose('top-down', target, heading, { ...TOP_DOWN_DEFAULTS, ...options });
}
