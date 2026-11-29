/**
 * Meshes for Trail Walk, built from the layout records the simulation collides with. Every texture is
 * generated here at runtime (proceduralSurface and canvasTexture); nothing is downloaded.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { SCALES } from './contracts.js';
import { buildHumanoid, humanoidLayout, type HumanoidRig } from './kit/character.js';
import { createResourceTracker } from './kit/dispose.js';
import { clamp, createNoise, createRng, deriveSeed, smoothstep } from './kit/random.js';
import { canvasTexture, hsv, proceduralSurface, type Surface } from './kit/stage.js';
import { buildCar } from './kit/vehicle.js';
import { fadeTextureWithDistance, heightfieldGeometry, ribbonGeometry } from './kit/world.js';
import { insideBox, TRAIL_HALF_WIDTH, type Building, type Layout, type Tree } from './layout.js';

/** Hue of the markers: the one focal accent, opposite the meadow's yellow-green. */
export const MARKER_HUE = 222;

export interface MarkerView {
  group: THREE.Group;
  orb: THREE.Mesh;
  halo: THREE.Mesh;
  beam: THREE.Mesh;
  ring: THREE.Mesh;
  burst: THREE.Mesh;
  burstMaterial: THREE.MeshBasicMaterial;
  /** Seconds left of the collect burst. */
  burstLeft: number;
}

export interface Scenery {
  group: THREE.Group;
  player: HumanoidRig;
  markers: MarkerView[];
  /** Simplified wall meshes for the camera's obstruction ray. */
  occluders: THREE.Object3D[];
  /** Presentation-only animation: bobbing orbs, collected state, collect bursts. */
  update(dt: number, time: number, collected: readonly boolean[]): void;
  /** Starts the burst on a marker just collected. */
  burst(index: number): void;
  /** Shows every material variant (collected rings, bursts) so `compileAsync` builds their shaders up front. */
  showAllVariants(on: boolean): void;
  dispose(): void;
}

/** Rewrites a geometry's UVs as planar projections in meters, so one texture repeat fits every size. */
function meterUVs(geo: THREE.BufferGeometry, metersPerRepeat: number): THREE.BufferGeometry {
  const p = geo.getAttribute('position'), n = geo.getAttribute('normal'), uv = geo.getAttribute('uv');
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let u: number, v: number;
    if (ay >= ax && ay >= az) { u = p.getX(i); v = p.getZ(i); }
    else if (ax >= az) { u = p.getZ(i); v = p.getY(i); }
    else { u = p.getX(i); v = p.getY(i); }
    uv.setXY(i, u / metersPerRepeat, v / metersPerRepeat);
  }
  uv.needsUpdate = true;
  return geo;
}

/** A gable roof as a solid prism, ridge along local X, eaves at y = 0. */
function gableRoof(w: number, d: number, rise: number, overhang: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-d / 2 - overhang, 0);
  shape.lineTo(d / 2 + overhang, 0);
  shape.lineTo(0, rise);
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth: w + 2 * overhang, bevelEnabled: false });
  g.translate(0, 0, -(w / 2 + overhang));
  g.rotateY(Math.PI / 2);
  return g;
}

/** Vertex colors from a function of the vertex position. */
function paintVertices(geo: THREE.BufferGeometry, color: (x: number, y: number, z: number) => number): THREE.BufferGeometry {
  const p = geo.getAttribute('position'), c: number[] = [];
  for (let i = 0; i < p.count; i++) { const k = color(p.getX(i), p.getY(i), p.getZ(i)); c.push(k, k, k); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return geo;
}

export function buildScenery(layout: Layout, anisotropy: number): Scenery {
  const tracker = createResourceTracker();
  const T = <R>(r: R): R => tracker.track(r);
  const group = new THREE.Group();
  group.name = 'trail-walk';
  const noise = createNoise(deriveSeed(layout.seed, 'textures'));
  const { height } = layout;

  // Generated surfaces, one per material and shared.
  const grass = proceduralSurface({ size: 512, normalStrength: 1.6, anisotropy, sample: (x, y, u, v) => {
    const clump = noise.fbm(u * 8, v * 8, 1, 3, 8), mid = noise.fbm(u * 32, v * 32, 4, 3, 32), grain = noise.hash(x, y, 3);
    const blade = noise.hash(x, Math.floor(y / 3), 5);
    const k = (0.82 + 0.3 * (clump - 0.5) + 0.18 * (mid - 0.5)) * (0.88 + 0.2 * grain) * (blade > 0.9 ? 1.12 : 1);
    const dry = smoothstep(0.55, 0.7, clump);
    return { h: 0.5 * mid + 0.5 * grain, r: (0.27 + 0.06 * dry) * k, g: 0.34 * k, b: (0.15 - 0.02 * dry) * k, rough: 0.9 + 0.08 * grain };
  } });
  const bark = proceduralSurface({ size: 256, normalStrength: 2.2, anisotropy, sample: (x, y, u, v) => {
    const ridge = 0.5 + 0.5 * Math.sin(u * Math.PI * 2 * 10 + 3 * noise.fbm(u * 4, v * 4, 11, 3, 4)), grain = noise.hash(x, y, 12);
    const k = 0.75 + 0.3 * ridge + 0.1 * grain;
    return { h: ridge + 0.3 * grain, r: 0.24 * k, g: 0.19 * k, b: 0.14 * k, rough: 0.95 };
  } });
  const plaster = proceduralSurface({ size: 256, normalStrength: 1.2, anisotropy, sample: (x, y, u, v) => {
    const stain = noise.fbm(u * 4, v * 4, 21, 4, 4), grain = noise.hash(x, y, 22), k = 0.9 + 0.12 * (stain - 0.5) + 0.05 * (grain - 0.5);
    return { h: 0.6 * grain + 0.4 * stain, r: k, g: k * 0.97, b: k * 0.92, rough: 0.9 };
  } });
  const planks = proceduralSurface({ size: 256, normalStrength: 2, anisotropy, sample: (x, y, u, v) => {
    const row = Math.floor(v * 8), seam = (v * 8) % 1 < 0.06 ? 0.55 : 1, tone = 0.85 + 0.25 * noise.hash(row, 0, 31);
    const grain = 0.9 + 0.15 * noise.fbm(u * 16, v * 64 % 64, 32, 3, 16);
    const k = tone * grain * seam;
    return { h: seam < 1 ? 0 : 0.6 + 0.2 * grain, r: 0.42 * k, g: 0.27 * k, b: 0.17 * k, rough: 0.85 };
  } });
  const tiles = proceduralSurface({ size: 256, normalStrength: 2.4, anisotropy, sample: (x, y, u, v) => {
    const row = Math.floor(v * 10), fu = (u * 8 + (row % 2) * 0.5) % 1, fv = (v * 10) % 1;
    const edge = fu < 0.06 || fv < 0.1 ? 0.6 : 1, tone = 0.85 + 0.25 * noise.hash(Math.floor(u * 8 + (row % 2) * 0.5), row, 41);
    const k = edge * tone * (0.95 + 0.1 * noise.hash(x, y, 42));
    return { h: fv * edge, r: k * 0.9, g: k * 0.86, b: k * 0.82, rough: 0.8 };
  } });
  for (const s of [grass, bark, plaster, planks, tiles] as Surface[]) for (const t of [s.map, s.roughnessMap, s.normalMap]) T(t);
  const surfaceMaterial = (s: Surface, color: THREE.ColorRepresentation = 0xffffff, repeat = 1) => {
    for (const t of [s.map, s.roughnessMap, s.normalMap]) t.repeat.set(repeat, repeat);
    return T(new THREE.MeshStandardMaterial({ color, map: s.map, roughnessMap: s.roughnessMap, normalMap: s.normalMap }));
  };

  // Terrain: meadow tinted by dry patches, worn village ground and steep banks.
  const groundGeo = T(heightfieldGeometry({
    size: 900, segments: 300, height, uvTile: 6,
    color: (x, _y, z, up) => {
      const dry = smoothstep(0.55, 0.72, noise.fbm(x / 60, z / 60, 71, 3));
      const worn = 1 - smoothstep(18, 40, Math.hypot(x - layout.village.x, z - layout.village.z));
      const steep = 1 - smoothstep(0.82, 0.95, up);
      const c = new THREE.Color(1, 1, 1);
      c.lerp(new THREE.Color(1.25, 1.1, 0.78), dry * 0.8);
      c.lerp(new THREE.Color(1.35, 1.05, 0.8), worn * 0.45);
      c.lerp(new THREE.Color(1.3, 1.2, 1.25), steep * 0.6);
      return c.multiplyScalar(0.9 + 0.2 * noise.fbm(x / 9, z / 9, 75, 2));
    },
  }));
  const groundMat = fadeTextureWithDistance(T(new THREE.MeshStandardMaterial({
    map: grass.map, roughnessMap: grass.roughnessMap, normalMap: grass.normalMap, vertexColors: true,
    polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2,
  })), grass.average, 60, 380);
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.receiveShadow = true;
  group.add(ground);

  // Trail: a dirt ribbon with ragged edges cut by alpha test.
  const srgb = { r: 0, g: 0, b: 0 };
  const dirt = T(canvasTexture(128, 256, (g, w, h) => {
    const img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / w, v = y / h, n = noise.fbm(u * 6, v * 12, 51, 3, 12), grain = noise.hash(x, y, 52);
      const edge = Math.min(u, 1 - u) - 0.1 * noise.fbm(u * 3, v * 24, 53, 2, 24);
      const pebble = noise.hash(x >> 1, y >> 1, 54) > 0.965 ? 1.25 : 1;
      const k = (0.85 + 0.3 * (n - 0.5) + 0.12 * (grain - 0.5)) * pebble * (0.85 + 0.15 * smoothstep(0, 0.2, edge));
      const c = hsv(32, 0.38, clamp(0.45 * k, 0, 1)).getRGB(srgb, THREE.SRGBColorSpace);
      const i = (y * w + x) * 4;
      img.data[i] = c.r * 255;
      img.data[i + 1] = c.g * 255;
      img.data[i + 2] = c.b * 255;
      img.data[i + 3] = edge > 0.04 ? 255 : 0;
    }
    g.putImageData(img, 0, 0);
  }, { anisotropy }));
  dirt.wrapT = THREE.RepeatWrapping;
  const trailMat = T(new THREE.MeshStandardMaterial({ map: dirt, alphaTest: 0.5, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  const trail = new THREE.Mesh(T(ribbonGeometry(layout.frames, { from: -TRAIL_HALF_WIDTH - 0.25, to: TRAIL_HALF_WIDTH + 0.25, y0: 0.035, vTile: 2.4 })), trailMat);
  trail.receiveShadow = true;
  group.add(trail);

  // Trees: instanced trunks and crowns per species.
  const broad = layout.trees.filter((t) => t.kind === 'broadleaf'), conifers = layout.trees.filter((t) => t.kind === 'conifer');
  const trunkGeo = T(new THREE.CylinderGeometry(0.72, 1, 1, 8, 1).translate(0, 0.5, 0));
  const barkMat = surfaceMaterial(bark);
  for (const t of [bark.map, bark.roughnessMap, bark.normalMap]) t.repeat.set(1, 3);
  const crownGeo = (() => {
    const g = new THREE.IcosahedronGeometry(1, 2), p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(p, i), d = v.clone().normalize();
      v.multiplyScalar(0.78 + 0.44 * noise.fbm(d.x * 2.2 + 5, d.y * 2.2 + d.z * 1.7 + 5, 61, 3));
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return T(paintVertices(g, (_x, y) => 0.55 + 0.5 * smoothstep(-1, 1, y)));
  })();
  const coneGeo = T((() => {
    const layers = [[0.42, 0.45, 0.32], [0.34, 0.4, 0.52], [0.25, 0.34, 0.7], [0.15, 0.26, 0.86]] as const;
    const parts = layers.map(([r, h, y]) => new THREE.ConeGeometry(r, h, 9, 1).translate(0, y, 0));
    const merged = mergeGeometries(parts);
    parts.forEach((p) => p.dispose());
    return paintVertices(merged, (_x, y) => 0.5 + 0.6 * smoothstep(0.05, 1, y));
  })());
  const leafMat = T(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, flatShading: true }));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), scl = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const instanced = (geo: THREE.BufferGeometry, mat: THREE.Material, list: readonly Tree[], place: (t: Tree) => [number, number, number, number], tint: ((t: Tree) => THREE.Color) | null) => {
    const mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
    list.forEach((t, i) => {
      const [y, sx, sy, sz] = place(t);
      m4.compose(pos.set(t.x, y, t.z), q.setFromAxisAngle(up, t.yaw), scl.set(sx, sy, sz));
      mesh.setMatrixAt(i, m4);
      if (tint) mesh.setColorAt(i, tint(t));
    });
    mesh.count = list.length;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    group.add(mesh);
    return mesh;
  };
  const sink = 0.3;
  instanced(trunkGeo, barkMat, broad, (t) => [height(t.x, t.z) - sink, t.trunk, t.height * 0.5 + sink, t.trunk], null);
  instanced(crownGeo, leafMat, broad, (t) => [height(t.x, t.z) + t.height * 0.64, t.height * 0.3, t.height * 0.34, t.height * 0.3], (t) => hsv(t.hue, 0.58, t.value));
  instanced(trunkGeo, barkMat, conifers, (t) => [height(t.x, t.z) - sink, t.trunk, t.height * 0.35 + sink, t.trunk], null);
  instanced(coneGeo, leafMat, conifers, (t) => [height(t.x, t.z), t.height * 0.95, t.height, t.height * 0.95], (t) => hsv(t.hue, 0.5, t.value));

  // Grass tufts: crossed cards, presentation-only placement from their own stream.
  const blades = T(canvasTexture(64, 64, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const r = createRng(deriveSeed(layout.seed, 'blades'));
    for (let i = 0; i < 22; i++) {
      const x = r.range(4, w - 4), lean = r.range(-10, 10), top = r.range(6, 30);
      g.strokeStyle = `hsl(${r.range(72, 88)},${r.range(28, 40)}%,${r.range(15, 24)}%)`;
      g.lineWidth = r.range(1.5, 3);
      g.beginPath();
      g.moveTo(x, h);
      g.quadraticCurveTo(x + lean * 0.3, (h + top) / 2, x + lean, top);
      g.stroke();
    }
  }));
  const tuftGeo = T((() => {
    const a = new THREE.PlaneGeometry(0.7, 0.45).translate(0, 0.2, 0), b = a.clone().rotateY(Math.PI / 2);
    const g = mergeGeometries([a, b]);
    a.dispose();
    b.dispose();
    return g;
  })());
  const tuftMat = T(new THREE.MeshStandardMaterial({ map: blades, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.95 }));
  {
    const r = createRng(deriveSeed(layout.seed, 'tufts')), spots: { x: number; z: number; s: number; yaw: number }[] = [];
    for (let i = 0; i < 9000 && spots.length < 5000; i++) {
      const a = r.range(0, Math.PI * 2), d = Math.sqrt(r.next()) * (layout.boundsRadius + 10), x = Math.sin(a) * d, z = Math.cos(a) * d;
      const s = r.range(0.7, 1.5), yaw = r.range(0, Math.PI);
      if (layout.trailIndex.nearest(x, z).distance < TRAIL_HALF_WIDTH + 0.4) continue;
      if (layout.solids.some((b) => insideBox(b, x, z, 0.2))) continue;
      spots.push({ x, z, s, yaw });
    }
    const mesh = new THREE.InstancedMesh(tuftGeo, tuftMat, spots.length);
    spots.forEach((t, i) => { m4.compose(pos.set(t.x, height(t.x, t.z) - 0.03, t.z), q.setFromAxisAngle(up, t.yaw), scl.setScalar(t.s)); mesh.setMatrixAt(i, m4); });
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    group.add(mesh);
  }

  // Buildings: plaster houses with tiled gable roofs, and the plank barn with its doorway.
  const occluders: THREE.Object3D[] = [];
  const glassMat = T(new THREE.MeshStandardMaterial({ color: 0x1c2430, roughness: 0.15, metalness: 0 }));
  const doorMat = T(new THREE.MeshStandardMaterial({ color: hsv(24, 0.45, 0.28), roughness: 0.7 }));
  const roofTiles = surfaceMaterial(tiles, 0xffffff, 0.5);
  const plankMat = surfaceMaterial(planks);
  const addBuilding = (b: Building) => {
    const g = new THREE.Group();
    g.position.set(b.x, height(b.x, b.z), b.z);
    g.rotation.y = b.yaw;
    const wallMat = b.barn ? plankMat : T(new THREE.MeshStandardMaterial({
      color: hsv(b.hue, 0.13, 0.86), map: plaster.map, roughnessMap: plaster.roughnessMap, normalMap: plaster.normalMap,
    }));
    if (b.barn) {
      for (const w of layout.barn.walls) {
        const l = { x: 0, z: 0 }, c = Math.cos(b.yaw), s = Math.sin(b.yaw), dx = w.x - b.x, dz = w.z - b.z;
        l.x = dx * c - dz * s;
        l.z = dx * s + dz * c;
        const geo = T(meterUVs(new THREE.BoxGeometry(2 * w.hx, b.wallHeight + 0.3, 2 * w.hz).translate(l.x, b.wallHeight / 2 - 0.15, l.z), 2.4));
        const mesh = new THREE.Mesh(geo, wallMat);
        mesh.castShadow = mesh.receiveShadow = true;
        g.add(mesh);
        occluders.push(mesh);
      }
      const { door } = layout.barn, t = SCALES.wallThickness;
      const lintelH = b.wallHeight - door.height;
      const lintel = new THREE.Mesh(T(meterUVs(new THREE.BoxGeometry(door.width + 0.02, lintelH, t).translate(door.localX, door.height + lintelH / 2, b.hz - t / 2), 2.4)), wallMat);
      lintel.castShadow = true;
      g.add(lintel);
      const frame = T(new THREE.BoxGeometry(0.08, door.height, t + 0.04));
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(frame, doorMat);
        post.position.set(door.localX + side * (door.width / 2 + 0.04), door.height / 2, b.hz - t / 2);
        g.add(post);
      }
      const floor = new THREE.Mesh(T(meterUVs(new THREE.BoxGeometry(2 * b.hx - 0.1, 0.06, 2 * b.hz - 0.1).translate(0, 0.03, 0), 2.4)), plankMat);
      floor.receiveShadow = true;
      g.add(floor);
      const lamp = new THREE.PointLight(0xffc98a, 14, 10, 2);
      lamp.position.set(0, b.wallHeight - 0.5, 0);
      g.add(lamp);
    } else {
      const body = new THREE.Mesh(T(meterUVs(new THREE.BoxGeometry(2 * b.hx, b.wallHeight + 0.3, 2 * b.hz).translate(0, b.wallHeight / 2 - 0.15, 0), 3)), wallMat);
      body.castShadow = body.receiveShadow = true;
      g.add(body);
      occluders.push(body);
      const glass: THREE.BufferGeometry[] = [], doors: THREE.BufferGeometry[] = [];
      const doorX = -b.hx * 0.35;
      doors.push(new THREE.BoxGeometry(1.0, SCALES.doorHeight, 0.08).translate(doorX, SCALES.doorHeight / 2, b.hz + 0.03));
      for (let k = 0; k < b.storeys; k++) {
        const y = 1.55 + 3.1 * k;
        for (let x = -b.hx + 1.3; x <= b.hx - 1.0; x += 2.3) {
          if (k > 0 || Math.abs(x - doorX) > 1.2) glass.push(new THREE.BoxGeometry(1.0, 1.25, 0.08).translate(x, y, b.hz + 0.03));
          glass.push(new THREE.BoxGeometry(1.0, 1.25, 0.08).translate(x, y, -b.hz - 0.03));
        }
        for (const sx of [-1, 1]) glass.push(new THREE.BoxGeometry(0.08, 1.25, 1.0).translate(sx * (b.hx + 0.03), y, 0));
      }
      const glassMesh = new THREE.Mesh(T(mergeGeometries(glass)), glassMat), doorMesh = new THREE.Mesh(T(mergeGeometries(doors)), doorMat);
      glass.forEach((x) => x.dispose());
      doors.forEach((x) => x.dispose());
      g.add(glassMesh, doorMesh);
    }
    const roofMat = T(roofTiles.clone());
    roofMat.color.copy(b.barn ? hsv(b.roofHue, 0.25, 0.55) : hsv(b.roofHue, 0.55, 0.62));
    const roof = new THREE.Mesh(T(gableRoof(2 * b.hx, 2 * b.hz, b.roofHeight, 0.45)), roofMat);
    roof.position.y = b.wallHeight;
    roof.castShadow = roof.receiveShadow = true;
    g.add(roof);
    group.add(g);
  };
  layout.buildings.forEach(addBuilding);

  // The parked car, at real sedan size.
  const car = buildCar({ preset: layout.car.preset, paint: hsv(layout.car.hue, 0.5, 0.55) });
  car.root.position.set(layout.car.x, height(layout.car.x, layout.car.z), layout.car.z);
  car.root.rotation.y = layout.car.yaw;
  T(car.root);
  group.add(car.root);

  // The walker: a realistic 1.75 m Kit humanoid in a rust jacket, the scene's warm focal color.
  const player = buildHumanoid(humanoidLayout({ height: SCALES.playerHeight }), { top: hsv(14, 0.62, 0.62), bottom: hsv(220, 0.25, 0.26), shoe: 0x2a2420 });
  T(player.root);
  group.add(player.root);

  // Markers: a glowing orb over a stone plinth, with a light column that signposts it from afar.
  const accent = hsv(MARKER_HUE, 0.72, 1);
  const orbGeo = T(new THREE.SphereGeometry(0.2, 24, 16)), haloGeo = T(new THREE.TorusGeometry(0.36, 0.022, 8, 48));
  const plinthGeo = T(new THREE.CylinderGeometry(0.16, 0.26, SCALES.markerHeight - 0.3, 10).translate(0, (SCALES.markerHeight - 0.3) / 2, 0));
  const ringGeo = T(new THREE.RingGeometry(0.5, 0.62, 48).rotateX(-Math.PI / 2).translate(0, 0.06, 0));
  // The column starts 3 m up, above head height, so it signposts from afar without filling a close view.
  const beamGeo = T(new THREE.CylinderGeometry(0.1, 0.28, 34, 16, 1, true).translate(0, 17 + 3, 0));
  const burstGeo = T(new THREE.TorusGeometry(0.4, 0.04, 8, 48));
  const beamTex = T(canvasTexture(8, 128, (g, w, h) => {
    const grad = g.createLinearGradient(0, h, 0, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0.9)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.35)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  }));
  const orbMat = T(new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 3.4, roughness: 0.3 }));
  const haloMat = T(new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 2.2, roughness: 0.4 }));
  const ringOn = T(new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 1.6, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -3 }));
  const ringOff = T(new THREE.MeshStandardMaterial({ color: 0x8a8f96, emissive: accent, emissiveIntensity: 0.08, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -3 }));
  const plinthMat = T(new THREE.MeshStandardMaterial({ color: 0x8c8a84, roughness: 0.85, normalMap: plaster.normalMap }));
  const beamMat = T(new THREE.MeshBasicMaterial({ color: accent, map: beamTex, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  const markers: MarkerView[] = layout.markers.map((m) => {
    const g = new THREE.Group();
    g.position.set(m.x, m.groundY, m.z);
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.castShadow = plinth.receiveShadow = true;
    const orb = new THREE.Mesh(orbGeo, orbMat), halo = new THREE.Mesh(haloGeo, haloMat), ring = new THREE.Mesh(ringGeo, ringOn), beam = new THREE.Mesh(beamGeo, beamMat);
    orb.position.y = halo.position.y = SCALES.markerHeight;
    beam.renderOrder = 2;
    const burstMaterial = T(new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    const burst = new THREE.Mesh(burstGeo, burstMaterial);
    burst.position.y = SCALES.markerHeight;
    burst.visible = false;
    g.add(plinth, orb, halo, ring, beam, burst);
    group.add(g);
    return { group: g, orb, halo, beam, ring, burst, burstMaterial, burstLeft: 0 };
  });

  const BURST = 0.7;
  return {
    group, player, markers, occluders,
    update(dt, time, collected) {
      markers.forEach((v, i) => {
        const done = collected[i] === true;
        v.orb.visible = v.halo.visible = v.beam.visible = !done;
        v.ring.material = done ? ringOff : ringOn;
        if (!done) {
          const bob = Math.sin(time * 1.8 + i * 1.3) * 0.06;
          v.orb.position.y = SCALES.markerHeight + bob;
          v.halo.position.y = SCALES.markerHeight + bob;
          v.halo.rotation.set(Math.PI / 2 + Math.sin(time * 0.9 + i) * 0.4, time * 1.2 + i, 0);
        }
        if (v.burstLeft > 0) {
          v.burstLeft = Math.max(0, v.burstLeft - dt);
          const k = 1 - v.burstLeft / BURST;
          v.burst.visible = v.burstLeft > 0;
          v.burst.scale.setScalar(1 + 4 * k);
          v.burst.rotation.x = Math.PI / 2;
          v.burstMaterial.opacity = (1 - k) * 0.9;
        }
      });
    },
    showAllVariants(on) {
      markers.forEach((v, i) => {
        v.burst.visible = on;
        v.ring.material = on && i % 2 === 0 ? ringOff : ringOn;
      });
    },
    burst(index) {
      const v = markers[index];
      if (v) { v.burstLeft = BURST; v.burst.visible = true; }
    },
    dispose() {
      group.removeFromParent();
      tracker.dispose();
    },
  };
}
