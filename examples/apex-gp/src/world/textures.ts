/**
 * Procedural textures and the shared materials of the circuit. In a browser the textures are drawn on
 * canvases (kit/rendering/stage); without a DOM (Node tests) small DataTextures stand in so the world
 * still builds. Every color map uses SRGBColorSpace.
 */
import * as THREE from 'three';
import { LIVERIES } from '../contracts.js';
import { createNoise } from '../kit/math/random/implementation.js';
import { canvasTexture, proceduralSurface, type SurfaceSample } from '../kit/rendering/stage/implementation.js';
import { fadeTextureWithDistance } from '../kit/world/world/implementation.js';

export const hasCanvas = (): boolean => typeof document !== 'undefined' && typeof document.createElement === 'function' && typeof ImageData !== 'undefined';

export interface SurfaceMaps { map: THREE.Texture; roughnessMap: THREE.Texture; normalMap: THREE.Texture; average: THREE.Color }

/** Color, roughness and normal maps from a tileable sample function. */
export function surface(size: number, sample: (x: number, y: number, u: number, v: number) => SurfaceSample, normalStrength = 2, anisotropy = 8): SurfaceMaps {
  if (hasCanvas()) return proceduralSurface({ size, sample, normalStrength, anisotropy });
  const n = 8, albedo = new Uint8Array(n * n * 4), rough = new Uint8Array(n * n * 4), normal = new Uint8Array(n * n * 4);
  let r = 0, g = 0, b = 0;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const s = sample(Math.floor((x * size) / n), Math.floor((y * size) / n), x / n, y / n), i = (y * n + x) * 4;
    albedo.set([s.r * 255, s.g * 255, s.b * 255, 255], i);
    rough.set([s.rough * 255, s.rough * 255, s.rough * 255, 255], i);
    normal.set([128, 128, 255, 255], i);
    r += s.r / (n * n); g += s.g / (n * n); b += s.b / (n * n);
  }
  const tex = (data: Uint8Array<ArrayBuffer>, srgb: boolean) => {
    const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  };
  return { map: tex(albedo, true), roughnessMap: tex(rough, false), normalMap: tex(normal, false), average: new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace) };
}

/** A canvas texture, or a 2x2 DataTexture of `fallback` (RGBA 0..255) without a DOM. */
export function drawTexture(width: number, height: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, fallback: readonly [number, number, number, number], { srgb = true, repeat = false, anisotropy = 8 } = {}): THREE.Texture {
  if (hasCanvas()) return canvasTexture(width, height, draw, { srgb, repeat, anisotropy });
  const data = new Uint8Array(16);
  for (let i = 0; i < 4; i++) data.set(fallback, i * 4);
  const t = new THREE.DataTexture(data, 2, 2, THREE.RGBAFormat);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

const noise = createNoise(4242);

function asphaltSample(x: number, y: number, u: number, v: number): SurfaceSample {
  const base = noise.fbm(u * 6, v * 6, 1, 4, 6);
  const fine = noise.value(u * 96, v * 96, 2, 96);
  const grit = noise.hash(x, y, 3);
  let g = 0.27 + base * 0.07 + (fine - 0.5) * 0.06;
  let rough = 0.86 - base * 0.08;
  if (grit > 0.94) { g += 0.18 * ((grit - 0.94) / 0.06); rough -= 0.25; } else if (grit < 0.06) g -= 0.06;
  return { h: fine * 0.5 + (grit > 0.94 ? 0.5 : 0) - (grit < 0.06 ? 0.3 : 0), r: g, g: g * 1.0, b: g * 1.05, rough };
}

function grassSample(x: number, y: number, u: number, v: number): SurfaceSample {
  const patch = noise.fbm(u * 4, v * 4, 11, 4, 4);
  const blade = noise.value(u * 128, v * 128, 12, 128);
  const speck = noise.hash(x, y, 13);
  const l = 0.78 + patch * 0.3 + (blade - 0.5) * 0.25 + (speck - 0.5) * 0.12;
  return { h: blade, r: 0.21 * l + patch * 0.05, g: 0.42 * l, b: 0.13 * l, rough: 0.95 };
}

function gravelSample(x: number, y: number, u: number, v: number): SurfaceSample {
  const stones = noise.value(u * 48, v * 48, 21, 48);
  const fine = noise.value(u * 160, v * 160, 22, 160);
  const tint = noise.hash(Math.floor(u * 48), Math.floor(v * 48), 23);
  const l = 0.55 + stones * 0.35 + (fine - 0.5) * 0.2 + (noise.hash(x, y, 24) - 0.5) * 0.1;
  return { h: stones * 0.7 + fine * 0.3, r: (0.72 + tint * 0.08) * l, g: (0.66 + tint * 0.05) * l, b: 0.55 * l, rough: 0.97 };
}

/** Fictional sponsors in the advertising atlas, one row each (8:1 cells). */
export const SPONSORS = [
  { name: 'APEX', bg: '#d81e2a', fg: '#ffffff', accent: '#111111' },
  { name: 'VELORA', bg: '#101010', fg: '#ffd200', accent: '#ffd200' },
  { name: 'HALO OIL', bg: '#0a7a3c', fg: '#ffe14a', accent: '#ffffff' },
  { name: 'DHX', bg: '#ffcc00', fg: '#d40511', accent: '#d40511' },
  { name: 'ROLEXA', bg: '#0b3d2c', fg: '#d8b45a', accent: '#d8b45a' },
  { name: 'ORBIT AIR', bg: '#0f2a6b', fg: '#ffffff', accent: '#4fc3ff' },
  { name: 'KESTREL', bg: '#f2f2f2', fg: '#1a1a1a', accent: '#e10600' },
  { name: 'VELOCE', bg: '#ff6a00', fg: '#ffffff', accent: '#1a1a1a' },
] as const;
export const ATLAS_ROWS = SPONSORS.length;

/** UV rectangle [u0, v0, u1, v1] of sponsor row `k` in the atlas. */
export function atlasCell(k: number): [number, number, number, number] {
  const r = ((k % ATLAS_ROWS) + ATLAS_ROWS) % ATLAS_ROWS, h = 1 / ATLAS_ROWS, pad = 0.004;
  return [0.004, 1 - (r + 1) * h + pad, 0.996, 1 - r * h - pad];
}

function drawAtlas(g: CanvasRenderingContext2D, w: number, h: number): void {
  const ch = h / ATLAS_ROWS;
  SPONSORS.forEach((sp, r) => {
    const y = r * ch;
    g.fillStyle = sp.bg;
    g.fillRect(0, y, w, ch);
    g.fillStyle = sp.accent;
    // speed chevrons on both ends
    for (let k = 0; k < 3; k++) {
      const x = 24 + k * 30;
      g.beginPath(); g.moveTo(x, y + 16); g.lineTo(x + 18, y + ch / 2); g.lineTo(x, y + ch - 16); g.lineTo(x + 10, y + ch - 16); g.lineTo(x + 28, y + ch / 2); g.lineTo(x + 10, y + 16); g.fill();
      const x2 = w - 52 - k * 30;
      g.beginPath(); g.moveTo(x2, y + 16); g.lineTo(x2 + 18, y + ch / 2); g.lineTo(x2, y + ch - 16); g.lineTo(x2 + 10, y + ch - 16); g.lineTo(x2 + 28, y + ch / 2); g.lineTo(x2 + 10, y + 16); g.fill();
    }
    g.fillRect(0, y, w, 6);
    g.fillRect(0, y + ch - 6, w, 6);
    g.fillStyle = sp.fg;
    let size = ch * 0.74;
    g.font = `italic 900 ${size}px "Arial Black", Impact, Arial, sans-serif`;
    const tw = g.measureText(sp.name).width, max = w * 0.68;
    if (tw > max) { size *= max / tw; g.font = `italic 900 ${size}px "Arial Black", Impact, Arial, sans-serif`; }
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(sp.name, w / 2, y + ch / 2 + 2);
  });
}

function drawTiming(g: CanvasRenderingContext2D, w: number, h: number): void {
  g.fillStyle = '#050608';
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#0b3d2c';
  g.fillRect(0, 0, w, 86);
  g.fillStyle = '#d8b45a';
  g.font = 'italic 900 58px "Arial Black", Impact, Arial, sans-serif';
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.fillText('ROLEXA', 28, 45);
  g.textAlign = 'right';
  g.font = 'bold 44px "Courier New", monospace';
  g.fillText('OFFICIAL TIMING', w - 28, 45);
  g.font = 'bold 40px "Courier New", monospace';
  LIVERIES.forEach((lv, i) => {
    const cx = i < 4 ? 0 : w / 2, yy = 100 + (i % 4) * 100 + 50;
    g.fillStyle = '#ffd200';
    g.textAlign = 'left';
    g.fillText(`${i + 1}`, cx + 30, yy);
    g.fillStyle = `#${lv.primary.toString(16).padStart(6, '0')}`;
    g.fillRect(cx + 74, yy - 22, 10, 44);
    g.fillStyle = '#ffffff';
    g.fillText(lv.name, cx + 100, yy);
    g.fillStyle = '#7fe08a';
    g.textAlign = 'right';
    g.fillText(i === 0 ? 'LEADER' : `+${(i * 0.734).toFixed(3)}`, cx + w / 2 - 30, yy);
  });
}

function drawFence(g: CanvasRenderingContext2D, w: number, h: number): void {
  g.clearRect(0, 0, w, h);
  g.strokeStyle = 'rgba(205,210,215,1)';
  g.lineWidth = 2.2;
  const step = w / 8;
  for (let k = -8; k <= 16; k++) {
    g.beginPath(); g.moveTo(k * step, 0); g.lineTo(k * step + h, h); g.stroke();
    g.beginPath(); g.moveTo(k * step, h); g.lineTo(k * step + h, 0); g.stroke();
  }
}

export interface WorldMaterials {
  ground: THREE.MeshStandardMaterial;
  road: THREE.MeshStandardMaterial;
  paint: THREE.MeshStandardMaterial;
  kerb: THREE.MeshStandardMaterial;
  gravel: THREE.MeshStandardMaterial;
  concrete: THREE.MeshStandardMaterial;
  metal: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
  ads: THREE.MeshStandardMaterial;
  fence: THREE.MeshStandardMaterial;
  tyre: THREE.MeshStandardMaterial;
  crowd: THREE.MeshStandardMaterial;
  flag: THREE.MeshStandardMaterial;
  tree: THREE.MeshStandardMaterial;
  timing: THREE.MeshStandardMaterial;
  /** Mean color of the grass map (linear), so terrain vertex colors can aim for a final color. */
  grassAverage: THREE.Color;
  /** Seconds, shared by the crowd and flag vertex animation. */
  time: { value: number };
}

/** Adds a time-driven vertex offset to a material (crowd bobbing, flag waving). */
function animate(m: THREE.MeshStandardMaterial, time: { value: number }, key: string, body: string, colorChunk?: string): void {
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = time;
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n${body}`);
    if (colorChunk) shader.vertexShader = shader.vertexShader.replace('#include <color_vertex>', colorChunk);
  };
  m.customProgramCacheKey = () => key;
}

export function createMaterials(anisotropy = 8): WorldMaterials {
  const time = { value: 0 };
  const asphalt = surface(512, asphaltSample, 2.5, anisotropy);
  const grass = surface(256, grassSample, 1.5, anisotropy);
  const gravel = surface(256, gravelSample, 3, anisotropy);
  const atlas = drawTexture(1024, 1024, drawAtlas, [200, 30, 40, 255], { anisotropy });
  const timing = drawTexture(1024, 512, drawTiming, [10, 10, 12, 255], { anisotropy });
  const fenceTex = drawTexture(128, 128, drawFence, [205, 210, 215, 140], { repeat: true, anisotropy });
  fenceTex.repeat.set(6, 1);

  const ground = fadeTextureWithDistance(new THREE.MeshStandardMaterial({
    map: grass.map, vertexColors: true, roughness: 1, metalness: 0,
    polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2,
  }), grass.average, 70, 420);
  ground.name = 'world-ground';

  const crowd = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
  animate(crowd, time, 'world-crowd', `
    float cph = instanceMatrix[3].x * 1.37 + instanceMatrix[3].z * 2.11;
    float cheer = step(0.8, fract(sin(cph) * 43758.5453));
    transformed.y += cheer * max(0.0, sin(uTime * 7.0 + cph)) * 0.14;`, `
    #if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
      vColor = vec3( 1.0 );
    #endif
    #ifdef USE_COLOR
      vColor = color.rgb;
    #endif
    #ifdef USE_INSTANCING_COLOR
      vColor = mix( vColor, instanceColor.rgb, step( 0.98, color.r * color.g * color.b ) );
    #endif`);

  const flag = new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide });
  animate(flag, time, 'world-flag', `
    float fw = clamp( position.x / 1.8, 0.0, 1.0 );
    float fph = uTime * 4.2 - position.x * 2.4 + instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
    transformed.z += sin( fph ) * 0.18 * fw;
    transformed.y -= fw * fw * 0.06;`);

  const mats: WorldMaterials = {
    ground,
    road: new THREE.MeshStandardMaterial({ map: asphalt.map, roughnessMap: asphalt.roughnessMap, normalMap: asphalt.normalMap, normalScale: new THREE.Vector2(0.6, 0.6), vertexColors: true, roughness: 1, metalness: 0 }),
    paint: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    kerb: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, normalMap: asphalt.normalMap, normalScale: new THREE.Vector2(0.25, 0.25), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }),
    gravel: new THREE.MeshStandardMaterial({ map: gravel.map, normalMap: gravel.normalMap, roughnessMap: gravel.roughnessMap, vertexColors: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }),
    concrete: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0 }),
    metal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.55 }),
    glass: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.85 }),
    ads: new THREE.MeshStandardMaterial({ map: atlas, emissiveMap: atlas, emissive: new THREE.Color(0.22, 0.22, 0.22), roughness: 0.45 }),
    fence: new THREE.MeshStandardMaterial({ map: fenceTex, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.4, metalness: 0.6 }),
    tyre: new THREE.MeshStandardMaterial({ roughness: 0.88 }),
    crowd,
    flag,
    tree: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true }),
    grassAverage: grass.average.clone(),
    timing: new THREE.MeshStandardMaterial({ map: timing, emissiveMap: timing, emissive: new THREE.Color(1, 1, 1), emissiveIntensity: 0.9, roughness: 0.35 }),
    time,
  };
  for (const [k, m] of Object.entries(mats)) if (m instanceof THREE.Material && !m.name) m.name = `world-${k}`;
  return mats;
}
