/**
 * First-person camera pose: the eye at a height above the target, looking along the heading and the look pitch.
 * A thin layer over `kit/shots`: the pose math stays in one place. Defaults are documented below and can be
 * overridden per call. Pure: returns positions and look points, not a three.js camera.
 */
import { shotPose, type Shot, type Vec3 } from '../shots/implementation.js';

export interface FirstPersonPoseOptions {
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

/** Defaults for this shot. Eye 1.6 m above the target, pitch limited to plus or minus 1.4 rad. */
export const FIRST_PERSON_DEFAULTS = {
  height: 1.6,
  distance: 0,
  yaw: 0,
  pitch: 0,
  minPitch: -1.4,
  maxPitch: 1.4,
} as const;

/** The eye position and the point it looks at. */
export function firstPersonPose(target: Vec3, heading: number, options: FirstPersonPoseOptions = {}): Shot {
  return shotPose('first-person', target, heading, { ...FIRST_PERSON_DEFAULTS, ...options });
}
