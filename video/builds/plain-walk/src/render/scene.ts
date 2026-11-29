// Builds the three.js scene from a generated World.

import * as THREE from 'three';
import { fbm, makeNoise2D, mulberry32, smoothstep } from '../sim/rng';
import { CELL, DOOR_HEIGHT, RES, TRAIL_HALF_WIDTH, World, WORLD_HALF } from '../sim/world';
import {
  barkTexture,
  beamTexture,
  doorTexture,
  glowTexture,
  grassTexture,
  leafTexture,
  plankTexture,
  plasterTexture,
  roofTexture,
  windowTexture,
} from './textures';

export interface MarkerView {
  group: THREE.Group;
  core: THREE.Mesh;
  halo: THREE.Sprite;
  baseY: number;
}

export interface WorldView {
  scene: THREE.Scene;
  sun: THREE.DirectionalLight;
  markers: MarkerView[];
  update(time: number, focus: THREE.Vector3, nearIndex: number): void;
}

/** Box geometry whose UVs are in metres / texScale, so textures tile at a constant size. */
function worldBox(w: number, h: number, d: number, texScale: number): THREE.BoxGeometry {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.getAttribute('uv') as THREE.BufferAttribute;
  // Face order: +x, -x, +y, -y, +z, -z; 4 vertices each.
  const dims: [number, number][] = [
    [d, h],
    [d, h],
    [w, d],
    [w, d],
    [w, h],
    [w, h],
  ];
  for (let f = 0; f < 6; f++) {
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      uv.setXY(i, (uv.getX(i) * dims[f][0]) / texScale, (uv.getY(i) * dims[f][1]) / texScale);
    }
  }
  uv.needsUpdate = true;
  return g;
}

function buildTerrain(world: World, seedNum: number): THREE.Mesh {
  const geo = new THREE.BufferGeometry();
  const n = RES * RES;
  const pos = new Float32Array(n * 3);
  const uv = new Float32Array(n * 2);
  const col = new Float32Array(n * 3);
  const noise = makeNoise2D(mulberry32(seedNum ^ 0x9e3779b9));
  const grassA = new THREE.Color(0x5b8c32);
  const grassB = new THREE.Color(0x86a845);
  const meadow = new THREE.Color(0xa8b04e);
  const high = new THREE.Color(0x58704a);
  const dirt = new THREE.Color(0x9a7b55);
  const plaza = new THREE.Color(0x8f8a62);
  const c = new THREE.Color();
  for (let j = 0; j < RES; j++) {
    for (let i = 0; i < RES; i++) {
      const k = j * RES + i;
      const x = -WORLD_HALF + i * CELL;
      const z = -WORLD_HALF + j * CELL;
      const y = world.heights[k];
      pos[k * 3] = x;
      pos[k * 3 + 1] = y;
      pos[k * 3 + 2] = z;
      uv[k * 2] = x / 3;
      uv[k * 2 + 1] = z / 3;
      const n1 = fbm(noise, x * 0.05, z * 0.05, 3);
      c.copy(grassA).lerp(grassB, 0.5 + 0.5 * n1);
      c.lerp(meadow, smoothstep(0.25, 0.6, fbm(noise, x * 0.02 + 9, z * 0.02, 2)) * 0.6);
      c.lerp(high, smoothstep(10, 26, y - world.groundHeight(world.village.x, world.village.z)) * 0.7);
      const dv = Math.hypot(x - world.village.x, z - world.village.z);
      c.lerp(plaza, (1 - smoothstep(10, 20, dv)) * 0.35);
      const dT = world.trailDistance(x, z) + n1 * 0.35;
      c.lerp(dirt, 1 - smoothstep(TRAIL_HALF_WIDTH - 0.2, TRAIL_HALF_WIDTH + 0.6, dT));
      col[k * 3] = c.r;
      col[k * 3 + 1] = c.g;
      col[k * 3 + 2] = c.b;
    }
  }
  const idx = new Uint32Array((RES - 1) * (RES - 1) * 6);
  let p = 0;
  for (let j = 0; j < RES - 1; j++) {
    for (let i = 0; i < RES - 1; i++) {
      const a = j * RES + i; // 00
      const b = j * RES + i + 1; // 10
      const cc = (j + 1) * RES + i; // 01
      const d = (j + 1) * RES + i + 1; // 11
      // Same split as PhysicsWorld.groundHeight: (00, 01, 10) and (10, 01, 11).
      idx[p++] = a;
      idx[p++] = cc;
      idx[p++] = b;
      idx[p++] = b;
      idx[p++] = cc;
      idx[p++] = d;
    }
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeVertexNormals();
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, map: grassTexture(seedNum) });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

function buildTrees(world: World, seedNum: number): THREE.Object3D {
  const group = new THREE.Group();
  const bark = new THREE.MeshLambertMaterial({ map: barkTexture(seedNum + 1) });
  const leaf = new THREE.MeshLambertMaterial({ map: leafTexture(seedNum + 2) });
  const conifers = world.trees.filter((t) => t.conifer);
  const broad = world.trees.filter((t) => !t.conifer);

  const trunkGeo = new THREE.CylinderGeometry(0.7, 1, 1, 7);
  trunkGeo.translate(0, 0.5, 0);
  const trunks = new THREE.InstancedMesh(trunkGeo, bark, world.trees.length);
  const coneGeo = new THREE.ConeGeometry(1, 1, 9);
  coneGeo.translate(0, 0.5, 0);
  const conesA = new THREE.InstancedMesh(coneGeo, leaf, Math.max(1, conifers.length));
  const conesB = new THREE.InstancedMesh(coneGeo, leaf, Math.max(1, conifers.length));
  const blobGeo = new THREE.IcosahedronGeometry(1, 1);
  const blobs = new THREE.InstancedMesh(blobGeo, leaf, Math.max(1, broad.length));
  const blobs2 = new THREE.InstancedMesh(blobGeo, leaf, Math.max(1, broad.length));

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const v = new THREE.Vector3();
  const col = new THREE.Color();
  const up = new THREE.Vector3(0, 1, 0);
  world.trees.forEach((t, i) => {
    const g = world.groundHeight(t.x, t.z) - 0.1;
    q.setFromAxisAngle(up, t.tone * Math.PI * 2);
    const trunkH = t.conifer ? t.h * 0.4 : t.h * 0.55;
    m.compose(v.set(t.x, g, t.z), q, s.set(t.r, trunkH, t.r));
    trunks.setMatrixAt(i, m);
  });
  conifers.forEach((t, i) => {
    const g = world.groundHeight(t.x, t.z);
    q.setFromAxisAngle(up, t.tone * 6);
    m.compose(v.set(t.x, g + t.h * 0.18, t.z), q, s.set(t.h * 0.22, t.h * 0.55, t.h * 0.22));
    conesA.setMatrixAt(i, m);
    m.compose(v.set(t.x, g + t.h * 0.45, t.z), q, s.set(t.h * 0.15, t.h * 0.55, t.h * 0.15));
    conesB.setMatrixAt(i, m);
    col.setHSL(0.3 + t.tone * 0.05, 0.45, 0.22 + t.tone * 0.08);
    conesA.setColorAt(i, col);
    conesB.setColorAt(i, col);
  });
  broad.forEach((t, i) => {
    const g = world.groundHeight(t.x, t.z);
    q.setFromAxisAngle(up, t.tone * 6);
    const r = t.h * 0.28;
    m.compose(v.set(t.x, g + t.h * 0.66, t.z), q, s.set(r, r * 0.85, r));
    blobs.setMatrixAt(i, m);
    m.compose(v.set(t.x + r * 0.35, g + t.h * 0.8, t.z - r * 0.2), q, s.set(r * 0.7, r * 0.6, r * 0.7));
    blobs2.setMatrixAt(i, m);
    col.setHSL(0.22 + t.tone * 0.07, 0.5, 0.3 + t.tone * 0.1);
    blobs.setColorAt(i, col);
    blobs2.setColorAt(i, col.offsetHSL(0, 0, 0.04));
  });
  if (conifers.length === 0) conesA.count = conesB.count = 0;
  if (broad.length === 0) blobs.count = blobs2.count = 0;
  for (const im of [trunks, conesA, conesB, blobs, blobs2]) {
    im.castShadow = true;
    im.receiveShadow = true;
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    group.add(im);
  }
  return group;
}

function gableRoof(w: number, d: number, h: number, roofMat: THREE.Material, gableMat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const oh = 0.35;
  const rise = 1.1 + d * 0.12;
  const half = d / 2;
  const angle = Math.atan2(rise, half);
  const eaveDrop = (rise * oh) / half;
  const len = Math.hypot(half + oh, rise + eaveDrop);
  for (const s of [1, -1]) {
    const slab = new THREE.Mesh(worldBox(w + oh * 2, 0.12, len, 1.6), roofMat);
    slab.position.set(0, h + rise - (rise + eaveDrop) / 2 + 0.06, (s * (half + oh)) / 2);
    slab.rotation.x = s * angle;
    slab.castShadow = true;
    slab.receiveShadow = true;
    g.add(slab);
  }
  const shape = new THREE.Shape();
  shape.moveTo(-half, 0);
  shape.lineTo(half, 0);
  shape.lineTo(0, rise);
  shape.closePath();
  const tri = new THREE.ShapeGeometry(shape);
  // UVs in metres for the plaster texture.
  const uv = tri.getAttribute('uv') as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2.5, uv.getY(i) / 2.5);
  for (const s of [1, -1]) {
    const gable = new THREE.Mesh(tri, gableMat);
    gable.rotation.y = (s * Math.PI) / 2;
    gable.position.set((s * w) / 2 - s * 0.01, h, 0);
    gable.castShadow = true;
    g.add(gable);
  }
  return g;
}

function buildVillage(world: World, seedNum: number): THREE.Group {
  const root = new THREE.Group();
  const plaster = plasterTexture(seedNum + 3);
  const planks = plankTexture(seedNum + 4);
  const roof = roofTexture(seedNum + 5);
  const win = new THREE.MeshLambertMaterial({ map: windowTexture() });
  const door = new THREE.MeshLambertMaterial({ map: doorTexture() });
  const frameMat = new THREE.MeshLambertMaterial({ color: 0x4a3220 });

  world.buildings.forEach((b) => {
    const grp = new THREE.Group();
    // Sit on the lowest ground under the footprint; walls extend 1 m below.
    let base = Infinity;
    for (const [lx, lz] of [
      [-b.w / 2, -b.d / 2],
      [b.w / 2, -b.d / 2],
      [-b.w / 2, b.d / 2],
      [b.w / 2, b.d / 2],
      [0, 0],
    ]) {
      const wx = b.x + lx * Math.cos(b.rot) + lz * Math.sin(b.rot);
      const wz = b.z - lx * Math.sin(b.rot) + lz * Math.cos(b.rot);
      base = Math.min(base, world.groundHeight(wx, wz));
    }
    grp.position.set(b.x, base, b.z);
    grp.rotation.y = b.rot;

    const wallColor = new THREE.Color().setHSL(0.08 + b.wallTone * 0.08, 0.35, 0.72 + b.wallTone * 0.12);
    const wallMat = new THREE.MeshLambertMaterial({ map: b.hollow ? planks : plaster, color: b.hollow ? 0xffffff : wallColor });
    const roofMat = new THREE.MeshLambertMaterial({
      map: roof,
      color: new THREE.Color().setHSL(0.02 + b.roofTone * 0.06, 0.5, 0.42 + b.roofTone * 0.12),
    });

    for (const wl of b.walls) {
      const mesh = new THREE.Mesh(worldBox(wl.hx * 2, b.h + 1, wl.hz * 2, b.hollow ? 2 : 2.5), wallMat);
      mesh.position.set(wl.cx, (b.h + 1) / 2 - 1, wl.cz);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      grp.add(mesh);
    }

    if (b.hollow) {
      // Lintel over the 0.9 m doorway, a frame and a plank floor.
      const t = 0.2;
      const lintel = new THREE.Mesh(worldBox(0.9, b.h - DOOR_HEIGHT, t, 2), wallMat);
      lintel.position.set(b.doorX, (b.h + DOOR_HEIGHT) / 2, b.d / 2 - t / 2);
      lintel.castShadow = true;
      grp.add(lintel);
      for (const s of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, DOOR_HEIGHT, t + 0.04), frameMat);
        post.position.set(b.doorX + s * (0.45 + 0.03), DOOR_HEIGHT / 2, b.d / 2 - t / 2);
        grp.add(post);
      }
      const floorGeo = new THREE.PlaneGeometry(b.w - 0.4, b.d - 0.4);
      floorGeo.rotateX(-Math.PI / 2);
      const fuv = floorGeo.getAttribute('uv') as THREE.BufferAttribute;
      for (let i = 0; i < fuv.count; i++) fuv.setXY(i, (fuv.getX(i) * b.w) / 2, (fuv.getY(i) * b.d) / 2);
      const floor = new THREE.Mesh(floorGeo, new THREE.MeshLambertMaterial({ map: planks, color: 0xc8b090 }));
      floor.position.y = world.groundHeight(b.x, b.z) - base + 0.02;
      floor.receiveShadow = true;
      grp.add(floor);
      // A ceiling so the inside is dim like a real shed.
      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(b.w - 0.4, b.d - 0.4), new THREE.MeshLambertMaterial({ color: 0x6b5238 }));
      ceil.rotation.x = Math.PI / 2;
      ceil.position.y = b.h - 0.01;
      grp.add(ceil);
      // Windows on the side walls.
      for (const s of [-1, 1]) {
        const wv = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.6), win);
        wv.position.set(s * (b.w / 2 + 0.01), 1.5, 0);
        wv.rotation.y = (s * Math.PI) / 2;
        grp.add(wv);
      }
    } else {
      const dv = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 2.0), door);
      dv.position.set(0, 1.0, b.d / 2 + 0.01);
      grp.add(dv);
      for (const s of [-1, 1]) {
        const wf = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), win);
        wf.position.set((s * b.w) / 3.4, 1.55, b.d / 2 + 0.01);
        grp.add(wf);
        const ws = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), win);
        ws.position.set(s * (b.w / 2 + 0.01), 1.55, 0);
        ws.rotation.y = (s * Math.PI) / 2;
        grp.add(ws);
      }
      const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.6, 0.5), new THREE.MeshLambertMaterial({ color: 0x8a5a44 }));
      chimney.position.set(b.w / 4, b.h + 1.2, -b.d / 6);
      chimney.castShadow = true;
      grp.add(chimney);
    }
    grp.add(gableRoof(b.w, b.d, b.h, roofMat, wallMat));
    root.add(grp);
  });
  return root;
}

function buildCar(world: World): THREE.Group {
  const c = world.car;
  const grp = new THREE.Group();
  grp.position.set(c.x, world.groundHeight(c.x, c.z), c.z);
  grp.rotation.y = c.rot;
  const paint = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(c.hue, 0.6, 0.45), roughness: 0.35, metalness: 0.3 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x1d2b38, roughness: 0.1, metalness: 0.6 });
  const tyre = new THREE.MeshLambertMaterial({ color: 0x1b1b1b });
  const rim = new THREE.MeshLambertMaterial({ color: 0xb0b0b0 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(c.hx * 2, 0.62, c.hz * 2), paint);
  body.position.y = 0.6;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(c.hx * 2 - 0.16, 0.55, 2.1), glass);
  cabin.position.set(0, 1.18, -0.25);
  const roofM = new THREE.Mesh(new THREE.BoxGeometry(c.hx * 2 - 0.2, 0.06, 1.9), paint);
  roofM.position.set(0, 1.48, -0.3);
  grp.add(body, cabin, roofM);
  const wheelGeo = new THREE.CylinderGeometry(0.33, 0.33, 0.24, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.26, 10);
  rimGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const wheel = new THREE.Mesh(wheelGeo, tyre);
      wheel.position.set(sx * (c.hx - 0.1), 0.33, sz * (c.hz - 0.7));
      const r = new THREE.Mesh(rimGeo, rim);
      r.position.copy(wheel.position);
      grp.add(wheel, r);
    }
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xfff4d0 });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xaa1010 });
  for (const sx of [-1, 1]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.04), lightMat);
    hl.position.set(sx * 0.6, 0.72, c.hz + 0.01);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.04), tailMat);
    tl.position.set(sx * 0.6, 0.72, -c.hz - 0.01);
    grp.add(hl, tl);
  }
  grp.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  return grp;
}

function buildMarkers(world: World): MarkerView[] {
  const glow = glowTexture();
  const beamTex = beamTexture();
  const coreGeo = new THREE.OctahedronGeometry(0.2, 0);
  const beamGeo = new THREE.CylinderGeometry(0.06, 0.22, 16, 12, 1, true);
  beamGeo.translate(0, 8, 0);
  const ringGeo = new THREE.RingGeometry(0.35, 0.5, 32);
  ringGeo.rotateX(-Math.PI / 2);
  return world.markers.map((m) => {
    const group = new THREE.Group();
    group.position.set(m.x, m.y, m.z);
    const core = new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({ color: 0xffd257 }));
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glow, color: 0xffcc66, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
    );
    halo.scale.setScalar(1.3);
    const beam = new THREE.Mesh(
      beamGeo,
      new THREE.MeshBasicMaterial({
        map: beamTex,
        color: 0xffd27a,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
      }),
    );
    beam.position.y = -0.9;
    const ring = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    ring.position.y = -0.88;
    const light = new THREE.PointLight(0xffc860, m.indoor ? 2.5 : 0, 5, 2);
    group.add(core, halo, beam, ring);
    if (m.indoor) group.add(light);
    return { group, core, halo, baseY: m.y };
  });
}

function buildSky(): THREE.Mesh {
  const geo = new THREE.SphereGeometry(400, 32, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      top: { value: new THREE.Color(0x3f7fcf) },
      horizon: { value: new THREE.Color(0xcfe3ee) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 top;
      uniform vec3 horizon;
      varying vec3 vDir;
      void main() {
        float t = clamp(vDir.y * 1.6, 0.0, 1.0);
        gl_FragColor = vec4(mix(horizon, top, pow(t, 0.7)), 1.0);
      }`,
  });
  return new THREE.Mesh(geo, mat);
}

export function buildWorldView(world: World, seedNum: number): WorldView {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xcfe3ee);
  scene.fog = new THREE.Fog(0xcfe3ee, 70, 260);

  const sky = buildSky();
  scene.add(sky);

  const hemi = new THREE.HemisphereLight(0xdcebff, 0x5a6b3a, 1.1);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = sc.bottom = -32;
  sc.right = sc.top = 32;
  sc.near = 1;
  sc.far = 160;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.04;
  scene.add(sun, sun.target);

  scene.add(buildTerrain(world, seedNum));
  scene.add(buildTrees(world, seedNum));
  scene.add(buildVillage(world, seedNum));
  scene.add(buildCar(world));
  const markers = buildMarkers(world);
  for (const m of markers) scene.add(m.group);

  const sunDir = new THREE.Vector3(0.45, 0.8, 0.3).normalize();
  return {
    scene,
    sun,
    markers,
    update(time, focus, nearIndex) {
      sky.position.copy(focus);
      sun.position.copy(focus).addScaledVector(sunDir, 80);
      sun.target.position.copy(focus);
      markers.forEach((mv, i) => {
        if (!mv.group.visible) return;
        mv.core.rotation.y = time * 1.6 + i;
        mv.core.position.y = Math.sin(time * 2 + i) * 0.08;
        const pulse = i === nearIndex ? 1.7 + Math.sin(time * 8) * 0.25 : 1.25 + Math.sin(time * 2.5 + i) * 0.1;
        mv.halo.scale.setScalar(pulse);
        mv.halo.position.y = mv.core.position.y;
      });
    },
  };
}
