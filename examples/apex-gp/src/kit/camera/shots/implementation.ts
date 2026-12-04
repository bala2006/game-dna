/**
 * Camera pose math for common shots: first-person, third-person, chase, orbit and top-down. Pure:
 * it returns positions and look targets for the caller to apply to a camera. It is not a camera rig;
 * the three.js rig is in `camera/camera`.
 *
 * Conventions: Y is up. Heading and yaw are radians measured so that the forward direction on the
 * ground plane is (sin yaw, cos yaw) in (x, z), matching the Kit's vehicle and character headings.
 * Pitch is radians, positive looking up. Distances and heights are meters.
 */

export type Vec3 = readonly [number, number, number];

export type ShotKind = 'first-person' | 'third-person' | 'chase' | 'orbit' | 'top-down';

export interface Shot {
  readonly position: Vec3;
  readonly lookAt: Vec3;
}

export interface ShotOptions {
  /** Distance from the target to the camera, meters. Ignored by first-person. */
  distance: number;
  /** Eye height above the target's position, meters. */
  height: number;
  /** Yaw offset in radians. For third-person it is relative to the target's heading; for orbit it is absolute. */
  yaw: number;
  /** Pitch in radians, positive looking up. */
  pitch: number;
  /** Lowest allowed pitch, radians. */
  minPitch: number;
  /** Highest allowed pitch, radians. */
  maxPitch: number;
}

const requireFinite = (v: number, name: string): void => {
  if (!Number.isFinite(v)) throw new RangeError(`${name} must be a finite number`);
};

/** Clamps a pitch to [min, max]. Throws when the limits are reversed. */
export function clampPitch(pitch: number, min: number, max: number): number {
  requireFinite(pitch, 'pitch');
  if (!(min <= max)) throw new RangeError('minPitch must not exceed maxPitch');
  return Math.min(max, Math.max(min, pitch));
}

/** Unit ground direction for a yaw, as [x, z]. */
const ground = (yaw: number): [number, number] => [Math.sin(yaw), Math.cos(yaw)];

/**
 * The pose for a shot. `heading` is the target's facing (radians). Returns the camera position and
 * the point it looks at.
 */
export function shotPose(kind: ShotKind, target: Vec3, heading: number, o: ShotOptions): Shot {
  for (const [v, n] of [[heading, 'heading'], [o.distance, 'distance'], [o.height, 'height'], [o.yaw, 'yaw']] as const) requireFinite(v, n);
  if (o.distance < 0) throw new RangeError('distance must not be negative');
  const [tx, ty, tz] = target;
  const eye: Vec3 = [tx, ty + o.height, tz];
  const pitch = clampPitch(o.pitch, o.minPitch, o.maxPitch);

  if (kind === 'first-person') {
    const cp = Math.cos(pitch);
    const [gx, gz] = ground(heading + o.yaw);
    return { position: eye, lookAt: [eye[0] + gx * cp, eye[1] + Math.sin(pitch), eye[2] + gz * cp] };
  }

  if (kind === 'top-down') {
    return { position: [tx, ty + o.distance, tz], lookAt: [tx, ty, tz] };
  }

  // Third-person, chase and orbit place the camera on a circle around the target at the given pitch.
  // They differ only in which yaw they use: chase always follows the heading, orbit uses the yaw alone,
  // third-person adds the yaw to the heading.
  const viewYaw = kind === 'chase' ? heading : kind === 'orbit' ? o.yaw : heading + o.yaw;
  const [gx, gz] = ground(viewYaw);
  const cp = Math.cos(pitch);
  const position: Vec3 = [
    tx - gx * cp * o.distance,
    eye[1] + Math.sin(pitch) * o.distance,
    tz - gz * cp * o.distance,
  ];
  return { position, lookAt: eye };
}

/**
 * Moves a value toward its target independently of frame rate. `tau` is the time constant in
 * seconds: after `tau` seconds, about 63% of the distance is covered. A `tau` of 0 snaps to the target.
 */
export function approach(current: number, target: number, dt: number, tau: number): number {
  requireFinite(dt, 'dt');
  if (dt < 0) throw new RangeError('dt must not be negative');
  if (!(tau > 0)) return target;
  return current + (target - current) * (1 - Math.exp(-dt / tau));
}

/**
 * Pulls a camera toward its target when the view is blocked. `clearFraction` is the share of the
 * segment from target to desired position that a sight test found unobstructed, in [0, 1]. A clear
 * view (1) keeps the desired position. A blocked view stops `marginFraction` of the segment short of
 * the obstruction, so the camera does not sit on the surface. The margin is a fraction of the
 * segment, not a distance in meters.
 */
export function pullInForOcclusion(target: Vec3, desired: Vec3, clearFraction: number, marginFraction = 0.05): Vec3 {
  requireFinite(clearFraction, 'clearFraction');
  requireFinite(marginFraction, 'marginFraction');
  const f = clearFraction >= 1 ? 1 : Math.min(1, Math.max(0, clearFraction - Math.max(0, marginFraction)));
  return [
    target[0] + (desired[0] - target[0]) * f,
    target[1] + (desired[1] - target[1]) * f,
    target[2] + (desired[2] - target[2]) * f,
  ];
}
