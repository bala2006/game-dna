/**
 * The circuit surface and its edges, all derived from the shared track samples: asphalt with a rubbered
 * racing line, edge lines, start/finish checker, grid boxes, kerbs or painted shoulders, gravel traps,
 * concrete walls with advertising boards, Armco on the inside of corners, tyre walls on the outside of the
 * tightest corners and catch fencing along the main straight.
 */
import * as THREE from 'three';
import { createNoise, createRng, deriveSeed } from '../kit/math/random/implementation.js';
import { pathFrames, ribbonGeometry, type PathFrames } from '../kit/world/world/implementation.js';
import type { Track } from '../track/track.js';
import type { WorldContext } from './context.js';
import { atlasCell } from './textures.js';
import { bandGeometry, color, dilate, groundQuad, instanced, mat, panelGeometry, planarUv } from './util.js';

/** Side 0 is the left of the race direction (lat > 0), side 1 the right. */
export const SIDE_SIGN = [1, -1] as const;
export const WALL_HEIGHT = 1.1;
/** Concrete face sits 6 cm behind the barrier line; boards, rails and tyres form the face at barrierOffset. */
const WALL_INSET = 0.06;
/** Boards and rails stand 2 cm behind the barrier line, so no piece pokes in front of it on a curve. */
const FACE = 0.02;
const WALL_THICK = 0.4;
const TYRE_DEPTH = 1.45;
const MAIN_STRAIGHT_FENCE = 190;

export interface Corner { index: number; curvature: number; radius: number; outside: 0 | 1 }

/** Per-sample decisions about what lines each edge of the track. */
export interface TrackZones {
  kerb: boolean[];
  corners: Corner[];
  gravel: [number[], number[]];
  tyre: [boolean[], boolean[]];
  ramp: [number[], number[]];
  armco: [boolean[], boolean[]];
  fence: boolean[];
  racingLine: number[];
  /** Lateral distance (unsigned) of the concrete wall face on a side at sample i. */
  wallLat(side: 0 | 1, i: number): number;
}

/** Fraction 0..1 of how deep sample i is inside a zone, reaching 1 `len` samples from its edge. */
function depth(zone: readonly boolean[], len: number): number[] {
  const n = zone.length;
  return zone.map((on, i) => {
    if (!on) return 0;
    let d = len;
    for (let k = 1; k <= len; k++) if (!zone[(i + k) % n] || !zone[(i - k + n) % n]) { d = k - 1; break; }
    return d / len;
  });
}

export function analyseTrack(track: Track): TrackZones {
  const S = track.samples, n = S.length, bo = track.barrierOffset;
  const kerb = dilate(S.map((s) => Math.abs(s.curvature) > 1 / 350), 10);
  const corners: Corner[] = [];
  for (let i = 0; i < n; i++) {
    const c = Math.abs(S[i].curvature);
    if (c < 1 / 100) continue;
    let peak = true;
    for (let k = -30; k <= 30 && peak; k++) {
      const o = Math.abs(S[(i + k + n) % n].curvature);
      if (o > c || (o === c && k < 0)) peak = false;
    }
    if (peak) corners.push({ index: i, curvature: S[i].curvature, radius: 1 / c, outside: S[i].curvature > 0 ? 1 : 0 });
  }
  const gz: [boolean[], boolean[]] = [new Array<boolean>(n).fill(false), new Array<boolean>(n).fill(false)];
  const tyre: [boolean[], boolean[]] = [new Array<boolean>(n).fill(false), new Array<boolean>(n).fill(false)];
  for (const c of corners) {
    for (let k = -20; k <= 30; k++) gz[c.outside][(c.index + k + n) % n] = true;
    if (c.radius <= 85) for (let k = -14; k <= 26; k++) tyre[c.outside][(c.index + k + n) % n] = true;
  }
  const gravel: [number[], number[]] = [depth(gz[0], 8), depth(gz[1], 8)];
  const ramp: [number[], number[]] = [depth(tyre[0], 5), depth(tyre[1], 5)];
  const avg = (i: number, r: number) => { let a = 0; for (let k = -r; k <= r; k++) a += S[(i + k + n) % n].curvature; return a / (2 * r + 1); };
  const armco: [boolean[], boolean[]] = [new Array<boolean>(n).fill(false), new Array<boolean>(n).fill(false)];
  const racingLine: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = avg(i, 15);
    if (kerb[i] && Math.abs(a) > 1 / 500) {
      const inside = a > 0 ? 0 : 1;
      if (!tyre[inside][i]) armco[inside][i] = true;
    }
    racingLine.push(4 * Math.max(-1, Math.min(1, avg(i, 30) * 300)));
  }
  const fence = S.map((s) => s.s <= MAIN_STRAIGHT_FENCE || s.s >= track.length - MAIN_STRAIGHT_FENCE);
  return {
    kerb, corners, gravel, tyre, ramp, armco, fence, racingLine,
    wallLat: (side, i) => bo + WALL_INSET + TYRE_DEPTH * ramp[side][((i % n) + n) % n],
  };
}

/** Kit ribbon between two lateral offsets (positive left), each with its own height, faces up. */
function strip(frames: PathFrames, latA: number, yA: number, latB: number, yB: number, colorOf: (i: number, lat: number) => THREE.Color, opts: { skip?: (i: number) => boolean; flatColor?: boolean; vTile?: number } = {}): THREE.BufferGeometry {
  // kit side = -lat; `from` < `to` keeps the faces up
  const [hiLat, hiY, loLat, loY] = latA > latB ? [latA, yA, latB, yB] : [latB, yB, latA, yA];
  return ribbonGeometry(frames, {
    from: -hiLat, to: -loLat, y0: hiY, y1: loY, vTile: opts.vTile ?? 3.5,
    colorOf: (i, side) => colorOf(i, -side), skip: opts.skip ?? null, flatColor: opts.flatColor ?? false,
  });
}

export function buildTrackside(ctx: WorldContext, zones: TrackZones): void {
  const { track, batches } = ctx, S = track.samples, n = S.length, hw = track.halfWidth, kw = track.kerbWidth, bo = track.barrierOffset;
  const frames = pathFrames(S.map((s) => ({ x: s.x, z: s.z })), { closed: true });
  const noise = createNoise(deriveSeed(ctx.seed, 'asphalt'));
  const rng = createRng(deriveSeed(ctx.seed, 'trackside'));

  // --- asphalt: 1 m lanes so the rubbered line and resurfaced patches show in vertex colors ---
  for (let b = 0; b < hw * 2; b++) {
    const latA = -hw + b, latB = latA + 1;
    const g = strip(frames, latA, 0, latB, 0, (i, lat) => {
      const d = lat - zones.racingLine[i], s = S[i].s;
      const rubber = 0.32 * Math.exp(-(d * d) / (2 * 1.25 * 1.25));
      const patch = noise.fbm(s / 60, lat / 9, 3, 3);
      const l = (0.86 + 0.24 * patch) * (1 - rubber) * (Math.abs(lat) > hw - 0.4 ? 0.92 : 1);
      return new THREE.Color(l, l, l * 1.01);
    }, { vTile: 6 });
    const uv = g.getAttribute('uv');
    for (let k = 0; k < uv.count; k++) uv.setX(k, (latB - uv.getX(k)) / 6); // u 0 at lat max (kit `from`), 1 at lat min
    batches.road.add(g);
  }

  // --- paint: edge lines, start/finish checker, grid boxes ---
  const white = color(0xf4f4f0);
  for (const sgn of SIDE_SIGN) batches.paint.add(strip(frames, sgn * (hw - 0.3), 0.004, sgn * hw, 0.004, () => white));
  const start = track.at(0), sq = 0.5;
  for (let c = 0; c < (hw * 2) / sq; c++) for (let r = 0; r < 3; r++) {
    const lat = -hw + sq / 2 + c * sq, along = (r - 1) * sq;
    const x = start.x + start.nx * lat + start.tx * along, z = start.z + start.nz * lat + start.tz * along;
    batches.paint.add(groundQuad(x, z, start.heading, sq, sq, 0.005), (c + r) % 2 === 0 ? 0xf4f4f0 : 0x111111);
  }
  for (const slot of track.grid) {
    const fx = Math.sin(slot.heading), fz = Math.cos(slot.heading), lx = Math.cos(slot.heading), lz = -Math.sin(slot.heading);
    const front = { x: slot.x + fx * 3.3, z: slot.z + fz * 3.3 };
    batches.paint.add(groundQuad(front.x, front.z, slot.heading, 2.6, 0.2, 0.004), white);
    for (const side of [-1, 1]) {
      const cx = front.x + lx * side * 1.22 - fx * 0.7, cz = front.z + lz * side * 1.22 - fz * 0.7;
      batches.paint.add(groundQuad(cx, cz, slot.heading, 0.16, 1.4, 0.004), white);
    }
  }

  // --- kerbs in corners, painted shoulders elsewhere ---
  const red = color(0xd0151b), kerbWhite = color(0xf0f0ec), shoulder = color(0x3f7f43);
  const stripe = (i: number) => (i % 2 === 0 ? red : kerbWhite);
  for (const sgn of SIDE_SIGN) {
    const inner = sgn * hw, mid = sgn * (hw + 0.45), outer = sgn * (hw + kw);
    const notKerb = (i: number) => !zones.kerb[i];
    batches.kerb.add(strip(frames, inner, 0.004, mid, 0.05, stripe, { skip: notKerb, flatColor: true }));
    batches.kerb.add(strip(frames, mid, 0.05, outer, 0.05, stripe, { skip: notKerb, flatColor: true }));
    batches.kerb.add(bandGeometry(track, { lat0: () => outer, lat1: () => outer, y0: -0.03, y1: 0.05, color: (i) => stripe(i), include: (i) => zones.kerb[i], facing: 'out', flatColor: true }));
    batches.kerb.add(strip(frames, inner, 0.003, outer, 0.003, () => shoulder, { skip: (i) => zones.kerb[i] }));
  }

  // --- gravel traps on the outside of the tightest corners (visual only) ---
  for (const side of [0, 1] as const) {
    const sgn = SIDE_SIGN[side], g = zones.gravel[side];
    const geo = bandGeometry(track, {
      lat0: () => sgn * (hw + kw + 0.8),
      lat1: (i) => sgn * (hw + kw + 0.8 + (bo - hw - kw - 2.0) * Math.max(0.12, g[i])),
      y0: -0.005, y1: -0.005, facing: 'up',
      color: (i, e) => { const l = 0.92 + 0.1 * Math.sin(i * 0.7 + e); return new THREE.Color(l, l, l); },
      include: (i) => g[i] > 0 && g[(i + 1) % n] > 0,
    });
    if (geo) batches.gravel.add(planarUv(geo, 3));
  }

  // --- barriers ---
  const faceBottom = color(0x8c8c87), faceTop = color(0xdedbd3), back = color(0x9a9a95), capGrey = color(0xc9c7c0);
  const tyreMatrices: THREE.Matrix4[] = [], tyreColors: THREE.Color[] = [];
  let boardCell = 0;
  for (const side of [0, 1] as const) {
    const sgn = SIDE_SIGN[side], armco = zones.armco[side], wl = (i: number) => zones.wallLat(side, i);
    const concrete = (i: number) => !armco[i];
    batches.concrete.add(bandGeometry(track, { lat0: (i) => sgn * wl(i), lat1: (i) => sgn * wl(i), y0: 0, y1: WALL_HEIGHT, facing: 'in', include: concrete, color: (_, e) => (e === 0 ? faceBottom : faceTop) }));
    batches.concrete.add(bandGeometry(track, {
      lat0: (i) => sgn * wl(i), lat1: (i) => sgn * (wl(i) + WALL_THICK), y0: WALL_HEIGHT, y1: WALL_HEIGHT, facing: 'up', include: concrete, flatColor: true,
      color: (i) => (zones.kerb[i] ? (Math.floor(i / 2) % 2 === 0 ? red : kerbWhite) : capGrey),
    }));
    batches.concrete.add(bandGeometry(track, { lat0: (i) => sgn * (wl(i) + WALL_THICK), lat1: (i) => sgn * (wl(i) + WALL_THICK), y0: 0, y1: WALL_HEIGHT, facing: 'out', include: concrete, color: () => back }));
    for (let i = 0; i < n; i++) {
      const prev = armco[(i - 1 + n) % n];
      if (armco[i] === prev) continue;
      const s = S[i], lat = sgn * (wl(i) + WALL_THICK / 2);
      batches.concrete.box(WALL_THICK, WALL_HEIGHT, 0.1, mat(s.x + s.nx * lat, WALL_HEIGHT / 2, s.z + s.nz * lat, s.heading), capGrey);
    }

    // Armco: two rails at the barrier line, posts behind
    const rail = color(0xb7bcc2), post = color(0x6b7077);
    for (const [y0, y1] of [[0.42, 0.74], [0.78, 1.1]] as const) {
      batches.metal.add(bandGeometry(track, { lat0: () => sgn * (bo + FACE), lat1: () => sgn * (bo + FACE), y0, y1, facing: 'in', include: (i) => armco[i], color: () => rail }));
      batches.metal.add(bandGeometry(track, { lat0: () => sgn * (bo + FACE + 0.04), lat1: () => sgn * (bo + FACE + 0.04), y0, y1, facing: 'out', include: (i) => armco[i], color: () => rail }));
    }
    for (let i = 0; i < n; i += 2) if (armco[i]) {
      const s = S[i], lat = sgn * (bo + 0.2);
      batches.metal.box(0.14, WALL_HEIGHT, 0.14, mat(s.x + s.nx * lat, WALL_HEIGHT / 2, s.z + s.nz * lat, s.heading), post);
    }

    // advertising boards on straight concrete sections: 8 m long, 1.5 m apart
    const step = track.length / n;
    for (let s0 = 3; s0 + 8 < track.length; s0 += 9.5) {
      let ok = true;
      for (let i = Math.floor(s0 / step); i <= Math.ceil((s0 + 8) / step) + 1 && ok; i++) {
        const k = i % n;
        if (armco[k] || zones.ramp[side][k] > 0) ok = false;
      }
      if (!ok) continue;
      const pts: { x: number; z: number }[] = [];
      for (let j = 0; j <= 4; j++) { const p = track.pointAt(s0 + j * 2); pts.push({ x: p.x + p.nx * sgn * (bo + FACE), z: p.z + p.nz * sgn * (bo + FACE) }); }
      const m = track.pointAt(s0 + 4);
      batches.ads.add(panelGeometry(pts, 0.1, 1.02, { x: -sgn * m.nx, z: -sgn * m.nz }, atlasCell(boardCell++)));
    }
    boardCell += 3;

    // tyre walls: stacks of three in up to two rows in front of the stepped-back wall
    const zone = zones.tyre[side];
    for (let i = 0; i < n; i++) {
      if (!zone[i] || zone[(i - 1 + n) % n]) continue;
      let end = i;
      while (zone[(end + 1) % n] && end - i < n) end++;
      let stack = 0;
      for (let s = S[i].s; s <= S[i].s + (end - i) * step; s += 0.7) {
        const p = track.pointAt(s), f = s / step, i0 = Math.floor(f), u = f - i0;
        const w = wl(i0) * (1 - u) + wl(i0 + 1) * u;
        for (let row = 0; row < 2; row++) {
          const c = bo + 0.36 + row * 0.7;
          if (c + 0.34 > w + 0.02) continue;
          const lat = sgn * c;
          tyreMatrices.push(mat(p.x + p.nx * lat, 0, p.z + p.nz * lat, rng.range(0, Math.PI * 2)));
          tyreColors.push(row === 0 ? (stack % 2 === 0 ? color(0xc81e1e) : color(0xe8e8e8)) : color(0x1a1a1a).multiplyScalar(rng.range(0.8, 1.2)));
        }
        stack++;
      }
      i = end;
    }
  }

  // --- catch fencing along the main straight, on top of the wall ---
  for (const sgn of SIDE_SIGN) {
    const lat = sgn * (bo + 0.15), inc = (i: number) => zones.fence[i] && zones.fence[(i + 1) % n];
    batches.fence.add(bandGeometry(track, { lat0: () => lat, lat1: () => lat, y0: WALL_HEIGHT, y1: 4.3, facing: 'in', include: inc, vTile: 0.5, color: () => white }));
    const railC = color(0x8a9098);
    batches.metal.add(bandGeometry(track, { lat0: () => lat, lat1: () => lat, y0: 4.25, y1: 4.4, facing: 'in', include: inc, color: () => railC }));
    batches.metal.add(bandGeometry(track, { lat0: () => lat + sgn * 0.03, lat1: () => lat + sgn * 0.03, y0: 4.25, y1: 4.4, facing: 'out', include: inc, color: () => railC }));
    for (let i = 0; i < n; i += 2) if (zones.fence[i]) {
      const s = S[i], pl = sgn * (bo + 0.28);
      batches.metal.box(0.1, 3.3, 0.1, mat(s.x + s.nx * pl, WALL_HEIGHT + 1.65, s.z + s.nz * pl, s.heading), railC);
    }
  }

  const tyreGeo = new THREE.CylinderGeometry(0.34, 0.34, 1, 10, 6);
  const tp = tyreGeo.getAttribute('position');
  for (let k = 0; k < tp.count; k++) {
    // narrow the seams between the three tyres of a stack (caps sit on seams too)
    const ring = Math.round((tp.getY(k) + 0.5) * 6);
    if (ring % 2 === 0) { tp.setX(k, tp.getX(k) * 0.86); tp.setZ(k, tp.getZ(k) * 0.86); }
  }
  tyreGeo.translate(0, 0.5, 0);
  tyreGeo.computeVertexNormals();
  const tyres = instanced(tyreGeo, ctx.mats.tyre, tyreMatrices, tyreColors, 'tyre-walls');
  if (tyres) { tyres.userData.minClearance = bo; tyres.receiveShadow = true; ctx.objects.push(tyres); }
}
