// Builds and animates the three.js world from a Layout. Dusk lighting, a
// cobbled village of houses, trees, a parked car, six lanterns, plus the
// third-person player and the shambling zombie. All materials use the
// procedurally generated textures from textures.ts.

import * as THREE from 'three';
import type { Layout } from './types';
import {
  barkTexture,
  carPaintTexture,
  clothTexture,
  groundTexture,
  leafTexture,
  roofTexture,
  wallTexture,
  windowTexture,
  zombieSkinTexture,
} from './textures';

export interface Humanoid {
  group: THREE.Group;
  leftLeg: THREE.Object3D;
  rightLeg: THREE.Object3D;
  leftArm: THREE.Object3D;
  rightArm: THREE.Object3D;
}

interface LanternViz {
  glass: THREE.Mesh;
  light: THREE.PointLight;
  lit: boolean;
}

export interface WorldOpts {
  shadows: boolean;
}

const DUSK_SKY = new THREE.Color('#2a2740');
const DUSK_GROUND = new THREE.Color('#171520');

export class World {
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly player: Humanoid;
  readonly zombie: Humanoid;
  private readonly lanterns: LanternViz[] = [];
  private readonly hemi: THREE.HemisphereLight;
  private readonly moon: THREE.DirectionalLight;
  private walkPhase = 0;
  private zombiePhase = 0;
  private readonly shadows: boolean;

  constructor(layout: Layout, opts: WorldOpts) {
    this.shadows = opts.shadows;
    this.scene.background = DUSK_SKY.clone();
    this.scene.fog = new THREE.FogExp2(0x2a2740, 0.012);

    this.camera = new THREE.PerspectiveCamera(72, 1, 0.1, 500);

    this.hemi = new THREE.HemisphereLight(DUSK_SKY.clone(), DUSK_GROUND.clone(), 0.35);
    this.scene.add(this.hemi);

    this.moon = new THREE.DirectionalLight(0x9fb0ff, 0.5);
    this.moon.position.set(-40, 60, 30);
    if (this.shadows) {
      this.moon.castShadow = true;
      this.moon.shadow.mapSize.set(2048, 2048);
      const cam = this.moon.shadow.camera;
      cam.left = -70;
      cam.right = 70;
      cam.top = 70;
      cam.bottom = -70;
      cam.near = 1;
      cam.far = 200;
      this.moon.shadow.bias = -0.0005;
    }
    this.scene.add(this.moon);
    this.scene.add(new THREE.AmbientLight(0x404a6b, 0.25));

    this.buildGround(layout);
    for (const h of layout.houses) this.buildHouse(h);
    for (const t of layout.trees) this.buildTree(t);
    this.buildCar(layout);
    for (const l of layout.lanterns) this.buildLantern(l.x, l.z);

    this.player = this.buildPlayer();
    this.scene.add(this.player.group);
    this.zombie = this.buildZombie();
    this.scene.add(this.zombie.group);
  }

  // ---- static world -----------------------------------------------------

  private buildGround(layout: Layout): void {
    const b = layout.bounds;
    const w = (b.maxX - b.minX) * 3;
    const d = (b.maxZ - b.minZ) * 3;
    const geo = new THREE.PlaneGeometry(w, d);
    const mat = new THREE.MeshStandardMaterial({
      map: groundTexture(),
      roughness: 1,
      metalness: 0,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set((b.minX + b.maxX) / 2, 0, (b.minZ + b.maxZ) / 2);
    mesh.receiveShadow = this.shadows;
    this.scene.add(mesh);
  }

  private buildHouse(h: {
    x: number;
    z: number;
    w: number;
    d: number;
    rot: number;
    height: number;
    kind: number;
  }): void {
    const group = new THREE.Group();
    group.position.set(h.x, 0, h.z);
    group.rotation.y = h.rot;

    const wallMat = new THREE.MeshStandardMaterial({
      map: wallTexture(h.kind),
      roughness: 0.95,
    });
    (wallMat.map as THREE.Texture).repeat.set(Math.max(1, h.w / 3), Math.max(1, h.height / 3));
    const walls = new THREE.Mesh(new THREE.BoxGeometry(h.w, h.height, h.d), wallMat);
    walls.position.y = h.height / 2;
    walls.castShadow = this.shadows;
    walls.receiveShadow = this.shadows;
    group.add(walls);

    // Pyramidal hip roof.
    const roofMat = new THREE.MeshStandardMaterial({ map: roofTexture(), roughness: 0.9 });
    const radius = Math.hypot(h.w, h.d) / 2;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(radius * 1.02, 2.2, 4), roofMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = h.height + 1.1;
    roof.castShadow = this.shadows;
    group.add(roof);

    this.addWindows(group, h.w, h.d, h.height);
    this.scene.add(group);
  }

  private addWindows(group: THREE.Group, w: number, d: number, height: number): void {
    const mat = new THREE.MeshStandardMaterial({
      map: windowTexture(),
      emissive: 0xffb860,
      emissiveMap: windowTexture(),
      emissiveIntensity: 1.1,
      roughness: 0.4,
    });
    const winW = 1;
    const winH = 1.3;
    const y = Math.min(height - 0.9, 1.6);
    const geo = new THREE.PlaneGeometry(winW, winH);
    const faces: Array<[number, number, number]> = [
      [0, d / 2 + 0.02, 0],
      [0, -d / 2 - 0.02, Math.PI],
      [w / 2 + 0.02, 0, Math.PI / 2],
      [-w / 2 - 0.02, 0, -Math.PI / 2],
    ];
    for (const [fx, fz, ry] of faces) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(fx, y, fz);
      m.rotation.y = ry;
      group.add(m);
    }
  }

  private buildTree(t: { x: number; z: number; scale: number }): void {
    const group = new THREE.Group();
    group.position.set(t.x, 0, t.z);
    group.scale.setScalar(t.scale);

    const trunkMat = new THREE.MeshStandardMaterial({ map: barkTexture(), roughness: 1 });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 2.4, 7), trunkMat);
    trunk.position.y = 1.2;
    trunk.castShadow = this.shadows;
    group.add(trunk);

    const leafMat = new THREE.MeshStandardMaterial({ map: leafTexture(), roughness: 1 });
    for (let i = 0; i < 3; i++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.5 - i * 0.3, 1.6, 8), leafMat);
      cone.position.y = 2.4 + i * 0.9;
      cone.castShadow = this.shadows;
      group.add(cone);
    }
    this.scene.add(group);
  }

  private buildCar(layout: Layout): void {
    const c = layout.car;
    const group = new THREE.Group();
    group.position.set(c.x, 0, c.z);
    group.rotation.y = c.rot;

    const paint = new THREE.MeshStandardMaterial({
      map: carPaintTexture(c.hue),
      roughness: 0.35,
      metalness: 0.5,
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(2, 0.7, 4.4), paint);
    body.position.y = 0.6;
    body.castShadow = this.shadows;
    group.add(body);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.7, 2.2), paint);
    cabin.position.set(0, 1.2, -0.2);
    cabin.castShadow = this.shadows;
    group.add(cabin);

    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x223044,
      roughness: 0.1,
      metalness: 0.3,
    });
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.6, 0.1), glassMat);
    windshield.position.set(0, 1.2, 0.9);
    group.add(windshield);

    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
    const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 12);
    const offs: Array<[number, number]> = [
      [0.95, 1.4],
      [-0.95, 1.4],
      [0.95, -1.4],
      [-0.95, -1.4],
    ];
    for (const [wx, wz] of offs) {
      const wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.4, wz);
      wheel.castShadow = this.shadows;
      group.add(wheel);
    }

    const headMat = new THREE.MeshStandardMaterial({
      color: 0xfff2c0,
      emissive: 0xfff2c0,
      emissiveIntensity: 1.2,
    });
    for (const hx of [0.6, -0.6]) {
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), headMat);
      head.position.set(hx, 0.6, 2.25);
      group.add(head);
    }
    this.scene.add(group);
  }

  private buildLantern(x: number, z: number): void {
    const group = new THREE.Group();
    group.position.set(x, 0, z);

    const metal = new THREE.MeshStandardMaterial({ color: 0x2b2b2e, roughness: 0.6, metalness: 0.7 });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.6, 8), metal);
    post.position.y = 1.3;
    post.castShadow = this.shadows;
    group.add(post);

    const cage = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.5), metal);
    cage.position.y = 2.75;
    group.add(cage);

    const glass = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 12, 12),
      new THREE.MeshStandardMaterial({
        color: 0x3a3320,
        emissive: 0x000000,
        emissiveIntensity: 0,
        roughness: 0.3,
      }),
    );
    glass.position.y = 2.75;
    group.add(glass);

    const light = new THREE.PointLight(0xffb24d, 0, 16, 2);
    light.position.y = 2.75;
    light.visible = false;
    group.add(light);

    this.scene.add(group);
    this.lanterns.push({ glass, light, lit: false });
  }

  // ---- characters -------------------------------------------------------

  private buildHumanoid(colors: {
    torso: THREE.Material;
    limb: THREE.Material;
    head: THREE.Material;
  }): Humanoid {
    const group = new THREE.Group();

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.75, 0.3), colors.torso);
    torso.position.y = 1.15;
    torso.castShadow = this.shadows;
    group.add(torso);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.32, 0.3), colors.head);
    head.position.y = 1.72;
    head.castShadow = this.shadows;
    group.add(head);

    const mkLimb = (w: number, h: number): THREE.Group => {
      const pivot = new THREE.Group();
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), colors.limb);
      mesh.position.y = -h / 2;
      mesh.castShadow = this.shadows;
      pivot.add(mesh);
      return pivot;
    };

    const leftArm = mkLimb(0.16, 0.7);
    leftArm.position.set(-0.36, 1.5, 0);
    group.add(leftArm);
    const rightArm = mkLimb(0.16, 0.7);
    rightArm.position.set(0.36, 1.5, 0);
    group.add(rightArm);

    const leftLeg = mkLimb(0.2, 0.8);
    leftLeg.position.set(-0.16, 0.8, 0);
    group.add(leftLeg);
    const rightLeg = mkLimb(0.2, 0.8);
    rightLeg.position.set(0.16, 0.8, 0);
    group.add(rightLeg);

    return { group, leftArm, rightArm, leftLeg, rightLeg };
  }

  private buildPlayer(): Humanoid {
    return this.buildHumanoid({
      torso: new THREE.MeshStandardMaterial({ map: clothTexture('#2f5d8a', 3), roughness: 0.9 }),
      limb: new THREE.MeshStandardMaterial({ map: clothTexture('#26324a', 5), roughness: 0.9 }),
      head: new THREE.MeshStandardMaterial({ map: clothTexture('#caa07a', 7), roughness: 0.8 }),
    });
  }

  private buildZombie(): Humanoid {
    const skin = () => new THREE.MeshStandardMaterial({ map: zombieSkinTexture(), roughness: 1 });
    const h = this.buildHumanoid({
      torso: new THREE.MeshStandardMaterial({ map: clothTexture('#3b3f2e', 9), roughness: 1 }),
      limb: skin(),
      head: skin(),
    });
    // Arms reaching forward — the classic shamble.
    h.leftArm.rotation.x = -Math.PI / 2.1;
    h.rightArm.rotation.x = -Math.PI / 2.1;
    return h;
  }

  // ---- per-frame updates ------------------------------------------------

  resetLanterns(): void {
    for (const v of this.lanterns) {
      v.lit = false;
      v.light.visible = false;
      v.light.intensity = 0;
      const mat = v.glass.material as THREE.MeshStandardMaterial;
      mat.emissive = new THREE.Color(0x000000);
      mat.emissiveIntensity = 0;
      mat.color = new THREE.Color(0x3a3320);
    }
    this.hemi.intensity = 0.35;
    this.moon.intensity = 0.5;
  }

  updateLanterns(lit: boolean[]): void {
    for (let i = 0; i < this.lanterns.length; i++) {
      const v = this.lanterns[i];
      const shouldLight = !!lit[i];
      if (shouldLight && !v.lit) {
        v.lit = true;
        v.light.visible = true;
        const mat = v.glass.material as THREE.MeshStandardMaterial;
        mat.emissive = new THREE.Color(0xffb24d);
        mat.color = new THREE.Color(0xffd9a0);
      }
      if (v.lit) {
        const flicker = 2.6 + Math.sin(performance.now() * 0.008 + i) * 0.4;
        v.light.intensity = flicker;
        (v.glass.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.4;
      }
    }
    // The village brightens as the darkness is pushed back.
    const frac = lit.filter(Boolean).length / Math.max(1, lit.length);
    this.hemi.intensity = 0.35 + frac * 0.5;
    this.moon.intensity = 0.5 + frac * 0.3;
  }

  updatePlayer(
    x: number,
    y: number,
    z: number,
    yaw: number,
    moving: boolean,
    dt: number,
  ): void {
    this.player.group.position.set(x, y, z);
    this.player.group.rotation.y = yaw + Math.PI; // mesh faces -z by default
    if (moving) this.walkPhase += dt * 9;
    const a = moving ? Math.sin(this.walkPhase) * 0.6 : 0;
    this.player.leftLeg.rotation.x = a;
    this.player.rightLeg.rotation.x = -a;
    this.player.leftArm.rotation.x = -a;
    this.player.rightArm.rotation.x = a;
  }

  updateZombie(x: number, z: number, faceYaw: number, dt: number): void {
    this.zombie.group.position.set(x, 0, z);
    this.zombie.group.rotation.y = faceYaw + Math.PI;
    this.zombiePhase += dt * 5;
    const a = Math.sin(this.zombiePhase) * 0.5;
    this.zombie.leftLeg.rotation.x = a;
    this.zombie.rightLeg.rotation.x = -a;
    // Arms stay out front, with a slight menacing sway.
    this.zombie.leftArm.rotation.z = Math.sin(this.zombiePhase) * 0.15;
    this.zombie.rightArm.rotation.z = -Math.sin(this.zombiePhase) * 0.15;
  }
}
