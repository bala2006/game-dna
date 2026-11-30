/**
 * The player's coupe as the Kit builds it, with a seated driver, wheel blur at speed, and the
 * body tilted to the terrain under its four wheels. Presentation only: reads simulation state.
 */
import * as THREE from 'three';
import { applyPose, buildHumanoid, humanoidLayout, setFirstPersonView, type HumanoidRig } from './kit/character.js';
import { createRng, deriveSeed, ease } from './kit/random.js';
import { hsv } from './kit/stage.js';
import { animateCar, buildCar, setCockpitView, type CarView } from './kit/vehicle.js';
import type { HeightFn } from './kit/world.js';
import { wheelBlurTexture } from './textures.js';
import { MAX_WHEEL_ANGLE } from './tuning.js';

/** Strong paint hues for the one saturated object on screen: red, orange, yellow, teal, blue, magenta. */
const PAINT_HUES = [2, 22, 46, 176, 214, 318] as const;

export interface PlayerCar {
  view: CarView;
  driver: HumanoidRig;
  /** Pose the car for this frame from interpolated simulation values. */
  update(p: CarPose, dt: number): void;
  setInside(inside: boolean): void;
  setPaint(seed: number): void;
  dispose(): void;
}

export interface CarPose {
  x: number;
  z: number;
  heading: number;
  speed: number;
  steer: number;
  latAccel: number;
  accel: number;
  braking: boolean;
}

export function createPlayerCar(ground: () => HeightFn): PlayerCar {
  const view = buildCar({ preset: 'coupe', paint: hsv(PAINT_HUES[0], 0.85, 0.72), caliper: 0xd8a521 });
  view.root.rotation.order = 'YXZ';
  view.root.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });

  // A seated driver in the left seat (vehicle-design: seated pose from Ridgeline Racer).
  const lay = view.layout;
  const driver = buildHumanoid(humanoidLayout({ height: 1.75 }), { top: 0x1e2a3a, bottom: 0x22252b, skin: 0xb98563, hair: 0x221a14 });
  driver.root.position.set(lay.driverX, lay.eye.y - driver.layout.y.eye, lay.eye.z + 0.02);
  applyPose(driver, { pelvisY: 0, torsoPitch: -0.12, torsoYaw: 0, hipL: -1.45, hipR: -1.45, kneeL: 1.25, kneeR: 1.25, ankleL: 0.1, ankleR: 0.1, shoulderL: -0.95, shoulderR: -0.95, elbowL: -0.45, elbowR: -0.45, armSpread: 0 });
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.15, 18, 12), new THREE.MeshStandardMaterial({ color: 0xf1efe8, roughness: 0.35 }));
  helmet.scale.set(1, 1.05, 1.12);
  helmet.position.set(0, driver.layout.head * 0.52, 0);
  driver.joints.head.add(helmet);
  view.interior.add(driver.root);

  // Spokes alias above about 13 m/s: swap them for a blurred disc.
  const blurMap = wheelBlurTexture();
  const blurMat = new THREE.MeshBasicMaterial({ map: blurMap, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const spokes: THREE.Object3D[] = [], blurs: THREE.Object3D[] = [];
  for (const w of view.wheels) {
    for (const c of w.spin.children) if ((c as THREE.Mesh).geometry?.type === 'BoxGeometry') spokes.push(c);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(lay.wheelRadius * 0.7, 24).rotateY((w.side * Math.PI) / 2), blurMat);
    disc.position.x = w.side * (lay.spec.tireWidth / 2 - 0.035);
    disc.visible = false;
    w.steer.add(disc);
    blurs.push(disc);
  }

  let pitch = 0, roll = 0, inside = false;
  const front = lay.frontAxle, rear = lay.rearAxle, halfTrack = lay.track / 2;
  return {
    view, driver,
    update(p, dt) {
      const h = ground();
      const fx = Math.sin(p.heading), fz = Math.cos(p.heading), lx = fz, lz = -fx;
      const at = (along: number, side: number) => h(p.x + fx * along + lx * side, p.z + fz * along + lz * side);
      const hf = (at(front, halfTrack) + at(front, -halfTrack)) / 2, hr = (at(rear, halfTrack) + at(rear, -halfTrack)) / 2;
      const hl = (at(front, halfTrack) + at(rear, halfTrack)) / 2, hR = (at(front, -halfTrack) + at(rear, -halfTrack)) / 2;
      const k = ease(dt, 0.08);
      pitch += (-Math.atan2(hf - hr, front - rear) - pitch) * k;
      roll += (Math.atan2(hl - hR, halfTrack * 2) - roll) * k;
      view.root.position.set(p.x, (hf + hr) / 2, p.z);
      view.root.rotation.set(pitch, p.heading, roll);
      animateCar(view, { steerAngle: p.steer * MAX_WHEEL_ANGLE, speed: p.speed, lateralAccel: p.latAccel, longitudinalAccel: p.accel, braking: p.braking }, dt);
      const blurred = Math.abs(p.speed) > 13;
      for (const s of spokes) s.visible = !blurred;
      for (const b of blurs) b.visible = blurred && !inside;
    },
    setInside(on) {
      inside = on;
      setCockpitView(view, on);
      setFirstPersonView(driver, on);
    },
    setPaint(seed) {
      const rng = createRng(deriveSeed(seed, 'paint'));
      const hue = rng.pick(PAINT_HUES);
      view.materials.paint.color.copy(hsv(hue, 0.86, 0.72));
      view.materials.paintOut.color.copy(hsv(hue, 0.86, 0.72));
    },
    dispose() {
      view.root.removeFromParent();
      view.root.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) { m.geometry.dispose(); (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x.dispose()); }
      });
      blurMap.dispose();
    },
  };
}
