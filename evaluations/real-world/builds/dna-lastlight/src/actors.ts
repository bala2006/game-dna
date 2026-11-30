/**
 * The villager and the zombie: Kit humanoid rigs at 1.75 m, posed every frame from simulation state.
 * Presentation only: nothing here writes rules state.
 */
import * as THREE from 'three';
import { advanceGait, applyPose, buildHumanoid, gaitPose, humanoidLayout, type HumanoidRig } from './kit/character.js';
import { clamp, ease, lerp, smoothstep } from './kit/random.js';
import { TUNING } from './tuning.js';

export interface PlayerView {
  root: THREE.Group;
  tilt: THREE.Group;
  rig: HumanoidRig;
  lamp: THREE.PointLight;
  lampGlass: THREE.MeshStandardMaterial;
  phase: number;
  air: number;
  strike: number;
  fall: number;
}

export interface ZombieView {
  root: THREE.Group;
  tilt: THREE.Group;
  rig: HumanoidRig;
  eyes: THREE.MeshBasicMaterial;
  phase: number;
  reach: number;
  fall: number;
}

const layout = humanoidLayout({ height: TUNING.player.height });

function shadowed(o: THREE.Object3D): void {
  o.traverse((c) => { if ((c as THREE.Mesh).isMesh) { c.castShadow = true; c.receiveShadow = true; } });
}

export function buildPlayer(): PlayerView {
  const rig = buildHumanoid(layout, { skin: 0xc49072, top: 0x5b4632, bottom: 0x2e3340, shoe: 0x1b1714, hair: 0x3a2618 });
  // A scarf: the one saturated accent on the player, so they read against plaster and earth.
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(layout.radius.neck * 2.1, layout.radius.neck * 0.9, 8, 16), new THREE.MeshStandardMaterial({ color: 0x9c2f22, roughness: 0.85 }));
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = layout.radius.neck * 0.4;
  rig.joints.neck.add(scarf);
  // The hand lantern hangs from the right wrist.
  const lamp = new THREE.Group(), iron = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.5, metalness: 0.7 });
  const lampGlass = new THREE.MeshStandardMaterial({ color: 0x3a2a14, emissive: new THREE.Color(0xffb15a), emissiveIntensity: 2.2, roughness: 0.2 });
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 10), lampGlass);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.06, 10), iron);
  cap.position.y = 0.09;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), iron);
  base.position.y = -0.07;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.006, 6, 12, Math.PI), iron);
  handle.position.y = 0.12;
  lamp.add(glass, cap, base, handle);
  lamp.position.set(0, -(layout.y.wrist - layout.y.fingertip) - 0.1, 0.02);
  rig.joints.wristR.add(lamp);
  const light = new THREE.PointLight(0xffa860, 2.4, 9, 2);
  light.position.set(0, 0, 0);
  lamp.add(light);
  shadowed(rig.root);
  glass.castShadow = false;
  const tilt = new THREE.Group(), root = new THREE.Group();
  tilt.add(rig.root);
  root.add(tilt);
  return { root, tilt, rig, lamp: light, lampGlass, phase: 0, air: 0, strike: 0, fall: 0 };
}

export function buildZombie(): ZombieView {
  const rig = buildHumanoid(humanoidLayout({ height: TUNING.player.height, build: 0.95 }), { skin: 0x93a07c, top: 0x4b4a3b, bottom: 0x35302a, shoe: 0x221d18, hair: 0x2a2924 });
  const eyes = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 0.45, 0.2) });
  const L = rig.layout;
  for (const s of [1, -1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 6), eyes);
    eye.position.set(s * L.headSize.w * 0.2, L.head * 0.55, L.headSize.d * 0.47);
    rig.joints.head.add(eye);
  }
  shadowed(rig.root);
  const tilt = new THREE.Group(), root = new THREE.Group();
  tilt.add(rig.root);
  root.add(tilt);
  return { root, tilt, rig, eyes, phase: 0, reach: 0, fall: 0 };
}

export function animatePlayer(v: PlayerView, s: { speed: number; grounded: boolean; vy: number; striking: boolean; lost: boolean; time: number }, dt: number): void {
  v.air += ((s.grounded ? 0 : 1) - v.air) * ease(dt, 0.07);
  v.strike += ((s.striking ? 1 : 0) - v.strike) * ease(dt, 0.06);
  v.fall += ((s.lost ? 1 : 0) - v.fall) * ease(dt, 0.18);
  v.phase = advanceGait(v.phase, v.rig.layout, s.grounded ? s.speed : 0, dt);
  const pose = gaitPose(v.rig.layout, v.phase, s.grounded ? s.speed : 0, s.time);
  // Holding the lantern: the right arm swings less and stays bent.
  pose.shoulderR = pose.shoulderR * 0.35 - 0.25;
  pose.elbowR = -0.55;
  // Airborne: knees tuck, arms lift for balance, more on the way up.
  const a = v.air, up = clamp(s.vy / 4, -1, 1);
  pose.hipL = lerp(pose.hipL, -0.55 - 0.2 * up, a);
  pose.hipR = lerp(pose.hipR, -0.25, a);
  pose.kneeL = lerp(pose.kneeL, 0.9, a);
  pose.kneeR = lerp(pose.kneeR, 0.55, a);
  pose.shoulderL = lerp(pose.shoulderL, -0.6, a);
  // Striking a match at the lantern: the free hand reaches up and forward.
  pose.shoulderL = lerp(pose.shoulderL, -2.2, v.strike);
  pose.elbowL = lerp(pose.elbowL, -0.35, v.strike);
  pose.torsoPitch = lerp(pose.torsoPitch, 0.08, v.strike);
  applyPose(v.rig, pose);
  // Caught: the body topples backward.
  v.tilt.rotation.x = -1.45 * smoothstep(0, 1, v.fall);
  v.tilt.position.y = 0.12 * v.fall;
  v.lamp.intensity = 2.4 * (1 - 0.7 * v.fall);
}

export function animateZombie(v: ZombieView, s: { speed: number; mode: string; destroyed: boolean; time: number }, dt: number): void {
  const reaching = s.mode === 'notice' ? 1 : 0;
  v.reach += (reaching - v.reach) * ease(dt, 0.08);
  v.fall += ((s.destroyed ? 1 : 0) - v.fall) * ease(dt, 0.35);
  // The shamble: a shorter gait than the speed would give a person, so it looks laboured.
  const gaitSpeed = s.speed * 0.8;
  v.phase = advanceGait(v.phase, v.rig.layout, gaitSpeed, dt);
  const pose = gaitPose(v.rig.layout, v.phase, gaitSpeed, s.time * 0.7);
  const sway = Math.sin(v.phase * Math.PI * 2);
  pose.torsoPitch += 0.24 - 0.35 * v.reach;
  pose.torsoYaw += 0.12 * sway;
  pose.shoulderL = -1.3 + 0.12 * sway - 0.5 * v.reach;
  pose.shoulderR = -1.15 - 0.1 * sway - 0.55 * v.reach;
  pose.elbowL = -0.2;
  pose.elbowR = -0.35;
  pose.armSpread = 0.16 + 0.2 * v.reach;
  applyPose(v.rig, pose);
  const head = v.rig.joints.head;
  head.rotation.z = 0.28 + 0.06 * Math.sin(s.time * 1.3);
  head.rotation.x += -0.35 * v.reach;
  // Burned away by the light: it pitches forward into the dirt.
  v.tilt.rotation.x = 1.5 * smoothstep(0, 1, v.fall);
  v.eyes.color.setRGB(6 * (1 - v.fall), 0.45 * (1 - v.fall), 0.2 * (1 - v.fall));
}
