// three.js rig adapter for the humanoid. Proportions, gait and pose math are in implementation.ts; this
// file builds the three.js objects and applies poses to them.
import * as THREE from 'three';
import { type HumanoidLayout, type JointName, type Pose, type Side, humanoidLayout, gaitPose, advanceGait } from './implementation.js';
import { clamp, lerp, smoothstep } from '../../math/random/implementation.js';
import type { Point3 } from '../../camera/camera/implementation.js';

export interface HumanoidColors {
  skin?: THREE.ColorRepresentation;
  top?: THREE.ColorRepresentation;
  bottom?: THREE.ColorRepresentation;
  shoe?: THREE.ColorRepresentation;
  hair?: THREE.ColorRepresentation;
}

export function humanoidMaterials({ skin = 0xc68e6a, top = 0x35506b, bottom = 0x2b2b30, shoe = 0x18181a, hair = 0x2a1d14 }: HumanoidColors = {}) {
  const m = (color: THREE.ColorRepresentation, roughness = 0.8) => new THREE.MeshStandardMaterial({ color, roughness });
  return { skin: m(skin, 0.6), top: m(top), bottom: m(bottom), shoe: m(shoe, 0.5), hair: m(hair, 0.9) };
}


/**
 * root (ground, yaw) > pelvis > torso > neck > head, torso > shoulder > elbow > wrist,
 * pelvis > hip > knee > ankle. Each joint is a group at the joint; meshes hang from it.
 * L is the character's own left (+x when facing +z).
 */
export interface HumanoidRig {
  root: THREE.Group;
  joints: Record<JointName, THREE.Group>;
  layout: HumanoidLayout;
  materials: ReturnType<typeof humanoidMaterials>;
  /** `eye` is the first-person camera mount, in root space. */
  mounts: { eye: Point3 };
}

export function buildHumanoid(layout: HumanoidLayout = humanoidLayout(), colors: HumanoidColors = {}): HumanoidRig {
  const L = layout, M = humanoidMaterials(colors), y = L.y, joints = {} as Record<JointName, THREE.Group>;
  const group = (name: JointName, parent: THREE.Object3D, x: number, yy: number, z = 0) => {
    const g = new THREE.Group();
    g.name = name;
    g.position.set(x, yy, z);
    parent.add(g);
    joints[name] = g;
    return g;
  };
  const mesh = (parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, yy = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, yy, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const limb = (parent: THREE.Object3D, radius: number, length: number, mat: THREE.Material) =>
    mesh(parent, new THREE.CapsuleGeometry(radius, Math.max(0.001, length - 2 * radius), 4, 10), mat, 0, -length / 2);

  const root = new THREE.Group();
  const pelvis = group('pelvis', root, 0, y.hip);
  mesh(pelvis, new THREE.SphereGeometry(1, 16, 10), M.bottom, 0, -0.01).scale.set(L.hipWidth / 2, (y.hip - y.knee) * 0.22, L.chest.d * 0.48);
  const torso = group('torso', pelvis, 0, 0);
  const chestLen = y.shoulder - y.hip;
  mesh(torso, new THREE.CapsuleGeometry(0.5, 1, 4, 14), M.top, 0, chestLen * 0.55).scale.set(L.chest.w, chestLen * 0.5, L.chest.d);
  const neck = group('neck', torso, 0, y.neck - y.hip - L.radius.neck);
  mesh(neck, new THREE.CylinderGeometry(L.radius.neck, L.radius.neck * 1.1, L.radius.neck * 2.4, 10), M.skin, 0, L.radius.neck * 0.6);
  const head = group('head', neck, 0, y.chin - (y.neck - L.radius.neck));
  mesh(head, new THREE.SphereGeometry(0.5, 20, 14), M.skin, 0, L.head / 2).scale.set(L.headSize.w, L.headSize.h, L.headSize.d);
  mesh(head, new THREE.SphereGeometry(0.5, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), M.hair, 0, L.head * 0.53, -L.head * 0.03)
    .scale.set(L.headSize.w * 1.06, L.headSize.h * 1.02, L.headSize.d * 1.06);
  mesh(head, new THREE.BoxGeometry(L.headSize.w * 0.12, L.head * 0.16, L.head * 0.12), M.skin, 0, L.head * 0.4, L.headSize.d * 0.47);

  for (const [s, side] of [['L', 1], ['R', -1]] as const) {
    const shoulder = group(`shoulder${s}`, torso, side * L.shoulderX, y.shoulder - y.hip - L.radius.upperArm * 0.4);
    limb(shoulder, L.radius.upperArm, y.shoulder - y.elbow, M.top);
    const elbow = group(`elbow${s}`, shoulder, 0, -(y.shoulder - y.elbow));
    limb(elbow, L.radius.forearm, y.elbow - y.wrist, M.skin);
    const wrist = group(`wrist${s}`, elbow, 0, -(y.elbow - y.wrist));
    mesh(wrist, new THREE.BoxGeometry(L.radius.forearm * 1.6, (y.wrist - y.fingertip) * 0.9, L.radius.forearm * 2.4), M.skin, 0, -(y.wrist - y.fingertip) * 0.45);
    const hip = group(`hip${s}`, pelvis, side * L.hipX, -L.radius.thigh * 0.5);
    limb(hip, L.radius.thigh, y.hip - L.radius.thigh * 0.5 - y.knee, M.bottom);
    const knee = group(`knee${s}`, hip, 0, -(y.hip - L.radius.thigh * 0.5 - y.knee));
    limb(knee, L.radius.shin, y.knee - y.ankle, M.bottom);
    const ankle = group(`ankle${s}`, knee, 0, -(y.knee - y.ankle));
    mesh(ankle, new THREE.BoxGeometry(L.radius.shin * 2.1, y.ankle * 1.6, L.footLength), M.shoe, 0, -y.ankle * 0.2, L.footLength * 0.3);
  }
  return { root, joints, layout: L, materials: M, mounts: { eye: { x: 0, y: y.eye, z: L.headSize.d * 0.3 } } };
}

export function applyPose(rig: HumanoidRig, pose: Pose): void {
  const j = rig.joints;
  j.pelvis.position.y = rig.layout.y.hip + pose.pelvisY;
  j.torso.rotation.set(pose.torsoPitch, pose.torsoYaw, 0);
  j.head.rotation.set(-pose.torsoPitch * 0.6, -pose.torsoYaw * 0.8, 0);
  for (const [s, side] of [['L', 1], ['R', -1]] as const) {
    j[`hip${s}`].rotation.x = pose[`hip${s}`];
    j[`knee${s}`].rotation.x = pose[`knee${s}`];
    j[`ankle${s}`].rotation.x = pose[`ankle${s}`];
    j[`shoulder${s}`].rotation.set(pose[`shoulder${s}`], 0, side * pose.armSpread);
    j[`elbow${s}`].rotation.x = pose[`elbow${s}`];
  }
}

/** Advances the gait and poses the rig for this frame. Returns the new phase. `ground` is as in `gaitPose`. */
export function animateHumanoid(rig: HumanoidRig, phase: number, speed: number, dt: number, time = 0, ground?: (forward: number) => number): number {
  const next = advanceGait(phase, rig.layout, speed, dt);
  applyPose(rig, gaitPose(rig.layout, next, speed, time, ground));
  return next;
}

/** Hides the head for a first-person view, so it never fills the near plane. */
export function setFirstPersonView(rig: HumanoidRig, on: boolean): void {
  rig.joints.head.visible = !on;
}
