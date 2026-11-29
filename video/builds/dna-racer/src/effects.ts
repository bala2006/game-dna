/**
 * Tire effects driven by the simulation's per-tick slip readout and hit events: skid marks as a
 * round-robin instanced mesh and pooled smoke sprites. Fixed caps, no allocation after setup.
 */
import * as THREE from 'three';
import { createResourceTracker } from './kit/dispose.js';
import { RingBuffer } from './kit/pool.js';
import { canvasTexture } from './kit/stage.js';

const MARKS = 700;
const PUFFS = 48;

interface Puff { sprite: THREE.Sprite; mat: THREE.SpriteMaterial; life: number; max: number; vx: number; vy: number; vz: number; grow: number }

export interface Effects {
  /** Call once per frame with the drawn car pose, slip and ground height. */
  update(dt: number, car: { x: number; z: number; heading: number; speed: number; slip: number; braking: boolean }, ground: (x: number, z: number) => number, reduced: boolean): void;
  /** A burst of dust where the car met the barrier. */
  impact(x: number, z: number, y: number, power: number, reduced: boolean): void;
  clear(): void;
  readonly marks: number;
  dispose(): void;
}

export function createEffects(scene: THREE.Scene, rearAxle: number, track: number): Effects {
  const tracker = createResourceTracker();
  const markGeo = tracker.track(new THREE.PlaneGeometry(0.26, 0.75).rotateX(-Math.PI / 2));
  const markMat = tracker.track(new THREE.MeshBasicMaterial({ color: 0x101010, transparent: true, opacity: 0.45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
  const marks = tracker.track(new THREE.InstancedMesh(markGeo, markMat, MARKS));
  marks.frustumCulled = false;
  marks.count = 0;
  scene.add(marks);
  const soft = tracker.track(canvasTexture(64, 64, (g, w, h) => {
    const grad = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    grad.addColorStop(0, 'rgba(235,232,226,0.9)');
    grad.addColorStop(0.5, 'rgba(220,216,210,0.45)');
    grad.addColorStop(1, 'rgba(210,206,200,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  }));
  const puffs = new RingBuffer<Puff>(PUFFS, () => {
    const mat = tracker.track(new THREE.SpriteMaterial({ map: soft, transparent: true, depthWrite: false, opacity: 0 }));
    const sprite = new THREE.Sprite(mat);
    sprite.visible = false;
    scene.add(sprite);
    return { sprite, mat, life: 0, max: 1, vx: 0, vy: 0, vz: 0, grow: 1 };
  });
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
  let markHead = 0, sinceMark = 0, sincePuff = 0, lastX = NaN, lastZ = NaN;

  const spawnPuff = (x: number, y: number, z: number, size: number, life: number, vx: number, vy: number, vz: number) => {
    const f = puffs.next();
    f.sprite.position.set(x, y, z);
    f.sprite.scale.setScalar(size);
    f.sprite.visible = true;
    f.life = f.max = life;
    f.vx = vx; f.vy = vy; f.vz = vz;
    f.grow = 1.8;
  };

  return {
    get marks() { return marks.count; },
    update(dt, car, ground, reduced) {
      const moved = Number.isNaN(lastX) ? 0 : Math.hypot(car.x - lastX, car.z - lastZ);
      lastX = car.x; lastZ = car.z;
      const sliding = car.slip > 3.2 || (car.braking && Math.abs(car.speed) > 22);
      const fx = Math.sin(car.heading), fz = Math.cos(car.heading), lx = Math.cos(car.heading), lz = -Math.sin(car.heading);
      sinceMark += moved;
      if (sliding && moved < 5 && sinceMark > 0.6) {
        sinceMark = 0;
        for (const side of [1, -1]) {
          const wx = car.x + fx * rearAxle + lx * side * (track / 2), wz = car.z + fz * rearAxle + lz * side * (track / 2);
          m.compose(p.set(wx, ground(wx, wz) + 0.05, wz), q.setFromAxisAngle(up, car.heading), one);
          marks.setMatrixAt(markHead, m);
          markHead = (markHead + 1) % MARKS;
          marks.count = Math.min(MARKS, marks.count + 1);
        }
        marks.instanceMatrix.needsUpdate = true;
      }
      sincePuff += dt;
      const rate = reduced ? 0.25 : 0.05;
      if (car.slip > 5 && sincePuff > rate) {
        sincePuff = 0;
        for (const side of [1, -1]) {
          const wx = car.x + fx * rearAxle + lx * side * (track / 2), wz = car.z + fz * rearAxle + lz * side * (track / 2);
          spawnPuff(wx, ground(wx, wz) + 0.4, wz, 1.1, 1.3, -fx * 2 + lx * side, 0.9, -fz * 2 + lz * side);
        }
      }
      for (const f of puffs.items) {
        if (f.life <= 0) continue;
        f.life -= dt;
        if (f.life <= 0) { f.sprite.visible = false; f.mat.opacity = 0; continue; }
        f.sprite.position.x += f.vx * dt;
        f.sprite.position.y += f.vy * dt;
        f.sprite.position.z += f.vz * dt;
        f.sprite.scale.multiplyScalar(1 + f.grow * dt);
        f.mat.opacity = 0.42 * (f.life / f.max);
      }
    },
    impact(x, z, y, power, reduced) {
      const count = reduced ? 2 : 3 + Math.round(power * 5);
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        spawnPuff(x + Math.cos(a) * 0.6, y + 0.5, z + Math.sin(a) * 0.6, 1.4 + power, 1.1, Math.cos(a) * 1.5, 1.2, Math.sin(a) * 1.5);
      }
    },
    clear() {
      marks.count = 0;
      markHead = 0;
      for (const f of puffs.items) { f.life = 0; f.sprite.visible = false; }
      lastX = NaN;
    },
    dispose() {
      scene.remove(marks);
      for (const f of puffs.items) scene.remove(f.sprite);
      tracker.dispose();
    },
  };
}
