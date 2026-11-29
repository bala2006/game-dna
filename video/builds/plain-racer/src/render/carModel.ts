import * as THREE from 'three';
import { rngFor } from '../core/rng';

export interface CarModel {
  root: THREE.Group;
  /** Body parts that lean in corners. */
  body: THREE.Group;
  /** Dashboard, wheel and pillars; only shown in the cockpit view. */
  interior: THREE.Group;
  paint: THREE.Color;
  update(dt: number, steer: number, speed: number, braking: boolean): void;
  dispose(): void;
}

export function paintFor(seed: string): THREE.Color {
  const rng = rngFor(seed, 'paint');
  return new THREE.Color().setHSL(rng(), 0.62 + rng() * 0.3, 0.38 + rng() * 0.16);
}

function extrudeProfile(points: [number, number][], width: number, bevel: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape(points.map(([z, y]) => new THREE.Vector2(z, y)));
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 4,
  });
  // Shape x is the car's z axis; the extrusion runs across the car.
  geo.rotateY(-Math.PI / 2);
  geo.computeBoundingBox();
  const bb = geo.boundingBox as THREE.Box3;
  geo.translate(-(bb.min.x + bb.max.x) / 2, 0, 0);
  geo.computeVertexNormals();
  return geo;
}

/** Low-poly coupe. Local +z is forward, +x is the driver's left, origin on the ground. */
export function createCarModel(seed: string): CarModel {
  const paint = paintFor(seed);
  const root = new THREE.Group();
  root.name = 'car';
  root.rotation.order = 'YXZ';
  const body = new THREE.Group();
  root.add(body);
  const disposables: { dispose(): void }[] = [];
  const track = <T extends { dispose(): void }>(x: T): T => {
    disposables.push(x);
    return x;
  };

  const paintMat = track(new THREE.MeshPhysicalMaterial({ color: paint, metalness: 0.35, roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.15 }));
  const glassMat = track(new THREE.MeshStandardMaterial({ color: 0x18202b, metalness: 0.7, roughness: 0.08, transparent: true, opacity: 0.78 }));
  const darkMat = track(new THREE.MeshStandardMaterial({ color: 0x141518, roughness: 0.8 }));
  const trimMat = track(new THREE.MeshStandardMaterial({ color: 0x2a2c30, roughness: 0.5, metalness: 0.4 }));

  const shell = new THREE.Mesh(
    track(
      extrudeProfile(
        [
          [-2.2, 0.32],
          [2.1, 0.3],
          [2.25, 0.48],
          [2.18, 0.7],
          [1.0, 0.86],
          [0.55, 0.9],
          [-1.25, 0.93],
          [-1.95, 0.9],
          [-2.25, 0.76],
          [-2.28, 0.45],
        ],
        1.72,
        0.08,
      ),
    ),
    paintMat,
  );
  shell.castShadow = true;
  body.add(shell);

  const cabin = new THREE.Mesh(
    track(
      extrudeProfile(
        [
          [0.62, 0.86],
          [-0.1, 1.33],
          [-0.95, 1.35],
          [-1.85, 0.92],
          [-1.85, 0.86],
        ],
        1.42,
        0.06,
      ),
    ),
    glassMat,
  );
  cabin.castShadow = true;
  body.add(cabin);

  // Splitter, side skirts and rear diffuser.
  const skirtGeo = track(new THREE.BoxGeometry(1.95, 0.12, 4.3));
  const skirt = new THREE.Mesh(skirtGeo, trimMat);
  skirt.position.set(0, 0.3, 0);
  body.add(skirt);
  const spoiler = new THREE.Mesh(track(new THREE.BoxGeometry(1.6, 0.05, 0.32)), trimMat);
  spoiler.position.set(0, 1.0, -2.05);
  body.add(spoiler);

  // Lights.
  const headMat = track(new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d6, emissiveIntensity: 1.2 }));
  const tailMat = track(new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1a1a, emissiveIntensity: 0.5 }));
  const lampGeo = track(new THREE.BoxGeometry(0.42, 0.1, 0.06));
  for (const side of [-1, 1]) {
    const h = new THREE.Mesh(lampGeo, headMat);
    h.position.set(side * 0.62, 0.66, 2.2);
    h.rotation.x = -0.5;
    body.add(h);
    const t = new THREE.Mesh(lampGeo, tailMat);
    t.position.set(side * 0.62, 0.74, -2.31);
    body.add(t);
  }

  // Wheels.
  const tyreGeo = track(new THREE.CylinderGeometry(0.34, 0.34, 0.26, 18).rotateZ(Math.PI / 2));
  const rimGeo = track(new THREE.CylinderGeometry(0.22, 0.22, 0.27, 10).rotateZ(Math.PI / 2));
  const rimMat = track(new THREE.MeshStandardMaterial({ color: 0xb9bcc2, metalness: 0.8, roughness: 0.3 }));
  const steerPivots: THREE.Group[] = [];
  const spinners: THREE.Group[] = [];
  for (const [x, z, front] of [
    [0.86, 1.36, true],
    [-0.86, 1.36, true],
    [0.86, -1.32, false],
    [-0.86, -1.32, false],
  ] as const) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.34, z);
    const spin = new THREE.Group();
    const tyre = new THREE.Mesh(tyreGeo, darkMat);
    tyre.castShadow = true;
    const rim = new THREE.Mesh(rimGeo, rimMat);
    spin.add(tyre, rim);
    pivot.add(spin);
    root.add(pivot);
    spinners.push(spin);
    if (front) steerPivots.push(pivot);
  }

  // Cockpit interior.
  const interior = new THREE.Group();
  interior.visible = false;
  const dash = new THREE.Mesh(track(new THREE.BoxGeometry(1.5, 0.22, 0.4)), darkMat);
  dash.position.set(0, 0.95, 0.38);
  interior.add(dash);
  const hood = new THREE.Mesh(track(new THREE.BoxGeometry(0.34, 0.1, 0.18)), trimMat);
  hood.position.set(0.36, 1.08, 0.3);
  interior.add(hood);
  const wheel = new THREE.Group();
  wheel.position.set(0.36, 0.93, 0.14);
  wheel.rotation.x = -0.45;
  const rimW = new THREE.Mesh(track(new THREE.TorusGeometry(0.17, 0.02, 8, 24)), darkMat);
  const spoke = new THREE.Mesh(track(new THREE.BoxGeometry(0.34, 0.03, 0.02)), trimMat);
  const spokeV = new THREE.Mesh(track(new THREE.BoxGeometry(0.03, 0.17, 0.02)), trimMat);
  spokeV.position.y = -0.085;
  wheel.add(rimW, spoke, spokeV);
  interior.add(wheel);
  const pillarLen = Math.hypot(0.72, 0.47);
  for (const side of [-1, 1]) {
    const pillar = new THREE.Mesh(track(new THREE.BoxGeometry(0.05, 0.04, pillarLen)), darkMat);
    pillar.position.set(side * 0.7, 1.1, 0.26);
    pillar.rotation.x = Math.atan2(0.47, 0.72);
    interior.add(pillar);
  }
  const header = new THREE.Mesh(track(new THREE.BoxGeometry(1.44, 0.03, 0.06)), darkMat);
  header.position.set(0, 1.32, -0.12);
  interior.add(header);
  const mirror = new THREE.Mesh(track(new THREE.BoxGeometry(0.2, 0.055, 0.02)), darkMat);
  mirror.position.set(0, 1.24, 0.0);
  interior.add(mirror);
  root.add(interior);

  let spinAngle = 0;
  return {
    root,
    body,
    interior,
    paint,
    update(dt, steer, speed, braking) {
      spinAngle = (spinAngle + (speed / 0.34) * dt) % (Math.PI * 2);
      for (const s of spinners) s.rotation.x = spinAngle;
      for (const p of steerPivots) p.rotation.y = -steer * 0.45;
      wheel.rotation.z = steer * 1.6;
      tailMat.emissiveIntensity = braking ? 2.2 : 0.5;
      // Lean to the outside of the turn.
      const lean = steer * Math.min(1, Math.abs(speed) / 30) * 0.035;
      body.rotation.z = THREE.MathUtils.lerp(body.rotation.z, -lean, Math.min(1, dt * 6));
    },
    dispose() {
      for (const d of disposables) d.dispose();
    },
  };
}
