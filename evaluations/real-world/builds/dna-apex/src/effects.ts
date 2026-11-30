/**
 * Skid marks from the simulation's slip readout, in a fixed ring of instanced quads (the oldest
 * mark is reused, so memory and draw calls never grow). Presentation only.
 */
import * as THREE from 'three';
import { RingBuffer } from './kit/pool.js';
import type { HeightFn } from './kit/world.js';
import { skidTexture } from './textures.js';

export interface SkidMarks {
  mesh: THREE.InstancedMesh;
  /** Lays marks under the rear wheels while `slip` is above 3 m/s and the car is on tarmac. */
  update(car: { x: number; z: number; heading: number }, slip: number, onRoad: boolean, ground: HeightFn): void;
  clear(): void;
  dispose(): void;
}

export function createSkidMarks({ capacity = 900, rearAxle = -1.3, halfTrack = 0.78 } = {}): SkidMarks {
  const map = skidTexture();
  const material = new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const geometry = new THREE.PlaneGeometry(0.26, 1).rotateX(-Math.PI / 2);
  const mesh = new THREE.InstancedMesh(geometry, material, capacity);
  mesh.count = 0;
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  const ring = new RingBuffer(capacity, (i) => i);
  const last: ({ x: number; z: number } | null)[] = [null, null];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), scale = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  return {
    mesh,
    update(car, slip, onRoad, ground) {
      const marking = slip > 3 && onRoad;
      const fx = Math.sin(car.heading), fz = Math.cos(car.heading), lx = fz, lz = -fx;
      [halfTrack, -halfTrack].forEach((side, w) => {
        const x = car.x + fx * rearAxle + lx * side, z = car.z + fz * rearAxle + lz * side;
        if (!marking) { last[w] = null; return; }
        const prev = last[w];
        if (!prev) { last[w] = { x, z }; return; }
        const dx = x - prev.x, dz = z - prev.z, len = Math.hypot(dx, dz);
        if (len < 0.5) return;
        if (len > 4) { last[w] = { x, z }; return; }
        const mx = (x + prev.x) / 2, mz = (z + prev.z) / 2;
        m4.compose(pos.set(mx, ground(mx, mz) + 0.05, mz), q.setFromAxisAngle(up, Math.atan2(dx, dz)), scale.set(1, 1, len));
        mesh.setMatrixAt(ring.next(), m4);
        mesh.count = Math.min(capacity, ring.written);
        mesh.instanceMatrix.needsUpdate = true;
        last[w] = { x, z };
      });
    },
    clear() {
      ring.rewind();
      mesh.count = 0;
      last[0] = last[1] = null;
    },
    dispose() {
      mesh.removeFromParent();
      mesh.dispose();
      geometry.dispose();
      material.dispose();
      map.dispose();
    },
  };
}
