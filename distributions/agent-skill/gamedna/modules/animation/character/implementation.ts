import { clamp, lerp, smoothstep } from '../../math/random/implementation.js';
import type { Point3 } from '../../camera/camera/implementation.js';

/** Landmark heights and widths as a share of standing height: Drillis and Contini (1966), as tabulated in Winter (2009). */
export const BODY_RATIOS = {
  eye: 0.936, chin: 0.87, shoulder: 0.818, elbow: 0.63, wrist: 0.485, fingertip: 0.377,
  hip: 0.53, knee: 0.285, ankle: 0.039, shoulderWidth: 0.259, hipWidth: 0.191, footLength: 0.152,
} as const;

export type ProportionStyle = 'realistic' | 'heroic' | 'stylized' | 'compact' | 'chibi';

/** Stature in head heights, and a width multiplier. */
export const PROPORTION_STYLES: Readonly<Record<ProportionStyle, { heads: number; build: number }>> = {
  realistic: { heads: 7.5, build: 1 },
  heroic: { heads: 8, build: 1.12 },
  stylized: { heads: 6, build: 1.05 },
  compact: { heads: 4, build: 1.15 },
  chibi: { heads: 2.5, build: 1.25 },
};

export interface HumanoidLayout {
  height: number;
  heads: number;
  head: number;
  /** Landmark heights above the ground in meters. */
  y: { top: number; eye: number; chin: number; neck: number; shoulder: number; elbow: number; wrist: number; fingertip: number; hip: number; knee: number; ankle: number };
  shoulderWidth: number;
  hipWidth: number;
  headSize: { w: number; h: number; d: number };
  radius: { upperArm: number; forearm: number; thigh: number; shin: number; neck: number };
  chest: { w: number; d: number };
  shoulderX: number;
  hipX: number;
  footLength: number;
  /** Collision capsule. */
  capsule: { radius: number; height: number };
}

/** Pure: landmarks for a stature and style. Below the chin, the measured shares are kept and scaled under the head. */
export function humanoidLayout({ height = 1.75, style = 'realistic', heads, build }: { height?: number; style?: ProportionStyle; heads?: number; build?: number } = {}): HumanoidLayout {
  const st = PROPORTION_STYLES[style];
  const H = height, nHeads = heads ?? st.heads, b = build ?? st.build;
  const head = H / nHeads, chin = H - head;
  const below = (f: number) => (f / BODY_RATIOS.chin) * chin;
  const y = {
    top: H, eye: H - head * 0.48, chin, neck: chin + head * 0.08, shoulder: below(BODY_RATIOS.shoulder), elbow: below(BODY_RATIOS.elbow),
    wrist: below(BODY_RATIOS.wrist), fingertip: below(BODY_RATIOS.fingertip), hip: below(BODY_RATIOS.hip), knee: below(BODY_RATIOS.knee), ankle: below(BODY_RATIOS.ankle),
  };
  const shoulderWidth = BODY_RATIOS.shoulderWidth * H * b, hipWidth = BODY_RATIOS.hipWidth * H * b;
  const limb = (k: number) => Math.max(k * H * b, head * 0.14);
  return {
    height: H, heads: nHeads, head, y, shoulderWidth, hipWidth,
    headSize: { w: head * 0.7, h: head, d: head * 0.85 },
    radius: { upperArm: limb(0.026), forearm: limb(0.021), thigh: limb(0.044), shin: limb(0.031), neck: limb(0.03) },
    chest: { w: shoulderWidth * 0.82, d: 0.13 * H * b },
    shoulderX: shoulderWidth / 2 - limb(0.026), hipX: hipWidth * 0.27,
    footLength: Math.max(BODY_RATIOS.footLength * H, head * 0.8),
    capsule: { radius: Math.max(0.25, shoulderWidth * 0.66), height: H },
  };
}

const runBlend = (speed: number) => smoothstep(2.0, 3.5, speed);
const legSwing = (speed: number) => smoothstep(0.05, 0.5, speed) * lerp(0.42, 0.85, runBlend(speed));

/** Stride length in meters at a speed, from leg length and swing. */
export function gaitStride(layout: HumanoidLayout, speed: number): number {
  return Math.max(0.3, 4 * layout.y.hip * Math.sin(legSwing(speed)) * (1 + 0.35 * runBlend(speed)));
}

/** Advances gait phase by distance travelled over stride, so feet do not slide. Phase is in [0, 1). */
export function advanceGait(phase: number, layout: HumanoidLayout, speed: number, dt: number): number {
  return (phase + (speed * dt) / gaitStride(layout, speed)) % 1;
}

export interface Pose {
  pelvisY: number;
  torsoPitch: number;
  torsoYaw: number;
  hipL: number; hipR: number; kneeL: number; kneeR: number; ankleL: number; ankleR: number;
  shoulderL: number; shoulderR: number; elbowL: number; elbowR: number;
  armSpread: number;
}

/**
 * Pure: joint angles for idle, walk and run, blended by speed. Idle breathes at about 0.25 Hz.
 * `ground(forward)` is the ground height, relative to the root, at `forward` meters ahead of the root. Flat by default.
 */
export function gaitPose(layout: HumanoidLayout, phase: number, speed: number, time = 0, ground: (forward: number) => number = () => 0): Pose {
  const run = runBlend(speed), move = smoothstep(0.05, 0.5, speed);
  const hip0 = layout.y.hip - layout.radius.thigh * 0.5, l1 = hip0 - layout.y.knee, l2 = layout.y.knee - layout.y.ankle;
  const reach = (l1 + l2) * 0.999;
  const plant = (t: FootTarget): FootTarget => ({ ...t, y: t.y + ground(t.z), pitch: t.pitch + Math.atan((ground(t.z + 0.05) - ground(t.z - 0.05)) / 0.1) });
  const left = plant(footTarget(layout, phase, speed)), right = plant(footTarget(layout, phase + 0.5, speed));
  const needed = (t: FootTarget) => t.y + Math.sqrt(Math.max(0, reach * reach - t.z * t.z)) - hip0;
  const pelvisY = Math.min(0, needed(left), needed(right)) - 0.04 * run;
  const hipY = hip0 + pelvisY;
  const leg = (t: FootTarget) => {
    const d = clamp(Math.hypot(t.z, hipY - t.y), 1e-4, l1 + l2 - 1e-4), forward = Math.atan2(t.z, hipY - t.y);
    const thighLead = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
    const knee = Math.PI - Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
    const hip = -(forward + thighLead);
    return { hip, knee, ankle: -t.pitch - hip - knee };
  };
  const L = leg(left), R = leg(right);
  const a = phase * Math.PI * 2, arm = move * lerp(0.3, 0.85, run), elbow = -(0.15 + lerp(0.15, 1.3, run) * move);
  return {
    pelvisY,
    torsoPitch: move * lerp(0.04, 0.2, run) + 0.012 * Math.sin(time * 1.7) * (1 - move),
    torsoYaw: -Math.cos(a) * 0.1 * move,
    hipL: L.hip, hipR: R.hip, kneeL: L.knee, kneeR: R.knee, ankleL: L.ankle, ankleR: R.ankle,
    shoulderL: Math.cos(a) * arm, shoulderR: -Math.cos(a) * arm,
    elbowL: elbow, elbowR: elbow,
    armSpread: 0.07,
  };
}

/** Where one ankle should be relative to the hip, in the sagittal plane (z forward, y up from the ground). */
interface FootTarget { z: number; y: number; pitch: number }

/**
 * Stance plants the foot: heel strike, flat foot, then heel-off around the toe. The planted point
 * moves back relative to the hip at exactly body speed, because phase advances by distance.
 * Swing carries the foot forward on an arc. Each foot's phase starts at heel strike.
 */
function footTarget(layout: HumanoidLayout, phase: number, speed: number): FootTarget {
  const run = runBlend(speed), move = smoothstep(0.05, 0.5, speed);
  const stride = gaitStride(layout, speed), duty = lerp(0.6, 0.26, run);
  const span = (duty * stride) / 2, shift = lerp(0.1, 0.14, run);
  const ah = layout.y.ankle, heel = layout.footLength * 0.2, toe = layout.footLength * 0.8;
  const heelPitch = 0.25 * move, toePitch = lerp(0.6, 0.9, run) * move;
  const rotate = (z: number, y: number, p: number) => [z * Math.cos(p) - y * Math.sin(p), z * Math.sin(p) + y * Math.cos(p)] as const;
  const stance = (s: number): FootTarget => {
    const planted = (span * (1 - 2 * s) - shift) * move;
    if (s < 0.15) {
      const p = heelPitch * (1 - smoothstep(0, 0.15, s)), [z, y] = rotate(-heel, -ah, p);
      return { z: planted - heel - z, y: -y, pitch: p };
    }
    if (s > 0.55) {
      const p = -toePitch * smoothstep(0.55, 1, s), [z, y] = rotate(toe, -ah, p);
      return { z: planted + toe - z, y: -y, pitch: p };
    }
    return { z: planted, y: ah, pitch: 0 };
  };
  const u = ((phase % 1) + 1) % 1;
  if (u < duty) return stance(u / duty);
  const s = (u - duty) / (1 - duty), from = stance(1), to = stance(0), k = 0.5 - 0.5 * Math.cos(Math.PI * s);
  return {
    z: lerp(from.z, to.z, k),
    y: lerp(from.y, to.y, k) + lerp(0.07, 0.18, run) * move * Math.sin(Math.PI * s),
    pitch: lerp(from.pitch, to.pitch, k),
  };
}

export type Side = 'L' | 'R';

export type JointName = 'pelvis' | 'torso' | 'neck' | 'head' | `${'shoulder' | 'elbow' | 'wrist' | 'hip' | 'knee' | 'ankle'}${Side}`;
