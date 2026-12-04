/**
 * Built structures around the circuit: grandstands with an instanced crowd, the pit building and paddock,
 * the start/finish gantry with its five light columns and timing board, a footbridge over the track,
 * marshal posts, TV camera towers, light poles and flags. Every footprint is checked against the
 * centerline (barrierOffset + 2 m minimum) and reserved so trees stay out.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LIVERIES } from '../contracts.js';
import { createRng, deriveSeed, type Rng } from '../kit/math/random/implementation.js';
import { hsv } from '../kit/rendering/stage/implementation.js';
import type { WorldContext } from './context.js';
import { atlasCell, ATLAS_ROWS } from './textures.js';
import type { TrackZones } from './trackside.js';
import { Batch, color, frame, local, mat, panelGeometry, planarUv, sideFrame, toWorld, type Frame } from './util.js';

/** Wind direction for every flag (local +X of the flag points downwind). */
const WIND = 0.65;
const RD = 0.85;

function shirt(rng: Rng): THREE.Color {
  const r = rng.next();
  if (r < 0.22) return color(LIVERIES[0].primary);
  if (r < 0.5) { const lv = rng.pick(LIVERIES); return color(rng.bool(0.7) ? lv.primary : lv.secondary); }
  if (r < 0.62) return color(0xf2f2f2);
  if (r < 0.7) return color(0x202020);
  return hsv(rng.range(0, 360), rng.range(0.4, 0.9), rng.range(0.45, 0.95));
}

function person(ctx: WorldContext, f: Frame, lx: number, ly: number, lz: number, rng: Rng, c?: THREE.Color): void {
  const s = rng.range(0.92, 1.08);
  ctx.crowd.matrices.push(local(f, lx, ly, lz, rng.range(-0.25, 0.25), s, s * rng.range(0.94, 1.06), s));
  ctx.crowd.colors.push(c ?? shirt(rng));
}

function flagPole(ctx: WorldContext, x: number, z: number, baseY: number, height: number, c: THREE.Color, rng: Rng): void {
  ctx.batches.metal.cylinder(0.05, 0.065, height, 6, mat(x, baseY + height / 2, z), 0xd4d8dc);
  ctx.flags.matrices.push(mat(x, baseY + height - 0.62, z, WIND + rng.range(-0.3, 0.3), rng.range(0.9, 1.1), 1, 1));
  ctx.flags.colors.push(c);
}

/** Advertising panel across local x0..x1 at local z, facing local -Z (facing = -1) or +Z (facing = 1). */
function panel(batch: Batch, f: Frame, x0: number, x1: number, z: number, y0: number, y1: number, facing: 1 | -1, rect: readonly [number, number, number, number]): void {
  const a = toWorld(f, x0, z), b = toWorld(f, x1, z);
  batch.add(panelGeometry([a, b], y0, y1, { x: Math.sin(f.yaw) * facing, z: Math.cos(f.yaw) * facing }, rect));
}

function lightPole(ctx: WorldContext, f: Frame, lx: number, lz: number, height: number): void {
  const B = ctx.batches;
  B.metal.cylinder(0.22, 0.34, height, 8, local(f, lx, height / 2, lz), 0x9aa0a6);
  B.metal.box(4.2, 2.2, 0.4, local(f, lx, height + 0.8, lz - 0.3), 0x3a3e44);
  B.metal.box(3.8, 1.8, 0.05, local(f, lx, height + 0.8, lz - 0.52), 0xe8eef2);
}

interface StandSpec { length: number; rows: number; upperRows: number; seat: THREE.ColorRepresentation; cell: number }

const standDepth = (s: StandSpec): number => (s.upperRows > 0 ? 0.4 + s.rows * RD + 1.2 + s.upperRows * RD : 0.4 + s.rows * RD);

/** A grandstand in frame `f`: local x along the front, local +Z away from the track, rows rising backwards. */
function grandstand(ctx: WorldContext, f: Frame, spec: StandSpec, rng: Rng): void {
  const B = ctx.batches, L = spec.length, seat = color(spec.seat);
  const light = 0xc3c0b8, mid = 0xb3b0a8, dark = 0x6f6c66;
  let cell = spec.cell;
  // front wall with fascia boards
  B.concrete.box(L, 1.3, 0.4, local(f, 0, 0.65, 0.2), light);
  for (let x = -L / 2; x + 10.4 <= L / 2 + 0.01; x += 10.4) panel(B.ads, f, x + 0.2, x + 10.2, -0.01, 0.12, 1.22, -1, atlasCell(cell++));
  const row = (zr: number, yr: number, bottom: number, r: number) => {
    B.concrete.box(L, yr - bottom, RD, local(f, 0, (yr + bottom) / 2, zr + RD / 2), r % 2 ? light : mid);
    const tint = seat.clone().multiplyScalar(r % 2 ? 1 : 0.88);
    B.concrete.box(L, 0.42, 0.4, local(f, 0, yr + 0.21, zr + RD - 0.22), tint);
    for (let x = -L / 2 + 0.5; x < L / 2 - 0.4; x += 0.75) if (rng.bool(0.74)) person(ctx, f, x + rng.range(-0.1, 0.1), yr, zr + RD - 0.5, rng);
  };
  for (let r = 0; r < spec.rows; r++) row(0.4 + r * RD, 1.3 + r * 0.42, 0, r);
  let zEnd = 0.4 + spec.rows * RD, top = 1.3 + (spec.rows - 1) * 0.42;
  if (spec.upperRows > 0) {
    const z2 = zEnd + 1.2, base2 = top + 3.2, under = base2 - 1.8;
    B.concrete.box(L, top, 1.2, local(f, 0, top / 2, zEnd + 0.6), mid); // concourse floor
    B.concrete.box(L, under - top, 0.3, local(f, 0, (under + top) / 2, z2 + 2.2), 0x2c2d30); // shaded concourse
    for (let x = -L / 2 + 6; x < L / 2; x += 15) B.concrete.box(0.5, under - top, 0.5, local(f, x, (under + top) / 2, z2 + 0.3), light);
    for (let x = -L / 2; x + 10.4 <= L / 2 + 0.01; x += 10.4) panel(B.ads, f, x + 0.2, x + 10.2, z2 - 0.01, under + 0.1, under + 1.4, -1, atlasCell(cell++));
    for (let r = 0; r < spec.upperRows; r++) row(z2 + r * RD, base2 + r * 0.5, under, r);
    zEnd = z2 + spec.upperRows * RD;
    top = base2 + (spec.upperRows - 1) * 0.5;
  }
  const wallH = top + 3.2;
  B.concrete.box(L, wallH, 0.5, local(f, 0, wallH / 2, zEnd + 0.25), dark);
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      const z0 = (zEnd * k) / 3, z1 = (zEnd * (k + 1)) / 3 + 0.5, h = 1.6 + ((wallH - 1.6) * (k + 1)) / 3;
      B.concrete.box(0.5, h, z1 - z0, local(f, sx * (L / 2 + 0.25), h / 2, (z0 + z1) / 2), light);
    }
  }
  // cantilever roof, raised at the front
  const roofY = top + 4.4, roofD = zEnd + 3, pitch = 0.07, roofZ = zEnd + 0.5 - roofD / 2;
  B.metal.box(L + 2, 0.35, roofD, local(f, 0, roofY, roofZ, 0, 1, 1, 1, pitch), 0xe9ecef);
  const frontY = roofY + (roofD / 2) * Math.sin(pitch), backY = roofY - (roofD / 2) * Math.sin(pitch);
  for (let x = -L / 2; x <= L / 2 + 0.01; x += 12) B.metal.box(0.5, backY, 0.5, local(f, x, backY / 2, zEnd + 0.8), 0xa7adb3);
  for (let x = -L / 2 + 18; x < L / 2 - 6; x += 36) B.metal.box(0.22, frontY - 1.3, 0.22, local(f, x, 1.3 + (frontY - 1.3) / 2, 0.7), 0xa7adb3);
  for (let x = -L / 2 + 1; x + 12 <= L / 2 + 1; x += 12.4) panel(B.ads, f, x, x + 12, roofZ - roofD / 2 - 0.2, frontY - 1.2, frontY + 0.3, -1, atlasCell(cell++));
  for (let x = -L / 2 + 8; x < L / 2; x += 20) {
    const p = toWorld(f, x, zEnd + 0.5);
    flagPole(ctx, p.x, p.z, backY + 0.2, 4, shirt(rng), rng);
  }
  for (let x = -L / 2 + 15; x < L / 2; x += 50) lightPole(ctx, f, x, zEnd + 9, 22);
  ctx.place.reserve(f, -L / 2 - 1, L / 2 + 1, -2, zEnd + 10);
}

/** Tries to place a stand beside sample `index` on the side of `lat`; returns false when no clear spot exists. */
function placeStand(ctx: WorldContext, index: number, lat: number, spec: StandSpec, rng: Rng): boolean {
  const min = ctx.track.barrierOffset + 2.5, depth = standDepth(spec);
  const f = ctx.place.clear(sideFrame(ctx.track, index, lat), -spec.length / 2 - 1, spec.length / 2 + 1, -3, depth + 1, min, 25);
  if (!f) return false;
  grandstand(ctx, f, spec, rng);
  return true;
}

function pitBuilding(ctx: WorldContext, index: number, rng: Rng): void {
  const B = ctx.batches, bo = ctx.track.barrierOffset, G = 14, GW = 15, L = G * GW + 16;
  const f = ctx.place.clear(sideFrame(ctx.track, index, bo + 5), -L / 2 - 2, L / 2 + 2, -3, 20, bo + 2.5, 20);
  if (!f) return;
  const whiteC = 0xebebe8;
  B.concrete.box(L, 6, 18, local(f, 0, 3, 9), whiteC);
  for (let g = 0; g < G; g++) {
    const x = -L / 2 + 8 + GW / 2 + g * GW, lv = LIVERIES[Math.floor((g * LIVERIES.length) / G)];
    B.concrete.box(12.6, 4.6, 0.3, local(f, x, 2.3, -0.1), 0x17191c);
    B.concrete.box(12.0, 0.06, 6, local(f, x, 0.03, 3), 0x2a2c30); // garage floor apron
    B.concrete.box(13.6, 0.9, 0.36, local(f, x, 5.15, -0.14), lv.primary);
    B.concrete.box(13.6, 0.22, 0.38, local(f, x, 4.62, -0.15), lv.secondary);
    B.concrete.box(1.0, 6, 0.5, local(f, x - GW / 2, 3, -0.2), whiteC);
  }
  B.concrete.box(L + 1, 0.5, 20.5, local(f, 0, 6.25, 9), 0xd6d6d2);
  B.glass.box(L, 3.6, 16, local(f, 0, 8.3, 9.5), 0x7d9cb5);
  for (let x = -L / 2; x <= L / 2 + 0.01; x += 6) B.concrete.box(0.3, 3.6, 0.3, local(f, x, 8.3, 1.4), 0xd6d6d2);
  B.concrete.box(L + 1, 0.5, 20.5, local(f, 0, 10.35, 9), 0xd6d6d2);
  B.glass.box(L - 24, 3.4, 14, local(f, 0, 12.3, 10.5), 0x5f84a2);
  B.metal.box(L + 4, 0.35, 23, local(f, 0, 14.25, 8.5), 0xf0f1f2);
  for (let x = -L / 2 + 12; x < L / 2; x += 24) B.metal.box(0.35, 3.9, 0.35, local(f, x, 12.35, 3), 0xb0b5ba);
  const boards = [0, 4, 1];
  boards.forEach((cell, k) => {
    const cx = (k - 1) * 72;
    B.metal.box(33, 4.4, 0.4, local(f, cx, 16.6, -2.0), 0x2a2d31);
    panel(B.ads, f, cx - 16, cx + 16, -2.22, 14.6, 18.6, -1, atlasCell(cell));
  });
  LIVERIES.forEach((lv, k) => {
    for (const off of [-4, 4]) {
      const p = toWorld(f, -L / 2 + 20 + k * ((L - 40) / (LIVERIES.length - 1)) + off, -1.5);
      flagPole(ctx, p.x, p.z, 14.45, 4.5, color(off < 0 ? lv.primary : lv.secondary), rng);
    }
  });
  // paddock: asphalt, team trucks, motorhomes, light poles
  const pad = new THREE.PlaneGeometry(L, 70).rotateX(-Math.PI / 2).applyMatrix4(local(f, 0, 0.002, 56));
  B.road.add(planarUv(pad, 6), 0xe0e0e0);
  LIVERIES.forEach((lv, k) => {
    const x = -L / 2 + 18 + k * ((L - 36) / (LIVERIES.length - 1));
    for (const dx of [-3, 3]) {
      B.concrete.box(2.5, 4, 13.6, local(f, x + dx, 2.2, 42), 0xf4f4f4);
      B.concrete.box(2.52, 0.7, 13.62, local(f, x + dx, 2.4, 42), lv.primary);
      B.concrete.box(2.5, 3.2, 2.4, local(f, x + dx, 1.8, 34), lv.primary);
      B.glass.box(2.3, 1.0, 0.1, local(f, x + dx, 2.6, 32.78), 0x334455);
    }
    B.concrete.box(14, 6.4, 9, local(f, x, 3.2, 66), 0xf0f0f0);
    B.glass.box(14.1, 1.6, 9.1, local(f, x, 4.6, 66), 0x2d4a63);
    B.concrete.box(14.2, 0.5, 9.2, local(f, x, 6.6, 66), lv.primary);
  });
  for (let x = -L / 2 + 10; x < L / 2; x += 55) lightPole(ctx, f, x, 93, 20);
  ctx.place.reserve(f, -L / 2 - 2, L / 2 + 2, -3, 96);
}

function gantry(ctx: WorldContext): void {
  const { track, mats } = ctx, s0 = track.at(0), bo = track.barrierOffset;
  const f = frame(s0.x + s0.tx * 1.5, s0.z + s0.tz * 1.5, s0.heading); // local +X = left, +Z = race direction
  const metal = new Batch(), ads = new Batch(), dark = 0x2b2f35, frameC = 0x4a5058;
  const px = bo + 2.6;
  for (const sx of [-1, 1]) {
    metal.box(0.9, 12, 0.9, local(f, sx * px, 6, 0), dark);
    metal.box(1.6, 0.6, 1.6, local(f, sx * px, 0.3, 0), 0x8d8d88);
  }
  for (const y of [7.15, 8.85]) for (const z of [-0.55, 0.55]) metal.box(px * 2 + 0.9, 0.25, 0.25, local(f, 0, y, z), frameC);
  for (let x = -px; x <= px + 0.01; x += 2.6) for (const z of [-0.55, 0.55]) metal.box(0.16, 1.7, 0.16, local(f, x, 8, z), frameC);
  for (let k = 0; k < 4; k++) {
    const x0 = -px + 0.6 + k * ((2 * px - 1.2) / 4), x1 = x0 + (2 * px - 1.2) / 4 - 0.3;
    panel(ads, f, x0, x1, -0.68, 7.35, 8.65, -1, atlasCell(k * 2));
    panel(ads, f, x0, x1, 0.68, 7.35, 8.65, 1, atlasCell(k * 2 + 1));
  }
  // light housing below the beam, five columns
  metal.box(7.8, 1.6, 0.56, local(f, 0, 6.1, 0), 0x0c0c0e);
  for (const x of [-3.2, 3.2]) metal.box(0.12, 0.5, 0.12, local(f, x, 7.05, 0), frameC);
  ctx.lights.length = 0;
  for (let k = 0; k < 5; k++) {
    const x = 3 - 1.5 * k; // left to right as seen from the grid (viewer's left is +X)
    const discs: THREE.BufferGeometry[] = [];
    for (const y of [6.5, 5.75]) {
      discs.push(new THREE.CircleGeometry(0.27, 20).rotateY(Math.PI).applyMatrix4(local(f, x, y, -0.3)));
      discs.push(new THREE.CircleGeometry(0.27, 20).applyMatrix4(local(f, x, y, 0.3)));
      for (const z of [-0.42, 0.42]) metal.box(0.66, 0.05, 0.26, local(f, x, y + 0.33, z), 0x0c0c0e);
    }
    const geo = mergeGeometries(discs, false);
    for (const d of discs) d.dispose();
    if (!geo) continue;
    geo.computeBoundingSphere();
    const m = new THREE.MeshStandardMaterial({ name: `world-start-light-${k}`, color: 0x2a0606, emissive: new THREE.Color(1, 0.06, 0.03), emissiveIntensity: 0, roughness: 0.25 });
    const mesh = new THREE.Mesh(geo, m);
    mesh.name = `start-light-${k}`;
    mesh.userData.worldPart = 'gantry';
    mesh.matrixAutoUpdate = false;
    ctx.lights.push(m);
    ctx.objects.push(mesh);
  }
  // timing board above the beam, facing the grid; sponsor on the back
  for (const x of [-4.5, 4.5]) metal.box(0.3, 0.6, 0.3, local(f, x, 9.25, 0), frameC);
  metal.box(12.4, 4.4, 0.3, local(f, 0, 11.6, 0), 0x15171a);
  const a = toWorld(f, -6, -0.17), b = toWorld(f, 6, -0.17);
  const timing = new THREE.Mesh(panelGeometry([a, b], 9.6, 13.6, { x: -Math.sin(f.yaw), z: -Math.cos(f.yaw) }, [0, 0, 1, 1]), mats.timing);
  timing.name = 'timing-board';
  timing.userData.worldPart = 'gantry';
  timing.matrixAutoUpdate = false;
  ctx.objects.push(timing);
  panel(ads, f, -6, 6, 0.17, 10.85, 12.35, 1, atlasCell(4));
  for (const [batch, material, name] of [[metal, ctx.mats.metal, 'gantry-frame'], [ads, ctx.mats.ads, 'gantry-boards']] as const) {
    const mesh = batch.mesh(material, name, 'gantry');
    if (mesh) { mesh.castShadow = true; ctx.objects.push(mesh); }
  }
  ctx.place.reserve(f, -px - 2, px + 2, -2, 2, 1);
}

function bridge(ctx: WorldContext, zones: TrackZones): void {
  const { track } = ctx, S = track.samples, n = S.length;
  let best = -1, bestScore = Infinity;
  for (let i = Math.floor(n * 0.25); i < Math.floor(n * 0.85); i++) {
    if (zones.fence[i]) continue;
    let worst = 0;
    for (let k = -20; k <= 20; k++) worst = Math.max(worst, Math.abs(S[(i + k + n) % n].curvature));
    if (worst < bestScore) { bestScore = worst; best = i; }
  }
  if (best < 0) return;
  const s = S[best], f = frame(s.x, s.z, s.heading); // local +X = left
  const concrete = new Batch(), metal = new Batch(), ads = new Batch();
  const half = track.barrierOffset + 8, deckY = 6.8;
  concrete.box(half * 2, 0.6, 3.4, local(f, 0, deckY, 0), 0xcfcfca);
  for (const z of [-1.62, 1.62]) {
    metal.box(half * 2, 0.08, 0.1, local(f, 0, deckY + 1.4, z), 0xc0c4c8);
    for (let x = -half; x <= half + 0.01; x += 2) metal.box(0.06, 1.1, 0.06, local(f, x, deckY + 0.85, z), 0xc0c4c8);
  }
  metal.box(half * 2, 0.15, 3.6, local(f, 0, deckY + 3.1, 0), 0x9aa0a6);
  for (let x = -half; x <= half + 0.01; x += 6) for (const z of [-1.6, 1.6]) metal.box(0.12, 2.1, 0.12, local(f, x, deckY + 1.95, z), 0x9aa0a6);
  for (let k = 0; k < 3; k++) {
    const x0 = -18 + k * 12.2;
    panel(ads, f, x0, x0 + 11.8, -1.75, deckY - 0.3, deckY + 1.2, -1, atlasCell(k + 5));
    panel(ads, f, x0, x0 + 11.8, 1.75, deckY - 0.3, deckY + 1.2, 1, atlasCell(k + 2));
  }
  for (const sx of [-1, 1]) {
    concrete.box(5, deckY + 1.8, 5, local(f, sx * (half + 2.5), (deckY + 1.8) / 2, 0), 0xd9d6cf);
    metal.box(5.6, 0.3, 5.6, local(f, sx * (half + 2.5), deckY + 1.95, 0), 0x50565e);
    ctx.place.reserve(f, sx > 0 ? half : -half - 5, sx > 0 ? half + 5 : -half, -2.5, 2.5);
  }
  for (const [batch, material, name] of [[concrete, ctx.mats.concrete, 'bridge-structure'], [metal, ctx.mats.metal, 'bridge-frame'], [ads, ctx.mats.ads, 'bridge-banner']] as const) {
    const mesh = batch.mesh(material, name, 'bridge');
    if (mesh) { mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.bridgeIndex = best; ctx.objects.push(mesh); }
  }
}

function marshalPosts(ctx: WorldContext, rng: Rng): void {
  const { track, place, batches: B } = ctx, bo = track.barrierOffset, step = track.length / track.samples.length;
  let side = 1;
  for (let s = 140; s < track.length - 80; s += 250) {
    side = -side;
    const idx = Math.round(s / step) % track.samples.length;
    const f = place.clear(sideFrame(track, idx, side * (bo + 2.8)), -1.4, 2.2, 0, 2.6, bo + 2.5, 6);
    if (!f) continue;
    B.concrete.box(2.4, 2.4, 2.4, local(f, 0, 1.2, 1.3), 0xf3f3f1);
    B.concrete.box(2.9, 0.22, 2.9, local(f, 0, 2.5, 1.3), 0xff7a00);
    B.glass.box(2.0, 0.8, 0.06, local(f, 0, 1.6, 0.08), 0x2f4a60);
    const p = toWorld(f, 1.8, 0.6);
    flagPole(ctx, p.x, p.z, 0, 3.6, rng.bool(0.5) ? color(0xffd400) : color(0x1fa340), rng);
    person(ctx, f, -0.6, 0, 0.4, rng, color(0xff7a00));
    place.reserve(f, -1.4, 2.2, 0, 2.6, 1.5);
  }
}

function cameraTowers(ctx: WorldContext, rng: Rng): void {
  const { track, place, batches: B } = ctx, S = track.samples, n = S.length, bo = track.barrierOffset;
  for (const t of [0.07, 0.2, 0.34, 0.47, 0.61, 0.75, 0.86]) {
    const idx = Math.floor(n * t);
    let a = 0;
    for (let k = -20; k <= 20; k++) a += S[(idx + k + n) % n].curvature;
    const sgn = a >= 0 ? 1 : -1;
    const f = place.clear(sideFrame(track, idx, sgn * (bo + 4)), -1.8, 1.8, 0, 3.6, bo + 2.5, 8);
    if (!f) continue;
    const H = 9;
    for (const x of [-1.5, 1.5]) for (const z of [0.3, 3.3]) B.metal.box(0.14, H, 0.14, local(f, x, H / 2, z), 0x9da3a9);
    for (const y of [3, 6, H]) B.metal.box(3.3, 0.14, 3.3, local(f, 0, y, 1.8), 0x7d838a);
    for (const y of [1.5, 4.5, 7.5]) for (const z of [0.3, 3.3]) B.metal.box(3.1, 0.08, 0.08, local(f, 0, y, z, 0, 1, 1, 1), 0x9da3a9);
    B.metal.box(3.3, 0.06, 0.06, local(f, 0, H + 1, 0.15), 0xffcc00);
    B.metal.box(0.5, 0.5, 0.95, local(f, 0, H + 0.85, 1.0), 0x1d1f22);
    B.metal.cylinder(0.13, 0.13, 0.5, 10, local(f, 0, H + 0.9, 0.3, 0, 1, 1, 1, Math.PI / 2), 0x0d0d0f);
    B.metal.cylinder(0.05, 0.05, 0.6, 6, local(f, 0, H + 0.3, 1.0), 0x2b2b2b);
    person(ctx, f, 0.5, H + 0.07, 1.8, rng, color(0x1d3d7a));
    place.reserve(f, -1.8, 1.8, 0, 3.6, 2);
  }
}

export function buildStructures(ctx: WorldContext, zones: TrackZones): void {
  const { track } = ctx, bo = track.barrierOffset;
  const rng = createRng(deriveSeed(ctx.seed, 'structures'));
  gantry(ctx);
  bridge(ctx, zones);
  // main straight runs along +Z at x = 0; the infield (+X, track-left) holds the pits, the outside the stands
  const pit = track.project(0, -40).index;
  pitBuilding(ctx, pit, rng);
  const seats = [0xc81e2a, 0x1e3cff, 0x00694a, 0x2a7fff, 0xff8000];
  let cell = 0;
  for (const zc of [-225, 0, 225]) {
    const idx = track.project(0, zc).index;
    placeStand(ctx, idx, -(bo + 4), { length: 200, rows: 14, upperRows: 10, seat: seats[cell % seats.length], cell: cell * 3 }, rng);
    cell++;
  }
  // corner stands on the outside of the tightest corners, at most three, well apart
  const picked: number[] = [];
  const corners = zones.corners.slice().sort((a, b) => a.radius - b.radius);
  for (const c of corners) {
    if (picked.length >= 3) break;
    if (picked.some((p) => Math.min(Math.abs(p - c.index), track.samples.length - Math.abs(p - c.index)) < 150)) continue;
    const lat = (c.outside === 0 ? 1 : -1) * (bo + 6);
    if (placeStand(ctx, c.index, lat, { length: 110, rows: 16, upperRows: 0, seat: seats[(cell + picked.length) % seats.length], cell: (picked.length * 3 + 1) % ATLAS_ROWS }, rng)) picked.push(c.index);
  }
  marshalPosts(ctx, rng);
  cameraTowers(ctx, rng);
}
