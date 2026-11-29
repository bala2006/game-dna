import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { BARRIER_OFFSET } from '../core/constants';
import { rngFor, smoothstep } from '../core/rng';
import type { Terrain } from '../core/terrain';
import type { Track } from '../core/track';
import {
  asphaltTexture,
  bannerTexture,
  barkTexture,
  barrierTexture,
  checkerTexture,
  grassTexture,
  ROAD_TEX_LENGTH,
} from './textures';

export interface Palette {
  skyTop: THREE.Color;
  skyHorizon: THREE.Color;
  fog: THREE.Color;
  sunDir: THREE.Vector3;
  sunColor: THREE.Color;
  grassA: THREE.Color;
  grassB: THREE.Color;
  dirt: THREE.Color;
  rock: THREE.Color;
}

export interface World {
  group: THREE.Group;
  palette: Palette;
  dispose(): void;
}

export function makePalette(seed: string): Palette {
  const rng = rngFor(seed, 'palette');
  const sunElev = THREE.MathUtils.degToRad(22 + rng() * 35);
  const sunAz = rng() * Math.PI * 2;
  const warm = rng();
  const grassHue = 0.22 + rng() * 0.08 - warm * 0.04;
  return {
    skyTop: new THREE.Color().setHSL(0.58 + rng() * 0.04, 0.6, 0.42),
    skyHorizon: new THREE.Color().setHSL(0.56 - warm * 0.04, 0.35, 0.8),
    fog: new THREE.Color().setHSL(0.56 - warm * 0.04, 0.28, 0.76),
    sunDir: new THREE.Vector3(Math.cos(sunAz) * Math.cos(sunElev), Math.sin(sunElev), Math.sin(sunAz) * Math.cos(sunElev)),
    sunColor: new THREE.Color().setHSL(0.1, 0.5 + warm * 0.3, 0.92),
    grassA: new THREE.Color().setHSL(grassHue, 0.45, 0.3),
    grassB: new THREE.Color().setHSL(grassHue + 0.04, 0.38, 0.24),
    dirt: new THREE.Color(0x7a6a52),
    rock: new THREE.Color(0x77736c),
  };
}

function skyDome(p: Palette): THREE.Mesh {
  const geo = new THREE.SphereGeometry(2200, 32, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      top: { value: p.skyTop.clone() },
      horizon: { value: p.skyHorizon.clone() },
      sunDir: { value: p.sunDir.clone() },
      sunColor: { value: p.sunColor.clone() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 top; uniform vec3 horizon; uniform vec3 sunDir; uniform vec3 sunColor;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y, 0.0, 1.0);
        vec3 col = mix(horizon, top, pow(h, 0.55));
        float sd = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
        col += sunColor * (pow(sd, 900.0) * 1.6 + pow(sd, 12.0) * 0.25);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const m = new THREE.Mesh(geo, mat);
  m.frustumCulled = false;
  m.renderOrder = -1;
  m.name = 'sky';
  return m;
}

function terrainMesh(terrain: Terrain, p: Palette, seed: string, anisotropy: number): THREE.Mesh {
  const b = terrain.bounds;
  const size = Math.max(b.maxX - b.minX, b.maxZ - b.minZ);
  const cx = (b.minX + b.maxX) / 2;
  const cz = (b.minZ + b.maxZ) / 2;
  const segs = Math.min(230, Math.ceil(size / 6));
  const geo = new THREE.PlaneGeometry(size, size, segs, segs);
  geo.rotateX(-Math.PI / 2);
  geo.translate(cx, 0, cz);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const dists = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const s = terrain.sample(pos.getX(i), pos.getZ(i));
    pos.setY(i, s.h);
    dists[i] = s.d;
  }
  geo.computeVertexNormals();
  const nrm = geo.attributes.normal as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  const rng = rngFor(seed, 'terrain-colour');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const mixG = terrain.forest(x * 2.3, z * 2.3);
    c.copy(p.grassA).lerp(p.grassB, smoothstep(0.35, 0.65, mixG));
    const slope = 1 - nrm.getY(i);
    c.lerp(p.rock, smoothstep(0.18, 0.4, slope));
    c.lerp(p.dirt, 1 - smoothstep(BARRIER_OFFSET + 1, BARRIER_OFFSET + 7, dists[i]));
    const j = 0.94 + rng() * 0.08;
    colors[i * 3] = c.r * j;
    colors[i * 3 + 1] = c.g * j;
    colors[i * 3 + 2] = c.b * j;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const map = grassTexture(seed, anisotropy);
  map.repeat.set(size / 9, size / 9);
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, map });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'terrain';
  return mesh;
}

/** Vertex frames along the loop (averaged tangents), n + 1 rows so the UVs can wrap. */
interface Frame {
  x: number;
  z: number;
  y: number;
  rx: number;
  rz: number;
  s: number;
}

function frames(track: Track): Frame[] {
  const out: Frame[] = [];
  const n = track.n;
  for (let k = 0; k <= n; k++) {
    const i = k % n;
    const prev = (i - 1 + n) % n;
    let tx = track.tx[prev] + track.tx[i];
    let tz = track.tz[prev] + track.tz[i];
    const l = Math.hypot(tx, tz);
    tx /= l;
    tz /= l;
    out.push({ x: track.px[i], z: track.pz[i], y: track.py[i], rx: -tz, rz: tx, s: k === n ? track.length : track.s[i] });
  }
  return out;
}

function roadMesh(track: Track, seed: string, anisotropy: number): THREE.Mesh {
  const f = frames(track);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let k = 0; k < f.length; k++) {
    const r = f[k];
    // Left edge (u = 0) then right edge (u = 1).
    positions.push(r.x - r.rx * BARRIER_OFFSET, r.y + 0.02, r.z - r.rz * BARRIER_OFFSET);
    positions.push(r.x + r.rx * BARRIER_OFFSET, r.y + 0.02, r.z + r.rz * BARRIER_OFFSET);
    uvs.push(0, r.s / ROAD_TEX_LENGTH, 1, r.s / ROAD_TEX_LENGTH);
    if (k < f.length - 1) {
      const a = k * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  // Make sure the road faces up whatever the winding direction of the loop.
  const ny = (geo.attributes.normal as THREE.BufferAttribute).getY(0);
  if (ny < 0) {
    const idx = geo.index as THREE.BufferAttribute;
    for (let i = 0; i < idx.count; i += 3) {
      const t = idx.getX(i + 1);
      idx.setX(i + 1, idx.getX(i + 2));
      idx.setX(i + 2, t);
    }
    geo.computeVertexNormals();
  }
  const mat = new THREE.MeshStandardMaterial({
    map: asphaltTexture(seed, anisotropy),
    roughness: 0.92,
    metalness: 0,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const m = new THREE.Mesh(geo, mat);
  m.receiveShadow = true;
  m.name = 'road';
  return m;
}

function barrierMesh(track: Track, anisotropy: number): THREE.Mesh {
  const f = frames(track);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const off = BARRIER_OFFSET + 0.15;
  const height = 0.95;
  for (const side of [-1, 1]) {
    const base = positions.length / 3;
    for (let k = 0; k < f.length; k++) {
      const r = f[k];
      const x = r.x + r.rx * off * side;
      const z = r.z + r.rz * off * side;
      positions.push(x, r.y, z, x, r.y + height, z);
      uvs.push(r.s / 4, 0, r.s / 4, 1);
      if (k < f.length - 1) {
        const a = base + k * 2;
        indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    map: barrierTexture(anisotropy),
    side: THREE.DoubleSide,
    roughness: 0.5,
    metalness: 0.3,
  });
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  m.name = 'barriers';
  return m;
}

function arch(track: Track, s: number, text: string, bg: string, fg: string, anisotropy: number): THREE.Group {
  const g = new THREE.Group();
  const p = track.pointAt(s);
  g.position.set(p.x, p.y, p.z);
  g.rotation.y = p.heading;
  const postMat = new THREE.MeshStandardMaterial({ color: 0x2d3136, roughness: 0.6, metalness: 0.4 });
  const half = BARRIER_OFFSET + 1;
  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.6, 6.6, 0.6), postMat);
    post.position.set(side * half, 3.3, 0);
    post.castShadow = true;
    g.add(post);
  }
  const tex = bannerTexture(text, bg, fg, anisotropy);
  const bannerMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 });
  const bar = new THREE.Mesh(new THREE.BoxGeometry(half * 2 + 0.6, 1.5, 0.4), [
    postMat,
    postMat,
    postMat,
    postMat,
    bannerMat,
    bannerMat,
  ]);
  bar.position.y = 6.1;
  bar.castShadow = true;
  g.add(bar);
  return g;
}

function startLine(track: Track, anisotropy: number): THREE.Group {
  const g = new THREE.Group();
  const p = track.pointAt(0);
  const line = new THREE.Mesh(
    new THREE.PlaneGeometry(track.halfWidth * 2, 1.6).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: checkerTexture(anisotropy), roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }),
  );
  line.position.set(p.x, p.y + 0.03, p.z);
  line.rotation.y = p.heading;
  line.receiveShadow = true;
  g.add(line);
  // Grid box.
  const gp = track.pointAt(track.gridS);
  const boxMat = new THREE.MeshBasicMaterial({ color: 0xf2f2f2, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const bars: THREE.BufferGeometry[] = [
    new THREE.PlaneGeometry(2.6, 0.25).rotateX(-Math.PI / 2).translate(0, 0, 2.6),
    new THREE.PlaneGeometry(0.2, 2.2).rotateX(-Math.PI / 2).translate(-1.2, 0, 1.5),
    new THREE.PlaneGeometry(0.2, 2.2).rotateX(-Math.PI / 2).translate(1.2, 0, 1.5),
  ];
  const box = new THREE.Mesh(mergeGeometries(bars), boxMat);
  bars.forEach((b) => b.dispose());
  box.position.set(gp.x, gp.y + 0.03, gp.z);
  box.rotation.y = gp.heading;
  g.add(box);
  return g;
}

function forest(terrain: Terrain, seed: string, anisotropy: number): THREE.Group {
  const g = new THREE.Group();
  const rng = rngFor(seed, 'trees');
  const b = terrain.bounds;
  type Placed = { x: number; y: number; z: number; s: number; r: number; kind: number; tint: number };
  const placed: Placed[] = [];
  const target = 2600;
  for (let attempt = 0; attempt < 14000 && placed.length < target; attempt++) {
    const x = b.minX + rng() * (b.maxX - b.minX);
    const z = b.minZ + rng() * (b.maxZ - b.minZ);
    const density = terrain.forest(x, z);
    const roll = rng();
    const sample = terrain.sample(x, z);
    if (sample.d < BARRIER_OFFSET + 5) continue;
    const near = smoothstep(BARRIER_OFFSET + 5, BARRIER_OFFSET + 30, sample.d);
    if (roll > smoothstep(0.32, 0.62, density) * (0.35 + 0.65 * near)) continue;
    placed.push({ x, y: sample.h, z, s: 0.75 + rng() * 0.7, r: rng() * Math.PI * 2, kind: rng() < 0.72 ? 0 : 1, tint: rng() });
  }

  const trunkGeo = new THREE.CylinderGeometry(0.22, 0.36, 2.4, 6).translate(0, 1.2, 0);
  const pineParts = [
    new THREE.ConeGeometry(2.4, 4.4, 7).translate(0, 3.6, 0),
    new THREE.ConeGeometry(1.8, 3.6, 7).translate(0, 5.6, 0),
    new THREE.ConeGeometry(1.1, 2.8, 7).translate(0, 7.4, 0),
  ];
  const pineGeo = mergeGeometries(pineParts);
  pineParts.forEach((p) => p.dispose());
  const broadParts = [
    new THREE.IcosahedronGeometry(2.4, 1).scale(1, 0.85, 1).translate(0, 4.2, 0),
    new THREE.IcosahedronGeometry(1.7, 1).translate(1.1, 5.2, 0.4),
    new THREE.IcosahedronGeometry(1.6, 1).translate(-1.0, 5.0, -0.6),
  ];
  const broadGeo = mergeGeometries(broadParts);
  broadParts.forEach((p) => p.dispose());

  const trunkMat = new THREE.MeshLambertMaterial({ map: barkTexture(anisotropy) });
  const leafMat = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, placed.length);
  const pines = new THREE.InstancedMesh(pineGeo, leafMat, Math.max(1, placed.filter((p) => p.kind === 0).length));
  const broads = new THREE.InstancedMesh(broadGeo, leafMat, Math.max(1, placed.filter((p) => p.kind === 1).length));
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const c = new THREE.Color();
  let ip = 0;
  let ib = 0;
  placed.forEach((t, i) => {
    q.setFromAxisAngle(up, t.r);
    m.compose(new THREE.Vector3(t.x, t.y - 0.2, t.z), q, new THREE.Vector3(t.s, t.s * (0.9 + t.tint * 0.3), t.s));
    trunks.setMatrixAt(i, m);
    if (t.kind === 0) {
      c.setHSL(0.31 + t.tint * 0.06, 0.45, 0.16 + t.tint * 0.08);
      pines.setMatrixAt(ip, m);
      pines.setColorAt(ip++, c);
    } else {
      c.setHSL(0.2 + t.tint * 0.1, 0.5, 0.24 + t.tint * 0.1);
      broads.setMatrixAt(ib, m);
      broads.setColorAt(ib++, c);
    }
  });
  pines.count = ip;
  broads.count = ib;
  for (const mesh of [trunks, pines, broads]) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    g.add(mesh);
  }

  // A scattering of rocks.
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  const rocks = new THREE.InstancedMesh(rockGeo, new THREE.MeshLambertMaterial({ color: 0x8a867e, flatShading: true }), 220);
  let nr = 0;
  for (let a = 0; a < 1500 && nr < 220; a++) {
    const x = b.minX + rng() * (b.maxX - b.minX);
    const z = b.minZ + rng() * (b.maxZ - b.minZ);
    const smp = terrain.sample(x, z);
    if (smp.d < BARRIER_OFFSET + 4) continue;
    const sc = 0.5 + rng() * 1.6;
    q.setFromEuler(new THREE.Euler(rng() * 3, rng() * 3, rng() * 3));
    m.compose(new THREE.Vector3(x, smp.h, z), q, new THREE.Vector3(sc * 1.3, sc * 0.8, sc));
    rocks.setMatrixAt(nr++, m);
  }
  rocks.count = nr;
  rocks.castShadow = true;
  rocks.receiveShadow = true;
  rocks.computeBoundingSphere();
  g.add(rocks);
  return g;
}

export function buildWorld(track: Track, terrain: Terrain, seed: string, anisotropy: number): World {
  const palette = makePalette(seed);
  const group = new THREE.Group();
  group.name = 'world';
  group.add(skyDome(palette));
  group.add(terrainMesh(terrain, palette, seed, anisotropy));
  group.add(roadMesh(track, seed, anisotropy));
  group.add(barrierMesh(track, anisotropy));
  group.add(startLine(track, anisotropy));
  group.add(arch(track, 0, 'RIDGELINE RACER', '#14181f', '#e8c547', anisotropy));
  group.add(arch(track, track.checkpoints[0], 'CHECKPOINT 1', '#173a66', '#ffffff', anisotropy));
  group.add(arch(track, track.checkpoints[1], 'CHECKPOINT 2', '#173a66', '#ffffff', anisotropy));
  group.add(forest(terrain, seed, anisotropy));
  return {
    group,
    palette,
    dispose() {
      group.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mats = mesh.material ? (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) : [];
        for (const mat of mats) {
          for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose();
          mat.dispose();
        }
        if (o instanceof THREE.InstancedMesh) o.dispose();
      });
    },
  };
}
