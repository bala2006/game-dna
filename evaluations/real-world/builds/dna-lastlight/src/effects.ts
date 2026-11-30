/** Sparks when a lantern catches, and fireflies over the village. Fixed-size buffers, no allocation per frame. */
import * as THREE from 'three';
import { createRng, deriveSeed, type Rng } from './kit/random.js';

export interface Effects {
  points: THREE.Points[];
  burst(at: THREE.Vector3, count: number): void;
  update(dt: number, time: number): void;
  clear(): void;
  setFireflies(count: number): void;
  dispose(): void;
}

const SPARKS = 128;
const FIREFLIES = 70;

export function createEffects(texture: THREE.Texture, seed: number, half: number): Effects {
  const rng: Rng = createRng(deriveSeed(seed, 'effects'));
  // Sparks: additive, so a dead spark (black) adds nothing.
  const sp = new Float32Array(SPARKS * 3), sc = new Float32Array(SPARKS * 3), sv = new Float32Array(SPARKS * 3), life = new Float32Array(SPARKS);
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  sparkGeo.setAttribute('color', new THREE.BufferAttribute(sc, 3));
  const sparkMat = new THREE.PointsMaterial({ size: 0.09, map: texture, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  sparks.frustumCulled = false;
  let next = 0;

  // Fireflies drift on slow loops a metre or two above the grass.
  const fp = new Float32Array(FIREFLIES * 3), fc = new Float32Array(FIREFLIES * 3);
  const home = Array.from({ length: FIREFLIES }, () => ({ x: rng.range(-half, half), z: rng.range(-half, half), y: rng.range(0.6, 2.6), r: rng.range(0.6, 2.2), w: rng.range(0.2, 0.6), p: rng.range(0, 6.28), b: rng.range(0.5, 1.4) }));
  const ffGeo = new THREE.BufferGeometry();
  ffGeo.setAttribute('position', new THREE.BufferAttribute(fp, 3));
  ffGeo.setAttribute('color', new THREE.BufferAttribute(fc, 3));
  const ffMat = new THREE.PointsMaterial({ size: 0.07, map: texture, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const fireflies = new THREE.Points(ffGeo, ffMat);
  fireflies.frustumCulled = false;
  let liveFireflies = FIREFLIES;

  const clear = () => {
    life.fill(0);
    sc.fill(0);
    (sparkGeo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
  };
  clear();

  return {
    points: [sparks, fireflies],
    burst(at, count) {
      for (let k = 0; k < count; k++) {
        const i = next, a = rng.range(0, Math.PI * 2), up = rng.range(0.5, 2.6), out = rng.range(0.4, 1.8);
        next = (next + 1) % SPARKS;
        sp.set([at.x, at.y, at.z], i * 3);
        sv.set([Math.cos(a) * out, up, Math.sin(a) * out], i * 3);
        life[i] = rng.range(0.5, 1.1);
      }
    },
    update(dt, time) {
      for (let i = 0; i < SPARKS; i++) {
        const l = life[i] ?? 0;
        if (l <= 0) { sc[i * 3] = sc[i * 3 + 1] = sc[i * 3 + 2] = 0; continue; }
        const nl = l - dt;
        life[i] = nl;
        const k = Math.max(0, nl) / 1.1;
        sv[i * 3 + 1] = (sv[i * 3 + 1] ?? 0) - 3.5 * dt;
        for (let c = 0; c < 3; c++) { sv[i * 3 + c] = (sv[i * 3 + c] ?? 0) * (1 - 1.4 * dt); sp[i * 3 + c] = (sp[i * 3 + c] ?? 0) + (sv[i * 3 + c] ?? 0) * dt; }
        sc[i * 3] = 3 * k; sc[i * 3 + 1] = 1.7 * k; sc[i * 3 + 2] = 0.5 * k;
      }
      (sparkGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      (sparkGeo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
      for (let i = 0; i < FIREFLIES; i++) {
        const h = home[i]!, t = time * h.w + h.p;
        fp[i * 3] = h.x + Math.cos(t) * h.r;
        fp[i * 3 + 1] = h.y + Math.sin(t * 1.7) * 0.4;
        fp[i * 3 + 2] = h.z + Math.sin(t * 0.8) * h.r;
        const blink = i < liveFireflies ? Math.max(0, Math.sin(time * h.b + h.p * 3)) ** 3 : 0;
        fc[i * 3] = 1.6 * blink; fc[i * 3 + 1] = 2.0 * blink; fc[i * 3 + 2] = 0.6 * blink;
      }
      (ffGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      (ffGeo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
    },
    clear,
    setFireflies(count) { liveFireflies = Math.max(0, Math.min(FIREFLIES, count)); },
    dispose() { sparkGeo.dispose(); sparkMat.dispose(); ffGeo.dispose(); ffMat.dispose(); },
  };
}
