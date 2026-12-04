import * as THREE from 'three';
import type { CarState } from '../contracts.js';
import { RingBuffer } from '../kit/core/pool/implementation.js';
import { createRng } from '../kit/math/random/implementation.js';
import { PALETTE } from './look.js';

/**
 * Racing effects in three draw calls, all preallocated and capped:
 * - `fx-puffs`: tire smoke (grey-white) and grass dust (brown-green) as soft camera-facing quads, one instanced mesh,
 *   normal blending, lumpy edge drawn in the shader (no texture asset).
 * - `fx-sparks`: additive HDR streaks stretched along velocity, bounce once off the ground; bright enough to bloom.
 * - `fx-skids`: rubber strips on the road written round-robin into a fixed 2000-quad buffer; the oldest fade out.
 * `update` allocates nothing: structure-of-arrays state in typed arrays, swap-remove for dead particles, and
 * partial GPU uploads (`addUpdateRange`).
 */
export interface Effects {
  update(cars: readonly CarState[], dt: number, camera: THREE.Camera): void;
  dispose(): void;
}

export const MAX_PUFFS = 1024;
export const MAX_SPARKS = 384;
export const MAX_SKID_SEGMENTS = 2000;
/** Cars beyond this index are ignored by the effects. */
export const MAX_EFFECT_CARS = 32;
export const EFFECT_NAMES = { puffs: 'fx-puffs', sparks: 'fx-sparks', skids: 'fx-skids' } as const;

const REAR_X = 0.78, REAR_Y = 0.34, REAR_Z = -1.75;
const SKID_HALF_WIDTH = 0.19, SKID_STEP = 0.45, SKID_BREAK = 12, SKID_Y = 0.02;
/** No smoke, dust or sparks are spawned for cars this far from the camera (m). Skid marks still are. */
const EMIT_RANGE = 400;
/** A wheel that moved farther than this in one frame was teleported (reset): no trail across the gap. */
const TELEPORT_DIST = 15;

// --- shaders -------------------------------------------------------------------------------------------------

const PUFF_VERTEX = /* glsl */ `
attribute vec4 iPos;   // xyz center, w size (m)
attribute vec4 iCol;   // linear rgb, alpha
attribute vec2 iMisc;  // rotation, seed
varying vec4 vCol; varying vec2 vUv; varying float vSeed;
#include <fog_pars_vertex>
void main(){
  vec4 mvPosition = modelViewMatrix * vec4(iPos.xyz, 1.0);
  float c = cos(iMisc.x), s = sin(iMisc.x);
  mvPosition.xy += vec2(c * position.x - s * position.y, s * position.x + c * position.y) * iPos.w;
  gl_Position = projectionMatrix * mvPosition;
  vUv = position.xy; vSeed = iMisc.y;
  // Fade puffs that reach the camera, so cockpit view never gets a screen-filling quad edge.
  vCol = vec4(iCol.rgb, iCol.a * smoothstep(0.4, 2.5, -mvPosition.z));
  #include <fog_vertex>
}`;

const PUFF_FRAGMENT = /* glsl */ `
varying vec4 vCol; varying vec2 vUv; varying float vSeed;
#include <fog_pars_fragment>
void main(){
  float r = length(vUv) * 2.0;
  float a = atan(vUv.y, vUv.x);
  float lump = 0.1 * sin(a * 3.0 + vSeed * 6.283) + 0.07 * sin(a * 5.0 + vSeed * 17.0) + 0.04 * sin(a * 9.0 - vSeed * 29.0);
  float m = 1.0 - smoothstep(0.2, 1.0, r + lump);
  if (m <= 0.0) discard;
  float shade = 0.84 + 0.22 * (vUv.y + 0.5);
  gl_FragColor = vec4(vCol.rgb * shade, vCol.a * m * m);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

const SPARK_VERTEX = /* glsl */ `
attribute vec3 iHead; attribute vec3 iTail;
attribute vec4 iCol; // linear HDR rgb, width (m)
varying vec3 vCol; varying vec2 vUv;
void main(){
  vec4 a = modelViewMatrix * vec4(iHead, 1.0);
  vec4 b = modelViewMatrix * vec4(iTail, 1.0);
  vec4 p = mix(a, b, position.y);
  vec2 dir = b.xy - a.xy; float len = length(dir);
  dir = len > 1e-5 ? dir / len : vec2(0.0, 1.0);
  // At least about one pixel wide at 1080p and fov 65, so distant sparks do not flicker.
  float w = max(iCol.w, -p.z * 0.0012);
  p.xy += vec2(-dir.y, dir.x) * position.x * w;
  gl_Position = projectionMatrix * p;
  vUv = position.xy;
  vCol = iCol.rgb * (1.0 - smoothstep(150.0, 400.0, -a.z));
}`;

const SPARK_FRAGMENT = /* glsl */ `
varying vec3 vCol; varying vec2 vUv;
void main(){
  float across = 1.0 - abs(vUv.x * 2.0);
  float along = mix(1.0, 0.15, vUv.y);
  gl_FragColor = vec4(vCol * along, across * across);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const SKID_VERTEX = /* glsl */ `
attribute vec3 aInfo; // alpha, write sequence, side 0..1
uniform float uHead, uCap;
varying float vAlpha, vSide;
#include <fog_pars_vertex>
void main(){
  float age = uHead - aInfo.y;
  vAlpha = aInfo.x * (1.0 - smoothstep(uCap * 0.7, uCap, age));
  vSide = aInfo.z;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const SKID_FRAGMENT = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha, vSide;
#include <fog_pars_fragment>
void main(){
  float edge = smoothstep(0.0, 0.2, vSide) * smoothstep(1.0, 0.8, vSide);
  float tread = 0.82 + 0.18 * sin(vSide * 44.0);
  gl_FragColor = vec4(uColor, vAlpha * edge * tread);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

// --- helpers -------------------------------------------------------------------------------------------------

function dynamicAttr(count: number, itemSize: number): THREE.InstancedBufferAttribute {
  const a = new THREE.InstancedBufferAttribute(new Float32Array(count * itemSize), itemSize);
  a.setUsage(THREE.DynamicDrawUsage);
  return a;
}

/** One quad (two triangles) for instancing; `y0..y1` is the along axis. */
function quadGeometry(y0: number, y1: number): THREE.InstancedBufferGeometry {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, y0, 0, 0.5, y0, 0, 0.5, y1, 0, -0.5, y1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.instanceCount = 0;
  return g;
}

function upload(attr: THREE.BufferAttribute, count: number): void {
  attr.clearUpdateRanges();
  attr.addUpdateRange(0, count * attr.itemSize);
  attr.needsUpdate = true;
}

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

// --- effects -------------------------------------------------------------------------------------------------

export function createEffects(scene: THREE.Scene, seed = 0xf1): Effects {
  const rng = createRng(seed);
  const rand = rng.next;
  const range = (a: number, b: number): number => a + (b - a) * rand();

  const smoke = new THREE.Color(PALETTE.tireSmoke).multiplyScalar(1.05);
  const dustA = new THREE.Color(PALETTE.dustA), dustB = new THREE.Color(PALETTE.dustB);
  const hot = new THREE.Color(PALETTE.sparkHot), cool = new THREE.Color(PALETTE.sparkCool);

  // Puffs (smoke + dust) ------------------------------------------------------------------------------------
  const pPos = new Float32Array(MAX_PUFFS * 3), pVel = new Float32Array(MAX_PUFFS * 3), pCol = new Float32Array(MAX_PUFFS * 3);
  const pAge = new Float32Array(MAX_PUFFS), pLife = new Float32Array(MAX_PUFFS), pS0 = new Float32Array(MAX_PUFFS);
  const pS1 = new Float32Array(MAX_PUFFS), pA = new Float32Array(MAX_PUFFS), pRot = new Float32Array(MAX_PUFFS);
  const pSpin = new Float32Array(MAX_PUFFS), pSeed = new Float32Array(MAX_PUFFS), pLift = new Float32Array(MAX_PUFFS);
  let puffs = 0;

  const puffGeo = quadGeometry(-0.5, 0.5);
  const iPos = dynamicAttr(MAX_PUFFS, 4), iCol = dynamicAttr(MAX_PUFFS, 4), iMisc = dynamicAttr(MAX_PUFFS, 2);
  puffGeo.setAttribute('iPos', iPos);
  puffGeo.setAttribute('iCol', iCol);
  puffGeo.setAttribute('iMisc', iMisc);
  const puffMat = new THREE.ShaderMaterial({
    name: 'fx-puffs', vertexShader: PUFF_VERTEX, fragmentShader: PUFF_FRAGMENT,
    uniforms: THREE.UniformsUtils.clone(THREE.UniformsLib.fog), fog: true,
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
  });
  const puffMesh = new THREE.Mesh(puffGeo, puffMat);

  function spawnPuff(x: number, y: number, z: number, vx: number, vy: number, vz: number,
    life: number, s0: number, s1: number, r: number, g: number, b: number, alpha: number, lift: number): void {
    if (puffs >= MAX_PUFFS) return;
    const i = puffs++, j = i * 3;
    pPos[j] = x; pPos[j + 1] = y; pPos[j + 2] = z;
    pVel[j] = vx; pVel[j + 1] = vy; pVel[j + 2] = vz;
    pCol[j] = r; pCol[j + 1] = g; pCol[j + 2] = b;
    pAge[i] = 0; pLife[i] = life; pS0[i] = s0; pS1[i] = s1; pA[i] = alpha; pLift[i] = lift;
    pRot[i] = rand() * Math.PI * 2; pSpin[i] = range(-0.6, 0.6); pSeed[i] = rand();
  }

  function movePuff(dst: number, src: number): void {
    const d = dst * 3, s = src * 3;
    for (let k = 0; k < 3; k++) { pPos[d + k] = pPos[s + k]; pVel[d + k] = pVel[s + k]; pCol[d + k] = pCol[s + k]; }
    pAge[dst] = pAge[src]; pLife[dst] = pLife[src]; pS0[dst] = pS0[src]; pS1[dst] = pS1[src]; pA[dst] = pA[src];
    pRot[dst] = pRot[src]; pSpin[dst] = pSpin[src]; pSeed[dst] = pSeed[src]; pLift[dst] = pLift[src];
  }

  function stepPuffs(dt: number): void {
    const drag = Math.exp(-1.7 * dt);
    const ip = iPos.array as Float32Array, ic = iCol.array as Float32Array, im = iMisc.array as Float32Array;
    for (let i = 0; i < puffs;) {
      const age = pAge[i] + dt;
      if (age >= pLife[i]) { movePuff(i, --puffs); continue; }
      pAge[i] = age;
      const j = i * 3;
      pVel[j] *= drag; pVel[j + 1] = pVel[j + 1] * drag + pLift[i] * dt; pVel[j + 2] *= drag;
      pPos[j] += pVel[j] * dt; pPos[j + 1] = Math.max(0.05, pPos[j + 1] + pVel[j + 1] * dt); pPos[j + 2] += pVel[j + 2] * dt;
      pRot[i] += pSpin[i] * dt;
      const t = age / pLife[i], grow = 1 - (1 - t) * (1 - t), fade = Math.pow(1 - t, 1.5) * Math.min(1, t * 10);
      const k4 = i * 4, k2 = i * 2;
      ip[k4] = pPos[j]; ip[k4 + 1] = pPos[j + 1]; ip[k4 + 2] = pPos[j + 2]; ip[k4 + 3] = pS0[i] + (pS1[i] - pS0[i]) * grow;
      ic[k4] = pCol[j]; ic[k4 + 1] = pCol[j + 1]; ic[k4 + 2] = pCol[j + 2]; ic[k4 + 3] = pA[i] * fade;
      im[k2] = pRot[i]; im[k2 + 1] = pSeed[i];
      i++;
    }
    puffGeo.instanceCount = puffs;
    puffMesh.visible = puffs > 0;
    if (puffs > 0) { upload(iPos, puffs); upload(iCol, puffs); upload(iMisc, puffs); }
  }

  // Sparks --------------------------------------------------------------------------------------------------
  const sPos = new Float32Array(MAX_SPARKS * 3), sVel = new Float32Array(MAX_SPARKS * 3);
  const sAge = new Float32Array(MAX_SPARKS), sLife = new Float32Array(MAX_SPARKS);
  let sparks = 0;
  const sparkGeo = quadGeometry(0, 1);
  const iHead = dynamicAttr(MAX_SPARKS, 3), iTail = dynamicAttr(MAX_SPARKS, 3), iSCol = dynamicAttr(MAX_SPARKS, 4);
  sparkGeo.setAttribute('iHead', iHead);
  sparkGeo.setAttribute('iTail', iTail);
  sparkGeo.setAttribute('iCol', iSCol);
  const sparkMat = new THREE.ShaderMaterial({
    name: 'fx-sparks', vertexShader: SPARK_VERTEX, fragmentShader: SPARK_FRAGMENT,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  });
  const sparkMesh = new THREE.Mesh(sparkGeo, sparkMat);

  function spawnSpark(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number): void {
    if (sparks >= MAX_SPARKS) return;
    const i = sparks++, j = i * 3;
    sPos[j] = x; sPos[j + 1] = y; sPos[j + 2] = z;
    sVel[j] = vx; sVel[j + 1] = vy; sVel[j + 2] = vz;
    sAge[i] = 0; sLife[i] = life;
  }

  function stepSparks(dt: number): void {
    const drag = Math.exp(-0.9 * dt);
    const h = iHead.array as Float32Array, tl = iTail.array as Float32Array, c = iSCol.array as Float32Array;
    for (let i = 0; i < sparks;) {
      const age = sAge[i] + dt, j = i * 3;
      if (age >= sLife[i]) {
        const s = --sparks * 3;
        sPos[j] = sPos[s]; sPos[j + 1] = sPos[s + 1]; sPos[j + 2] = sPos[s + 2];
        sVel[j] = sVel[s]; sVel[j + 1] = sVel[s + 1]; sVel[j + 2] = sVel[s + 2];
        sAge[i] = sAge[sparks]; sLife[i] = sLife[sparks];
        continue;
      }
      sAge[i] = age;
      sVel[j] *= drag; sVel[j + 1] = sVel[j + 1] * drag - 9.8 * dt; sVel[j + 2] *= drag;
      sPos[j] += sVel[j] * dt; sPos[j + 1] += sVel[j + 1] * dt; sPos[j + 2] += sVel[j + 2] * dt;
      if (sPos[j + 1] < 0.01) { sPos[j + 1] = 0.01; sVel[j + 1] *= -0.35; sVel[j] *= 0.6; sVel[j + 2] *= 0.6; }
      const t = age / sLife[i], glow = 7 * (1 - t) + 0.6, k4 = i * 4;
      h[j] = sPos[j]; h[j + 1] = sPos[j + 1]; h[j + 2] = sPos[j + 2];
      tl[j] = sPos[j] - sVel[j] * 0.03; tl[j + 1] = sPos[j + 1] - sVel[j + 1] * 0.03; tl[j + 2] = sPos[j + 2] - sVel[j + 2] * 0.03;
      c[k4] = (hot.r + (cool.r - hot.r) * t) * glow;
      c[k4 + 1] = (hot.g + (cool.g - hot.g) * t) * glow;
      c[k4 + 2] = (hot.b + (cool.b - hot.b) * t) * glow;
      c[k4 + 3] = 0.03;
      i++;
    }
    sparkGeo.instanceCount = sparks;
    sparkMesh.visible = sparks > 0;
    if (sparks > 0) { upload(iHead, sparks); upload(iTail, sparks); upload(iSCol, sparks); }
  }

  // Skid marks ----------------------------------------------------------------------------------------------
  const skidGeo = new THREE.BufferGeometry();
  const skidPos = new THREE.BufferAttribute(new Float32Array(MAX_SKID_SEGMENTS * 12), 3).setUsage(THREE.DynamicDrawUsage);
  const skidInfo = new THREE.BufferAttribute(new Float32Array(MAX_SKID_SEGMENTS * 12), 3).setUsage(THREE.DynamicDrawUsage);
  const skidIndex = new Uint16Array(MAX_SKID_SEGMENTS * 6);
  for (let s = 0; s < MAX_SKID_SEGMENTS; s++) {
    const v = s * 4, k = s * 6;
    skidIndex[k] = v; skidIndex[k + 1] = v + 2; skidIndex[k + 2] = v + 1;
    skidIndex[k + 3] = v + 1; skidIndex[k + 4] = v + 2; skidIndex[k + 5] = v + 3;
  }
  skidGeo.setAttribute('position', skidPos);
  skidGeo.setAttribute('aInfo', skidInfo);
  skidGeo.setIndex(new THREE.BufferAttribute(skidIndex, 1));
  const skidHead: THREE.IUniform<number> = { value: 0 };
  const skidMat = new THREE.ShaderMaterial({
    name: 'fx-skids', vertexShader: SKID_VERTEX, fragmentShader: SKID_FRAGMENT,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      uColor: { value: new THREE.Color(PALETTE.skid) }, uCap: { value: MAX_SKID_SEGMENTS },
    }]),
    fog: true, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
  });
  skidMat.uniforms.uHead = skidHead;
  const skidMesh = new THREE.Mesh(skidGeo, skidMat);
  /** Slot cursor: `next()` returns the slot to overwrite, oldest first once full. */
  const skidRing = new RingBuffer<number>(MAX_SKID_SEGMENTS, (i) => i);
  let dirtyFirst = 0, dirtyCount = 0;

  // Per rear wheel (car index * 2 + side) state.
  const W = MAX_EFFECT_CARS * 2;
  const prevX = new Float32Array(W), prevZ = new Float32Array(W), havePrev = new Uint8Array(W);
  const smokeAcc = new Float32Array(W), dustAcc = new Float32Array(W);
  const skidOn = new Uint8Array(W), hasEdge = new Uint8Array(W);
  const markX = new Float32Array(W), markZ = new Float32Array(W), markA = new Float32Array(W);
  const edgeLX = new Float32Array(W), edgeLZ = new Float32Array(W), edgeRX = new Float32Array(W), edgeRZ = new Float32Array(W);
  const lastImpact = new Float32Array(MAX_EFFECT_CARS);

  function writeSkidVertex(base: number, v: number, x: number, z: number, alpha: number, seq: number, side: number): void {
    const p = skidPos.array as Float32Array, inf = skidInfo.array as Float32Array, o = base + v * 3;
    p[o] = x; p[o + 1] = SKID_Y; p[o + 2] = z;
    inf[o] = alpha; inf[o + 1] = seq; inf[o + 2] = side;
  }

  function skidStep(k: number, x: number, z: number, strength: number): void {
    if (!skidOn[k]) { skidOn[k] = 1; hasEdge[k] = 0; markX[k] = x; markZ[k] = z; markA[k] = strength; return; }
    const dx = x - markX[k], dz = z - markZ[k], d2 = dx * dx + dz * dz;
    if (d2 < SKID_STEP * SKID_STEP) return;
    const d = Math.sqrt(d2);
    if (d > SKID_BREAK) { hasEdge[k] = 0; markX[k] = x; markZ[k] = z; return; }
    const ux = (dz / d) * SKID_HALF_WIDTH, uz = (-dx / d) * SKID_HALF_WIDTH;
    let sLX: number, sLZ: number, sRX: number, sRZ: number;
    if (hasEdge[k]) { sLX = edgeLX[k]; sLZ = edgeLZ[k]; sRX = edgeRX[k]; sRZ = edgeRZ[k]; }
    else { sLX = markX[k] + ux; sLZ = markZ[k] + uz; sRX = markX[k] - ux; sRZ = markZ[k] - uz; }
    const eLX = x + ux, eLZ = z + uz, eRX = x - ux, eRZ = z - uz;
    const seq = skidRing.written, slot = skidRing.next(), base = slot * 12;
    writeSkidVertex(base, 0, sLX, sLZ, markA[k], seq, 0);
    writeSkidVertex(base, 1, sRX, sRZ, markA[k], seq, 1);
    writeSkidVertex(base, 2, eLX, eLZ, strength, seq, 0);
    writeSkidVertex(base, 3, eRX, eRZ, strength, seq, 1);
    if (dirtyCount === 0) dirtyFirst = slot;
    dirtyCount++;
    edgeLX[k] = eLX; edgeLZ[k] = eLZ; edgeRX[k] = eRX; edgeRZ[k] = eRZ; hasEdge[k] = 1;
    markX[k] = x; markZ[k] = z; markA[k] = strength;
  }

  /** Uploads only the slots written this frame (two ranges when the ring wrapped). */
  function flushSkidAttr(attr: THREE.BufferAttribute, n: number): void {
    const end = dirtyFirst + n;
    attr.clearUpdateRanges();
    if (n === MAX_SKID_SEGMENTS) attr.addUpdateRange(0, MAX_SKID_SEGMENTS * 12);
    else if (end <= MAX_SKID_SEGMENTS) attr.addUpdateRange(dirtyFirst * 12, n * 12);
    else { attr.addUpdateRange(dirtyFirst * 12, (MAX_SKID_SEGMENTS - dirtyFirst) * 12); attr.addUpdateRange(0, (end - MAX_SKID_SEGMENTS) * 12); }
    attr.needsUpdate = true;
  }

  function flushSkids(): void {
    skidHead.value = skidRing.written;
    if (dirtyCount === 0) return;
    const n = Math.min(dirtyCount, MAX_SKID_SEGMENTS);
    flushSkidAttr(skidPos, n);
    flushSkidAttr(skidInfo, n);
    dirtyCount = 0;
  }

  // Scene ---------------------------------------------------------------------------------------------------
  const meshes = [skidMesh, puffMesh, sparkMesh] as const;
  puffMesh.name = EFFECT_NAMES.puffs; sparkMesh.name = EFFECT_NAMES.sparks; skidMesh.name = EFFECT_NAMES.skids;
  skidMesh.renderOrder = 1; puffMesh.renderOrder = 2; sparkMesh.renderOrder = 3;
  for (const m of meshes) {
    m.frustumCulled = false; // contents move anywhere on the track; bounds would need recomputing every frame
    m.castShadow = false;
    m.receiveShadow = false;
    m.matrixAutoUpdate = false;
    scene.add(m);
  }
  puffMesh.visible = false; sparkMesh.visible = false;

  function emitCar(i: number, c: CarState, dt: number, camX: number, camZ: number): void {
    const sinH = Math.sin(c.heading), cosH = Math.cos(c.heading);
    const speed = Math.abs(c.speed);
    const cdx = c.x - camX, cdz = c.z - camZ;
    const near = cdx * cdx + cdz * cdz < EMIT_RANGE * EMIT_RANGE;
    const grass = c.surface === 'grass';

    let smokeI = c.slip > 3 ? clamp01((c.slip - 3) / 6) : 0;
    if (c.brake > 0.8 && speed > 20) smokeI = Math.max(smokeI, 0.3);
    const skid = c.slip > 4 && !grass;
    const skidAlpha = 0.25 + 0.45 * clamp01((c.slip - 4) / 8);

    for (let w = 0; w < 2; w++) {
      const k = i * 2 + w, lx = w === 0 ? REAR_X : -REAR_X;
      const wx = c.x + sinH * REAR_Z + cosH * lx, wz = c.z + cosH * REAR_Z - sinH * lx;
      let px = prevX[k], pz = prevZ[k];
      const jump = !havePrev[k] || (wx - px) * (wx - px) + (wz - pz) * (wz - pz) > TELEPORT_DIST * TELEPORT_DIST;
      if (jump) { px = wx; pz = wz; skidOn[k] = 0; }

      if (near && smokeI > 0 && !grass) {
        smokeAcc[k] += (22 + 70 * smokeI) * dt;
        while (smokeAcc[k] >= 1) {
          smokeAcc[k] -= 1;
          const f = rand();
          spawnPuff(px + (wx - px) * f, range(0.12, REAR_Y), pz + (wz - pz) * f,
            c.vx * 0.12 + range(-0.8, 0.8), range(0.4, 1.3), c.vz * 0.12 + range(-0.8, 0.8),
            range(1.3, 2.5) * (0.7 + 0.5 * smokeI), range(0.5, 0.8), range(3.2, 5.0),
            smoke.r, smoke.g, smoke.b, 0.32 + 0.38 * smokeI, 0.35);
        }
      } else smokeAcc[k] = 0;

      if (near && grass && speed > 8) {
        dustAcc[k] += (10 + speed * 0.7) * dt;
        while (dustAcc[k] >= 1) {
          dustAcc[k] -= 1;
          const f = rand(), mix = rand();
          spawnPuff(px + (wx - px) * f, range(0.1, 0.4), pz + (wz - pz) * f,
            c.vx * 0.35 + range(-1.2, 1.2), range(1.2, 3.0), c.vz * 0.35 + range(-1.2, 1.2),
            range(1.4, 2.8), range(0.6, 1.0), range(3.5, 5.5),
            dustA.r + (dustB.r - dustA.r) * mix, dustA.g + (dustB.g - dustA.g) * mix, dustA.b + (dustB.b - dustA.b) * mix,
            0.5, -0.5);
        }
      } else dustAcc[k] = 0;

      if (skid) skidStep(k, wx, wz, skidAlpha);
      else skidOn[k] = 0;

      prevX[k] = wx; prevZ[k] = wz; havePrev[k] = 1;
    }

    if (!near) { lastImpact[i] = c.impact; return; }

    // Floor sparks: the plank grounding on kerbs at speed.
    if (c.surface === 'kerb' && speed > 50 && rand() < dt * 8) {
      const n = 3 + Math.floor(rand() * 4);
      for (let s = 0; s < n; s++) {
        const lz = range(-1.2, 1.4), lx = range(-0.6, 0.6);
        spawnSpark(c.x + sinH * lz + cosH * lx, 0.03, c.z + cosH * lz - sinH * lx,
          c.vx * 0.7 + range(-3, 3), range(0.8, 3.0), c.vz * 0.7 + range(-3, 3), range(0.25, 0.6));
      }
    }

    // Contact sparks: once per new impact value, so a scrape along a barrier keeps throwing them.
    if (c.impact > 3 && c.impact !== lastImpact[i]) {
      const n = Math.min(48, 8 + Math.floor(c.impact * 1.5));
      const side = rand() < 0.5 ? 1 : -1;
      for (let s = 0; s < n; s++) {
        const lz = range(-2.6, 2.6), lx = side * range(0.7, 1.0);
        const a = rand() * Math.PI * 2, sp = range(3, 4 + c.impact * 0.6);
        spawnSpark(c.x + sinH * lz + cosH * lx, range(0.15, 0.6), c.z + cosH * lz - sinH * lx,
          c.vx * 0.5 + Math.cos(a) * sp, range(1.5, 5.5), c.vz * 0.5 + Math.sin(a) * sp, range(0.35, 0.8));
      }
    }
    lastImpact[i] = c.impact;
  }

  return {
    update(cars, dt, camera) {
      const step = Math.min(dt, 0.1);
      if (!(step > 0)) return;
      const e = camera.matrixWorld.elements, camX = e[12], camZ = e[14];
      const n = Math.min(cars.length, MAX_EFFECT_CARS);
      for (let i = 0; i < n; i++) {
        const c = cars[i];
        if (c) emitCar(i, c, step, camX, camZ);
      }
      stepPuffs(step);
      stepSparks(step);
      flushSkids();
    },
    dispose() {
      for (const m of meshes) {
        scene.remove(m);
        m.geometry.dispose();
        m.material.dispose();
      }
      puffs = 0; sparks = 0;
    },
  };
}
