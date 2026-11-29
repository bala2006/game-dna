/**
 * Meshes built from the track and terrain data: ground, road, curbs, lines, barriers, the start
 * gantry, checkpoint gates, forest, rocks and hilltop masts. Every texture is generated here at
 * runtime. Presentation only: nothing in here writes simulation state.
 */
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { createResourceTracker, type ResourceTracker } from './kit/dispose.js';
import { createNoise, createRng, deriveSeed, type Rng } from './kit/random.js';
import { canvasTexture, hsv, proceduralSurface } from './kit/stage.js';
import { fadeTextureWithDistance, heightfieldGeometry, ribbonGeometry, scatter } from './kit/world.js';
import { createTerrain, FLAT_WIDTH, type Terrain } from './terrain.js';
import { BARRIER, ROAD_HALF, ROAD_WIDTH, tangentHeading, type Track } from './track.js';

export interface Scenery {
  group: THREE.Group;
  terrain: Terrain;
  tracker: ResourceTracker;
  /** Ground height for cameras: terrain, never below the road. */
  cameraGround(x: number, z: number): number;
  /** Counts for the dev hook. */
  stats: { trees: number; rocks: number; treeMeshes: number };
  /** Blinking mast lights, animated by `update`. */
  update(time: number): void;
  dispose(): void;
}

/** Adds the terrain height at each vertex, so flat ribbons follow the road's elevation. */
function liftOnto(geometry: THREE.BufferGeometry, height: (x: number, z: number) => number): THREE.BufferGeometry {
  const p = geometry.getAttribute('position');
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + height(p.getX(i), p.getZ(i)));
  p.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

function asphalt(seed: number, anisotropy: number) {
  const noise = createNoise(deriveSeed(seed, 'asphalt'));
  return proceduralSurface({
    size: 512, normalStrength: 1.6, anisotropy, sample: (x, y, u, v) => {
      const grain = noise.hash(x, y, 3), blotch = noise.fbm(u * 6, v * 6, 5, 4, 6), mid = noise.fbm(u * 20, v * 20, 9, 3, 20);
      const stone = grain > 0.94 ? 0.08 + (grain - 0.94) * 2 : 0;
      const g = 0.27 + 0.05 * (blotch - 0.5) + 0.03 * (mid - 0.5) + 0.04 * (grain - 0.5) + stone;
      return { h: 0.5 * mid + 0.5 * grain + stone * 3, r: g, g: g * 1.0, b: g * 1.03, rough: 0.88 - 0.12 * blotch + 0.06 * grain - stone };
    },
  });
}

function grass(seed: number, anisotropy: number) {
  const noise = createNoise(deriveSeed(seed, 'grass'));
  return proceduralSurface({
    size: 256, normalStrength: 2.2, anisotropy, sample: (x, y, u, v) => {
      const blade = noise.hash(x, y, 7), clump = noise.fbm(u * 8, v * 8, 2, 3, 8), fine = noise.fbm(u * 32, v * 32, 4, 2, 32);
      const g = 0.78 + 0.16 * (clump - 0.5) + 0.12 * (blade - 0.5) + 0.08 * (fine - 0.5);
      return { h: blade * 0.6 + fine * 0.4, r: g * 0.95, g: g * 1.02, b: g * 0.86, rough: 0.92 - 0.06 * clump };
    },
  });
}

function banner(text: string, fg: string, bg: string, accent: string): THREE.CanvasTexture {
  return canvasTexture(1024, 128, (g, w, h) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = accent;
    g.fillRect(0, 0, w, 10);
    g.fillRect(0, h - 10, w, 10);
    g.fillStyle = fg;
    g.font = '800 76px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 4);
  }, { anisotropy: 4 });
}

function checker(): THREE.CanvasTexture {
  return canvasTexture(256, 32, (g, w, h) => {
    const cell = h / 2;
    for (let y = 0; y < 2; y++) for (let x = 0; x < w / cell; x++) {
      g.fillStyle = (x + y) % 2 === 0 ? '#ecebe6' : '#1b1b1d';
      g.fillRect(x * cell, y * cell, cell, cell);
    }
  }, { anisotropy: 4 });
}

/** A conifer about 10 m tall: trunk and three cones, height-shaded crown in vertex colors. */
function coniferGeometry(): THREE.BufferGeometry {
  const parts = [
    new THREE.CylinderGeometry(0.16, 0.3, 3.2, 6).translate(0, 1.6, 0),
    new THREE.ConeGeometry(2.5, 4.6, 8).translate(0, 4.4, 0),
    new THREE.ConeGeometry(1.95, 3.9, 8).translate(0, 6.4, 0),
    new THREE.ConeGeometry(1.3, 3.3, 8).translate(0, 8.35, 0),
  ];
  return colorParts(parts, hsv(26, 0.45, 0.3), hsv(132, 0.42, 0.3), 2.2, 10);
}

/** A broadleaf about 9 m tall with a lumpy, flat-shaded crown. */
function broadleafGeometry(seed: number): THREE.BufferGeometry {
  const noise = createNoise(deriveSeed(seed, 'crown'));
  const crown = mergeVertices(new THREE.IcosahedronGeometry(3.1, 1).deleteAttribute('uv').deleteAttribute('normal'));
  const p = crown.getAttribute('position'), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 0.82 + 0.38 * noise.value(v.x * 0.7 + 10, v.z * 0.7 + v.y * 0.5, 3);
    v.multiplyScalar(k);
    v.y *= 0.85;
    p.setXYZ(i, v.x, v.y + 6.0, v.z);
  }
  crown.computeVertexNormals();
  const trunk = new THREE.CylinderGeometry(0.2, 0.34, 4.4, 6).translate(0, 2.2, 0).deleteAttribute('uv');
  return colorParts([trunk, crown], hsv(24, 0.4, 0.3), hsv(86, 0.5, 0.33), 3.4, 9);
}

/** Merges a trunk (first part) and crown parts with baked colors: crowns 0.5 at the base to 1.08 at the top. */
function colorParts(parts: THREE.BufferGeometry[], trunk: THREE.Color, crown: THREE.Color, crownBase: number, top: number): THREE.BufferGeometry {
  const fixed = parts.map((g, i) => {
    const geo = g.index ? g : mergeVertices(g);
    if (geo.getAttribute('uv')) geo.deleteAttribute('uv');
    if (!geo.getAttribute('normal')) geo.computeVertexNormals();
    const pos = geo.getAttribute('position'), col = new Float32Array(pos.count * 3), c = new THREE.Color();
    for (let k = 0; k < pos.count; k++) {
      if (i === 0) c.copy(trunk);
      else c.copy(crown).multiplyScalar(0.5 + 0.58 * Math.min(1, Math.max(0, (pos.getY(k) - crownBase) / (top - crownBase))));
      col.set([c.r, c.g, c.b], k * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return geo;
  });
  const merged = mergeGeometries(fixed, false);
  if (!merged) throw new Error('tree geometry merge failed');
  return merged;
}

function rockGeometry(seed: number): THREE.BufferGeometry {
  const noise = createNoise(deriveSeed(seed, 'rock'));
  const g = mergeVertices(new THREE.DodecahedronGeometry(1, 1).deleteAttribute('uv').deleteAttribute('normal'));
  const p = g.getAttribute('position'), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.multiplyScalar(0.75 + 0.45 * noise.value(v.x * 1.7 + 3, v.z * 1.7 + v.y, 1));
    p.setXYZ(i, v.x, v.y * 0.62, v.z);
  }
  g.computeVertexNormals();
  return g;
}

/** Instances of one species split into square cells, so each cell culls on its own. */
function instancedCells(points: { x: number; z: number; y: number; s: number; yaw: number; tint: THREE.Color }[], geometry: THREE.BufferGeometry, material: THREE.Material, cell: number, castShadow: boolean): THREE.InstancedMesh[] {
  const cells = new Map<string, typeof points>();
  for (const p of points) {
    const key = `${Math.floor(p.x / cell)},${Math.floor(p.z / cell)}`;
    const list = cells.get(key);
    if (list) list.push(p); else cells.set(key, [p]);
  }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), scl = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const out: THREE.InstancedMesh[] = [];
  for (const list of cells.values()) {
    const mesh = new THREE.InstancedMesh(geometry, material, list.length);
    list.forEach((p, i) => {
      m.compose(pos.set(p.x, p.y, p.z), q.setFromAxisAngle(up, p.yaw), scl.setScalar(p.s));
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, p.tint);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    out.push(mesh);
  }
  return out;
}

/** A gate across the road at arc `s`: two posts, a beam and a banner on both faces. */
function gate(track: Track, terrain: Terrain, s: number, texture: THREE.Texture, frame: THREE.Material, tracker: ResourceTracker): THREE.Group {
  // Posts stand outside the barriers, so the car can never drive through them.
  const g = new THREE.Group(), p = track.frames.at(s), span = 2 * (BARRIER + 1), postH = 7.6;
  g.position.set(p.x, terrain.height(p.x, p.z), p.z);
  g.rotation.y = tangentHeading(track, s);
  const postGeo = tracker.track(new THREE.BoxGeometry(0.5, postH, 0.5));
  for (const x of [-span / 2, span / 2]) {
    const post = new THREE.Mesh(postGeo, frame);
    post.position.set(x, postH / 2, 0);
    post.castShadow = true;
    g.add(post);
  }
  const beam = new THREE.Mesh(tracker.track(new THREE.BoxGeometry(span + 0.5, 1.0, 0.45)), frame);
  beam.position.y = postH - 0.55;
  beam.castShadow = true;
  g.add(beam);
  const face = tracker.track(new THREE.MeshStandardMaterial({ map: texture, roughness: 0.6, emissive: 0xffffff, emissiveMap: texture, emissiveIntensity: 0.25 }));
  const plane = tracker.track(new THREE.PlaneGeometry(span * 0.62, (span * 0.62) / 8));
  for (const [z, ry] of [[-0.24, Math.PI], [0.24, 0]] as const) {
    const m = new THREE.Mesh(plane, face);
    m.position.set(0, postH - 1.35, z);
    m.rotation.y = ry;
    g.add(m);
  }
  return g;
}

export function buildScenery(track: Track, { anisotropy = 8, quality = 'high' as 'high' | 'low' } = {}): Scenery {
  const tracker = createResourceTracker(), track$ = tracker.track;
  const group = new THREE.Group();
  group.name = 'scenery';
  const terrain = createTerrain(track), height = terrain.height, seed = track.seed;
  const low = quality === 'low';

  // Ground
  const grassSurface = grass(seed, anisotropy);
  for (const t of [grassSurface.map, grassSurface.roughnessMap, grassSurface.normalMap]) track$(t);
  const C = { run: hsv(84, 0.34, 0.5), grass: hsv(82, 0.4, 0.44), forest: hsv(70, 0.36, 0.3), rock: hsv(32, 0.12, 0.46), dry: hsv(52, 0.32, 0.56) };
  const tmp = new THREE.Color();
  const ground = track$(heightfieldGeometry({
    size: terrain.extent * 2, segments: low ? 160 : 230, height, uvTile: 8,
    color: (x, y, z, up) => {
      const d = terrain.roadDistance(x, z);
      tmp.copy(d < FLAT_WIDTH + 6 ? C.run : C.grass);
      tmp.lerp(C.forest, Math.min(1, Math.max(0, (terrain.forest(x, z) - 0.45) * 5)) * (d > FLAT_WIDTH + 10 ? 1 : 0));
      tmp.lerp(C.dry, Math.min(1, Math.max(0, (y - 45) / 60)));
      tmp.lerp(C.rock, Math.min(1, Math.max(0, (0.93 - up) / 0.13)));
      return tmp.clone();
    },
  }));
  const groundMat = track$(fadeTextureWithDistance(new THREE.MeshStandardMaterial({
    map: grassSurface.map, roughnessMap: grassSurface.roughnessMap, normalMap: grassSurface.normalMap, vertexColors: true,
    polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2,
  }), grassSurface.average, 60, 420));
  const groundMesh = new THREE.Mesh(ground, groundMat);
  groundMesh.receiveShadow = true;
  group.add(groundMesh);

  // Road
  const road = asphalt(seed, anisotropy);
  for (const t of [road.map, road.roughnessMap, road.normalMap]) { track$(t); t.repeat.set(2, 1); }
  const roadMat = track$(new THREE.MeshStandardMaterial({ map: road.map, roughnessMap: road.roughnessMap, normalMap: road.normalMap }));
  const ribbon = (from: number, to: number, y0: number, opts: Partial<Parameters<typeof ribbonGeometry>[1]> = {}) =>
    track$(liftOnto(ribbonGeometry(track.frames, { from, to, y0, ...opts }), height));
  const roadMesh = new THREE.Mesh(ribbon(-ROAD_HALF, ROAD_HALF, 0.03, { vTile: ROAD_WIDTH / 2 }), roadMat);
  roadMesh.receiveShadow = true;
  group.add(roadMesh);

  const lineMat = track$(new THREE.MeshStandardMaterial({ color: 0xe8e6df, roughness: 0.55, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
  for (const [a, b] of [[-ROAD_HALF + 0.25, -ROAD_HALF + 0.45], [ROAD_HALF - 0.45, ROAD_HALF - 0.25]] as const) {
    const m = new THREE.Mesh(ribbon(a, b, 0.036), lineMat);
    m.receiveShadow = true;
    group.add(m);
  }
  const dashes = new THREE.Mesh(ribbon(-0.1, 0.1, 0.036, { skip: (i) => Math.floor(i / 3) % 2 === 1 }), lineMat);
  dashes.receiveShadow = true;
  group.add(dashes);

  // Curbs on the corners, red and white blocks every 2 m.
  const red = hsv(4, 0.78, 0.72), white = hsv(40, 0.04, 0.86);
  const tight = (i: number) => Math.abs(track.curvature[i] ?? 0) < 1 / 160;
  const curbMat = track$(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }));
  for (const [a, b] of [[ROAD_HALF, ROAD_HALF + 1.2], [-ROAD_HALF - 1.2, -ROAD_HALF]] as const) {
    const m = new THREE.Mesh(ribbon(a, b, 0.05, { colorOf: (i) => (i % 2 === 0 ? red : white), flatColor: true, skip: tight }), curbMat);
    m.receiveShadow = true;
    group.add(m);
  }

  // Barriers: a two-rail galvanized guardrail on both sides, posts every 4 m.
  const railMat = track$(new THREE.MeshStandardMaterial({ color: 0xa9adb0, metalness: 0.75, roughness: 0.38, side: THREE.DoubleSide }));
  for (const side of [-BARRIER, BARRIER]) for (const [y0, y1] of [[0.42, 0.78], [0.92, 1.12]] as const) {
    const m = new THREE.Mesh(ribbon(side, side, y0, { y1 }), railMat);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  const postGeo = track$(new THREE.BoxGeometry(0.16, 1.25, 0.16).translate(0, 0.6, 0));
  const postMat = track$(new THREE.MeshStandardMaterial({ color: 0x6d7175, metalness: 0.6, roughness: 0.5 }));
  const postStride = 2, n = track.points.length, postCount = Math.floor(n / postStride) * 2;
  const posts = new THREE.InstancedMesh(postGeo, postMat, postCount);
  const mtx = new THREE.Matrix4();
  let pc = 0;
  for (let i = 0; i < n; i += postStride) for (const side of [-BARRIER - 0.12, BARRIER + 0.12]) {
    if (pc >= postCount) break;
    const o = track.frames.offset(i, side);
    mtx.makeTranslation(o.x, height(o.x, o.z), o.z);
    posts.setMatrixAt(pc++, mtx);
  }
  posts.count = pc;
  posts.instanceMatrix.needsUpdate = true;
  posts.castShadow = true;
  posts.computeBoundingSphere();
  group.add(posts);

  // Start line, gantry and checkpoint gates.
  const checkerTex = track$(checker());
  checkerTex.wrapS = checkerTex.wrapT = THREE.RepeatWrapping;
  const startMat = track$(new THREE.MeshStandardMaterial({ map: checkerTex, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  const startLine = new THREE.Mesh(ribbon(-ROAD_HALF, ROAD_HALF, 0.04, { skip: (i) => i !== 0, vTile: 1 }), startMat);
  startLine.receiveShadow = true;
  group.add(startLine);
  const frameMat = track$(new THREE.MeshStandardMaterial({ color: 0x2a2d31, roughness: 0.5, metalness: 0.5 }));
  group.add(gate(track, terrain, 0, track$(banner('RIDGELINE  ·  START / FINISH', '#f4f1ea', '#1a1c20', '#d8432f')), frameMat, tracker));
  track.checkpoints.forEach((s, i) => {
    group.add(gate(track, terrain, s, track$(banner(`CHECKPOINT ${i + 1}`, '#06232a', '#3fd0e0', '#f4f1ea')), frameMat, tracker));
  });

  // Forest: conifers dense near the circuit, broadleaf on the lower edges, a sparse far band.
  const treeRng = createRng(deriveSeed(seed, 'trees'));
  const ext = terrain.extent - 60, bounds = [-ext, -ext, ext, ext] as const;
  const slopeOk = (x: number, z: number, max: number) => Math.abs(height(x + 3, z) - height(x - 3, z)) + Math.abs(height(x, z + 3) - height(x, z - 3)) < max;
  const nearRoad = (x: number, z: number) => { const d = terrain.roadDistance(x, z); return d > BARRIER + 12 && d < 260; };
  const conPts = scatter({ rng: treeRng, count: low ? 1400 : 2600, bounds, spacing: 4.2, accept: (x, z) => nearRoad(x, z) && terrain.forest(x, z) > 0.47 && slopeOk(x, z, 7) });
  const broadPts = scatter({ rng: treeRng, count: low ? 450 : 900, bounds, spacing: 6, accept: (x, z) => nearRoad(x, z) && terrain.forest(x, z) > 0.38 && terrain.forest(x, z) < 0.52 && height(x, z) < 40 && slopeOk(x, z, 6) });
  const farPts = scatter({ rng: treeRng, count: low ? 500 : 1300, bounds, spacing: 9, accept: (x, z) => terrain.roadDistance(x, z) >= 260 && terrain.forest(x, z) > 0.45 && slopeOk(x, z, 9) });
  const place = (pts: { x: number; z: number }[], rng: Rng, size: [number, number], hue: number) => pts.map((p) => ({
    x: p.x, z: p.z, y: height(p.x, p.z) - 0.3, s: rng.range(size[0], size[1]), yaw: rng.range(0, Math.PI * 2),
    tint: new THREE.Color(1, 1, 1).offsetHSL(rng.range(-hue, hue), rng.range(-0.05, 0.05), rng.range(-0.06, 0.05)),
  }));
  const foliage = track$(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, flatShading: true }));
  const conGeo = track$(coniferGeometry()), broadGeo = track$(broadleafGeometry(seed));
  const treeMeshes = [
    ...instancedCells(place([...conPts, ...farPts], treeRng, [0.9, 1.9], 0.02), conGeo, foliage, 400, true),
    ...instancedCells(place(broadPts, treeRng, [0.8, 1.35], 0.04), broadGeo, foliage, 400, true),
  ];
  for (const m of treeMeshes) group.add(track$(m));

  // Rocks along the run-off and on the slopes.
  const rockRng = createRng(deriveSeed(seed, 'rocks'));
  const rockPts = scatter({ rng: rockRng, count: low ? 120 : 260, bounds, spacing: 8, accept: (x, z) => { const d = terrain.roadDistance(x, z); return d > BARRIER + 3 && d < 200; } });
  const rockMat = track$(new THREE.MeshStandardMaterial({ color: 0x8a8378, roughness: 0.92 }));
  const rocks = instancedCells(rockPts.map((p) => ({ x: p.x, z: p.z, y: height(p.x, p.z) - 0.2, s: rockRng.range(0.4, 2.2), yaw: rockRng.range(0, 6.28),
    tint: new THREE.Color(1, 1, 1).multiplyScalar(rockRng.range(0.75, 1.1)) })), track$(rockGeometry(seed)), rockMat, 5000, true);
  for (const m of rocks) group.add(track$(m));

  // Landmarks: radio masts on the highest hilltops, at least 500 m apart, red lamps on top.
  const tops: { x: number; z: number; y: number }[] = [];
  for (let x = -ext; x <= ext; x += 60) for (let z = -ext; z <= ext; z += 60) {
    if (terrain.roadDistance(x, z) < 150) continue;
    tops.push({ x, z, y: height(x, z) });
  }
  tops.sort((a, b) => b.y - a.y);
  const masts: { x: number; z: number; y: number }[] = [];
  for (const t of tops) { if (masts.length >= 5) break; if (masts.every((m) => Math.hypot(m.x - t.x, m.z - t.z) > 500)) masts.push(t); }
  const mastMat = track$(new THREE.MeshStandardMaterial({ color: 0xd9d6cf, roughness: 0.5, metalness: 0.4 }));
  const lampMat = track$(new THREE.MeshStandardMaterial({ color: 0x400000, emissive: 0xff2a1a, emissiveIntensity: 4 }));
  const mastGeo = track$(new THREE.CylinderGeometry(0.35, 1.4, 48, 6).translate(0, 24, 0));
  const lampGeo = track$(new THREE.SphereGeometry(0.9, 12, 8));
  for (const m of masts) {
    const mast = new THREE.Mesh(mastGeo, mastMat);
    mast.position.set(m.x, m.y - 1, m.z);
    mast.castShadow = true;
    const lamp = new THREE.Mesh(lampGeo, lampMat);
    lamp.position.set(m.x, m.y + 47.5, m.z);
    group.add(mast, lamp);
  }

  return {
    group, terrain, tracker,
    cameraGround: (x, z) => height(x, z) + 0.05,
    stats: { trees: conPts.length + broadPts.length + farPts.length, rocks: rockPts.length, treeMeshes: treeMeshes.length },
    update(time) { lampMat.emissiveIntensity = Math.sin(time * 3) > 0.2 ? 5 : 0.4; },
    dispose() { group.removeFromParent(); tracker.dispose(); },
  };
}
