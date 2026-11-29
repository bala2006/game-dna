// A simple 1.75 m person built from boxes and spheres, with a walk cycle.
// Feet are at the group origin; the model faces local +z.

import * as THREE from 'three';
import { fabricTexture } from './textures';

export interface Character {
  group: THREE.Group;
  head: THREE.Object3D;
  update(speed: number, stride: number, onGround: boolean, dt: number): void;
}

function limb(w: number, h: number, d: number, mat: THREE.Material): { pivot: THREE.Group; mesh: THREE.Mesh } {
  const pivot = new THREE.Group();
  const geo = new THREE.BoxGeometry(w, h, d);
  geo.translate(0, -h / 2, 0); // hang from the pivot
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  pivot.add(mesh);
  return { pivot, mesh };
}

export function createCharacter(hue: number): Character {
  const cloth = fabricTexture(Math.floor(hue * 1e6));
  const shirt = new THREE.MeshLambertMaterial({ map: cloth, color: new THREE.Color().setHSL(hue, 0.55, 0.5) });
  const trousers = new THREE.MeshLambertMaterial({ map: cloth, color: new THREE.Color().setHSL(0.6, 0.35, 0.28) });
  const skin = new THREE.MeshLambertMaterial({ color: 0xd9a37e });
  const shoes = new THREE.MeshLambertMaterial({ color: 0x2b2b2b });
  const hair = new THREE.MeshLambertMaterial({ color: 0x3b2a1e });

  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  // Proportions for a 1.75 m adult.
  const hipY = 0.92;
  const shoulderY = 1.44;

  const torsoGeo = new THREE.BoxGeometry(0.4, shoulderY - hipY + 0.04, 0.22);
  const torso = new THREE.Mesh(torsoGeo, shirt);
  torso.position.y = (hipY + shoulderY) / 2;
  torso.castShadow = true;
  body.add(torso);

  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.21), trousers);
  pelvis.position.y = hipY + 0.02;
  pelvis.castShadow = true;
  body.add(pelvis);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.1, 8), skin);
  neck.position.y = shoulderY + 0.05;
  body.add(neck);

  const head = new THREE.Group();
  head.position.y = 1.62;
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12), skin);
  skull.scale.set(1, 1.12, 1.05);
  skull.castShadow = true;
  head.add(skull);
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.122, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hair);
  hairCap.position.set(0, 0.02, -0.01);
  hairCap.scale.set(1, 1.12, 1.08);
  head.add(hairCap);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 6), eyeMat);
    eye.position.set(s * 0.04, 0.01, 0.112);
    head.add(eye);
  }
  body.add(head);

  const legs: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    const leg = limb(0.14, hipY - 0.06, 0.16, trousers);
    leg.pivot.position.set(s * 0.1, hipY, 0);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.07, 0.26), shoes);
    shoe.position.set(0, -(hipY - 0.06) - 0.025, 0.04);
    shoe.castShadow = true;
    leg.pivot.add(shoe);
    body.add(leg.pivot);
    legs.push(leg.pivot);
  }

  const arms: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    const arm = limb(0.1, 0.56, 0.11, shirt);
    arm.pivot.position.set(s * 0.26, shoulderY - 0.03, 0);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.09), skin);
    hand.position.y = -0.62;
    arm.pivot.add(hand);
    body.add(arm.pivot);
    arms.push(arm.pivot);
  }

  // Head top: 1.62 + 0.115 * 1.12 = 1.75 m.

  let swing = 0;
  return {
    group,
    head,
    update(speed, stride, onGround, dt) {
      const target = onGround ? Math.min(1, speed / 4.5) : 0.35;
      swing += (target - swing) * Math.min(1, dt * 8);
      const amp = 0.25 + 0.5 * swing;
      const a = Math.sin(stride * Math.PI) * amp * (speed > 0.05 || !onGround ? 1 : 0);
      legs[0].rotation.x = a;
      legs[1].rotation.x = -a;
      arms[0].rotation.x = -a * 0.8;
      arms[1].rotation.x = a * 0.8;
      body.position.y = onGround ? Math.abs(Math.cos(stride * Math.PI)) * 0.03 * swing : 0;
      body.rotation.x = 0.1 * swing;
    },
  };
}
