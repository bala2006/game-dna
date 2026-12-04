/**
 * Open-wheel race car geometry, built once and shared by every car (module-level cache).
 * Car-local: +Z forward, +Y up, +X left, origin on the ground between the axles. Sized from CAR_DIMS.
 */
import * as THREE from 'three';
import { CAR_DIMS } from '../contracts.js';
import {
  axleCylinder, box, disc, loft, loftStations, merge, pair, plate, revolve, rod, sampleStation, slab, smoothStations, tube, wing,
  type Prof, type Station,
} from './shapes.js';

export const FRONT_AXLE_Z = CAR_DIMS.wheelbase / 2;
export const REAR_AXLE_Z = -CAR_DIMS.wheelbase / 2;
export const FRONT_TIRE_WIDTH = 0.3;
export const REAR_TIRE_WIDTH = 0.4;
/** Steering wheel hub in car-local space and its tilt toward the driver (rad about X). */
export const STEERING_WHEEL_POS = { x: 0, y: 0.69, z: 0.12 } as const;
export const STEERING_WHEEL_TILT = 0.35;
/** Body roll/pitch pivot height (m). */
export const BODY_PIVOT_Y = 0.3;

export interface TireSet { marked: THREE.BufferGeometry; plain: THREE.BufferGeometry }

export interface CarGeometries {
  primary: THREE.BufferGeometry;
  secondary: THREE.BufferGeometry;
  carbon: THREE.BufferGeometry;
  light: THREE.BufferGeometry;
  decal: THREE.BufferGeometry;
  helmet: THREE.BufferGeometry;
  visor: THREE.BufferGeometry;
  suspension: THREE.BufferGeometry;
  /** Steering wheel in its own frame: hub at origin, face toward -Z (the driver). */
  steering: THREE.BufferGeometry;
  display: THREE.BufferGeometry;
  tireFront: TireSet;
  tireRear: TireSet;
  rimFront: THREE.BufferGeometry;
  rimRear: THREE.BufferGeometry;
}

// ---------------------------------------------------------------- body sections

const NOSE: Station[] = [
  { z: 2.74, w: 0.045, b: 0.1, t: 0.155 },
  { z: 2.55, w: 0.075, b: 0.095, t: 0.23 },
  { z: 2.25, w: 0.105, b: 0.12, t: 0.32 },
  { z: 1.85, w: 0.13, b: 0.14, t: 0.41 },
  { z: 1.45, w: 0.155, b: 0.155, t: 0.5 },
  { z: 1.05, w: 0.19, b: 0.14, t: 0.58 },
  { z: 0.7, w: 0.245, b: 0.11, t: 0.645 },
  { z: 0.4, w: 0.3, b: 0.08, t: 0.69 },
  { z: 0.2, w: 0.32, b: 0.06, t: 0.705 },
].map((s) => ({ ...s, nT: 2.6, nB: 2.2 }));

const ENGINE_COVER: Station[] = [
  { z: -0.62, w: 0.3, b: 0.06, t: 0.7 },
  { z: -0.85, w: 0.29, b: 0.06, t: 0.78 },
  { z: -1.1, w: 0.27, b: 0.07, t: 0.77 },
  { z: -1.45, w: 0.22, b: 0.09, t: 0.68 },
  { z: -1.8, w: 0.15, b: 0.12, t: 0.56 },
  { z: -2.12, w: 0.095, b: 0.17, t: 0.46 },
  { z: -2.32, w: 0.065, b: 0.21, t: 0.4 },
].map((s) => ({ ...s, nT: 2.4, nB: 3 }));

const AIRBOX: Station[] = [
  { z: -0.62, w: 0.085, b: 0.6, t: 0.86 },
  { z: -0.74, w: 0.11, b: 0.6, t: 0.92 },
  { z: -0.95, w: 0.1, b: 0.62, t: 0.905 },
  { z: -1.25, w: 0.07, b: 0.62, t: 0.84 },
  { z: -1.55, w: 0.03, b: 0.62, t: 0.74 },
].map((s) => ({ ...s, nT: 2.2, nB: 2.2 }));

const sidepod = (side: 1 | -1): Station[] =>
  [
    { z: 0.15, cx: 0.545, w: 0.15, b: 0.3, t: 0.56 },
    { z: -0.05, cx: 0.53, w: 0.2, b: 0.25, t: 0.575 },
    { z: -0.4, cx: 0.515, w: 0.21, b: 0.21, t: 0.565 },
    { z: -0.8, cx: 0.46, w: 0.2, b: 0.18, t: 0.52 },
    { z: -1.2, cx: 0.38, w: 0.16, b: 0.15, t: 0.45 },
    { z: -1.55, cx: 0.28, w: 0.11, b: 0.13, t: 0.37 },
    { z: -1.8, cx: 0.19, w: 0.06, b: 0.13, t: 0.3 },
  ].map((s) => ({ ...s, cx: s.cx * side, nT: 3.2, nB: 1.8 }));

const cockpitWall = (side: 1 | -1): Station[] =>
  [
    { z: 0.22, cx: 0.29, w: 0.05, b: 0.06, t: 0.7 },
    { z: -0.05, cx: 0.295, w: 0.05, b: 0.06, t: 0.675 },
    { z: -0.4, cx: 0.295, w: 0.05, b: 0.06, t: 0.675 },
    { z: -0.66, cx: 0.29, w: 0.05, b: 0.06, t: 0.73 },
  ].map((s) => ({ ...s, cx: s.cx * side, nT: 2.2, nB: 4 }));

const CRASH: Station[] = [
  { z: -2.15, w: 0.075, b: 0.2, t: 0.36 },
  { z: -2.5, w: 0.06, b: 0.23, t: 0.345 },
  { z: -2.74, w: 0.05, b: 0.25, t: 0.33 },
];

const deg = (d: number) => (d * Math.PI) / 180;

function buildBody(): Pick<CarGeometries, 'primary' | 'secondary' | 'carbon' | 'light' | 'decal'> {
  const noseDense = smoothStations(NOSE, 5);
  const coverDense = smoothStations(ENGINE_COVER, 4);

  // Nose tip cap in the secondary color, a few millimeters proud of the nose.
  const tip = noseDense.filter((s) => s.z >= 2.45).map((s) => ({ ...s, w: s.w + 0.004, b: s.b - 0.004, t: s.t + 0.004 }));
  tip[0] = { ...tip[0]!, z: tip[0]!.z + 0.004 };

  const fwSide = (side: 1 | -1, x0: number) => side * (x0 + (0.965 - x0) / 2);
  const flapSpan = 0.965 - 0.2;

  const finPts = [[-0.9, 0.905], [-1.3, 0.875], [-2.05, 0.8], [-2.28, 0.79], [-2.3, 0.42], [-2.0, 0.4], [-1.6, 0.55], [-1.2, 0.65], [-0.9, 0.7]] as const;
  const rearEndplate = [[-2.35, 0.3], [-2.3, 0.8], [-2.36, 0.91], [-2.47, 0.95], [-2.8, 0.95], [-2.8, 0.5], [-2.7, 0.3]] as const;
  const frontEndplate = [[2.8, 0.03], [2.8, 0.11], [2.62, 0.17], [2.4, 0.25], [2.24, 0.31], [2.17, 0.3], [2.17, 0.03]] as const;

  const primary = merge([
    loft(noseDense, 36),
    loft(coverDense, 36),
    loftStations(AIRBOX, 4, 28),
    ...pair((s) => loftStations(sidepod(s), 4, 32)),
    ...pair((s) => loftStations(cockpitWall(s), 3, 16)),
    plate(finPts, 0.012, -0.006),
    // Front wing first flap and rear wing main plane and endplates.
    ...pair((s) => wing({ chord: 0.17, thick: 0.016, aoa: deg(16), camber: 0.012, span: flapSpan, x: fwSide(s, 0.2), y: 0.095, z: 2.53 })),
    wing({ chord: 0.32, thick: 0.03, aoa: deg(8), camber: 0.025, span: 0.95, x: 0, y: 0.775, z: -2.36 }),
    plate(rearEndplate, 0.015, 0.475),
    plate(rearEndplate, 0.015, -0.49),
  ]);

  const secondary = merge([
    loft(tip, 24),
    ...pair((s) => wing({ chord: 0.15, thick: 0.013, aoa: deg(28), camber: 0.01, span: flapSpan, x: fwSide(s, 0.2), y: 0.14, z: 2.4 })),
    ...pair((s) => wing({ chord: 0.13, thick: 0.011, aoa: deg(40), camber: 0.008, span: flapSpan, x: fwSide(s, 0.2), y: 0.2, z: 2.29 })),
    // DRS flap.
    wing({ chord: 0.2, thick: 0.014, aoa: deg(30), camber: 0.01, span: 0.95, x: 0, y: 0.835, z: -2.6 }),
    // Mirror housings and the T-cam on the airbox.
    ...pair((s) => box(0.13, 0.05, 0.055, 0.47 * s, 0.69, 0.1)),
    box(0.08, 0.03, 0.1, 0, 0.935, -0.74),
  ]);

  const floorLeft: [number, number][] = [[0.22, 0.95], [0.45, 0.55], [0.72, 0.32], [0.86, 0.15], [0.86, -1.25], [0.72, -1.42], [0.56, -1.5], [0.555, -2.18], [0.5, -2.3]];
  const floorPts = [...floorLeft, ...floorLeft.slice().reverse().map(([x, z]) => [-x, z] as [number, number])];
  const strake = [[-1.75, 0.03], [-2.3, 0.03], [-2.3, 0.29], [-1.75, 0.1]] as const;

  const halo = [[0.28, 0.7, -0.66], [0.3, 0.83, -0.48], [0.29, 0.9, -0.29], [0.22, 0.93, -0.14], [0.11, 0.942, -0.07], [0, 0.945, -0.05],
    [-0.11, 0.942, -0.07], [-0.22, 0.93, -0.14], [-0.29, 0.9, -0.29], [-0.3, 0.83, -0.48], [-0.28, 0.7, -0.66]] as const;

  const carbon = merge([
    // Floor with upturned edges, edge winglets, diffuser ramp, side walls and strakes.
    slab(floorPts, 0.02, 0.03),
    ...pair((s) => plate([[0.15, 0.05], [-1.25, 0.05], [-1.25, 0.1], [-0.9, 0.085], [0.15, 0.072]], 0.01, s > 0 ? 0.85 : -0.86)),
    ...pair((s) => wing({ chord: 0.1, thick: 0.01, aoa: deg(22), camber: 0.006, span: 0.14, x: 0.64 * s, y: 0.1, z: -1.36 })),
    plate([[-1.62, 0.05], [-2.32, 0.3], [-2.32, 0.32], [-1.62, 0.07]], 1.04, -0.52),
    ...pair((s) => plate([[-1.55, 0.03], [-2.32, 0.03], [-2.32, 0.34], [-1.62, 0.08]], 0.012, s > 0 ? 0.508 : -0.52)),
    ...[-0.36, -0.18, 0.18, 0.36].map((x) => plate(strake, 0.008, x - 0.004)),
    // Front wing main plane and endplates.
    wing({ chord: 0.3, thick: 0.026, aoa: deg(3), camber: 0.02, span: 1.93, x: 0, y: 0.065, z: 2.8 }),
    plate(frontEndplate, 0.015, 0.965),
    plate(frontEndplate, 0.015, -0.98),
    // Beam wing, rear wing pylon and DRS actuator.
    wing({ chord: 0.17, thick: 0.016, aoa: deg(6), camber: 0.01, span: 0.95, x: 0, y: 0.34, z: -2.36 }),
    wing({ chord: 0.15, thick: 0.014, aoa: deg(18), camber: 0.01, span: 0.95, x: 0, y: 0.37, z: -2.52 }),
    plate([[-2.42, 0.33], [-2.56, 0.33], [-2.62, 0.79], [-2.5, 0.8]], 0.01, -0.005),
    box(0.03, 0.07, 0.06, 0, 0.84, -2.6),
    // Gearbox, crash structure, exhaust.
    box(0.2, 0.24, 0.7, 0, 0.22, -1.85),
    loftStations(CRASH, 1, 16),
    new THREE.CylinderGeometry(0.045, 0.05, 0.22, 14).rotateX(Math.PI / 2).translate(0, 0.45, -2.31),
    // Halo hoop and central pillar.
    tube(halo, 0.02, 64, 10),
    tube([[0, 0.945, -0.05], [0, 0.905, 0.08], [0, 0.8, 0.27], [0, 0.685, 0.42]], 0.019, 24, 8),
    // Cockpit tub, dash plate, seat back, headrest pads.
    box(0.49, 0.3, 0.86, 0, 0.21, -0.23),
    box(0.48, 0.38, 0.012, 0, 0.49, 0.191),
    box(0.48, 0.6, 0.1, 0, 0.36, -0.67),
    ...pair((s) => box(0.09, 0.16, 0.26, 0.215 * s, 0.63, -0.55)),
    // Intakes: sidepod inlets and airbox.
    ...pair((s) => disc(0.12, 0.07, 0.01, 0.545 * s, 0.45, 0.153)),
    disc(0.06, 0.1, 0.008, 0, 0.755, -0.618),
    // Mirror stalks and glass backs.
    ...pair((s) => rod([0.33 * s, 0.64, 0.1], [0.42 * s, 0.69, 0.1], 0.008)),
    ...pair((s) => box(0.11, 0.035, 0.004, 0.47 * s, 0.69, 0.0715)),
  ]);

  const light = merge([
    box(0.07, 0.05, 0.016, 0, 0.29, -2.75),
    ...pair((s) => box(0.02, 0.3, 0.01, s * 0.4825, 0.73, -2.8)),
  ]);

  // Number decals: nose top (reads from the front) and both sides of the shark fin.
  const noseZ = 1.5;
  const a = sampleStation(noseDense, noseZ + 0.06), bSt = sampleStation(noseDense, noseZ - 0.06);
  const slope = Math.atan2(a.t - bSt.t, 0.12); // > 0: nose top falls toward the front
  const top = sampleStation(noseDense, noseZ).t;
  const noseDecal = new THREE.PlaneGeometry(0.11, 0.13).rotateX(-Math.PI / 2 - slope).translate(0, top + 0.006, noseZ);
  const finLeft = new THREE.PlaneGeometry(0.18, 0.11).rotateY(Math.PI / 2).translate(0.0075, 0.77, -1.55);
  const finRight = new THREE.PlaneGeometry(0.18, 0.11).rotateY(-Math.PI / 2).translate(-0.0075, 0.77, -1.55);
  const decal = merge([noseDecal, finLeft, finRight]);

  return { primary, secondary, carbon, light, decal };
}

// ---------------------------------------------------------------- driver, steering, suspension

const HELMET = { x: 0, y: 0.83, z: -0.42, r: 0.125 } as const;

function buildDriver(): Pick<CarGeometries, 'helmet' | 'visor'> {
  const helmet = merge([new THREE.SphereGeometry(HELMET.r, 28, 18).scale(1, 1, 1.1).translate(HELMET.x, HELMET.y, HELMET.z)]);
  const visorShell = new THREE.SphereGeometry(HELMET.r + 0.0025, 24, 6, Math.PI / 2 - 0.85, 1.7, 1.22, 0.4)
    .scale(1, 1, 1.1).translate(HELMET.x, HELMET.y, HELMET.z);
  const collar = new THREE.CylinderGeometry(0.11, 0.12, 0.1, 18).translate(HELMET.x, 0.7, HELMET.z);
  return { helmet, visor: merge([visorShell, collar]) };
}

function buildSteering(): Pick<CarGeometries, 'steering' | 'display'> {
  const w = 0.2, h = 0.11, r = 0.025;
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.absarc(w / 2 - r, -h / 2 + r, r, -Math.PI / 2, 0, false);
  s.lineTo(w / 2, h / 2 - r);
  s.absarc(w / 2 - r, h / 2 - r, r, 0, Math.PI / 2, false);
  s.lineTo(-w / 2 + r, h / 2);
  s.absarc(-w / 2 + r, h / 2 - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-w / 2, -h / 2 + r);
  s.absarc(-w / 2 + r, -h / 2 + r, r, Math.PI, Math.PI * 1.5, false);
  const plateGeo = new THREE.ExtrudeGeometry(s, { depth: 0.028, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -0.014);
  const knobs = [[-0.07, -0.035], [0.07, -0.035], [-0.075, 0.02], [0.075, 0.02]].map(([x, y]) =>
    new THREE.CylinderGeometry(0.009, 0.009, 0.012, 10).rotateX(Math.PI / 2).translate(x!, y!, -0.019));
  const steering = merge([
    plateGeo,
    ...pair((side) => new THREE.CylinderGeometry(0.021, 0.021, 0.12, 10).translate(0.115 * side, -0.005, 0)),
    new THREE.CylinderGeometry(0.018, 0.018, 0.16, 10).rotateX(Math.PI / 2).translate(0, 0, 0.08),
    ...knobs,
  ]);
  const display = new THREE.PlaneGeometry(0.11, 0.055).rotateY(Math.PI).translate(0, 0.012, -0.0145);
  return { steering, display };
}

function buildSuspension(): THREE.BufferGeometry {
  const zf = FRONT_AXLE_Z, zr = REAR_AXLE_Z;
  const parts: THREE.BufferGeometry[] = [];
  for (const s of [1, -1] as const) {
    const fx = 0.68 * s, cx = 0.1 * s, rx = 0.6 * s, gx = 0.09 * s;
    parts.push(
      rod([cx, 0.2, zf - 0.18], [fx, 0.19, zf], 0.013), rod([cx, 0.2, zf + 0.18], [fx, 0.19, zf], 0.013),
      rod([cx, 0.36, zf - 0.18], [0.67 * s, 0.47, zf], 0.013), rod([cx, 0.36, zf + 0.18], [0.67 * s, 0.47, zf], 0.013),
      rod([0.67 * s, 0.21, zf - 0.01], [cx, 0.4, zf - 0.18], 0.012),
      rod([cx, 0.27, zf + 0.16], [fx, 0.28, zf + 0.13], 0.01),
      axleCylinder(0.13, 0.06, 0.66 * s, CAR_DIMS.wheelRadiusFront, zf, 18),
      rod([gx, 0.13, zr + 0.18], [rx, 0.17, zr], 0.013), rod([gx, 0.13, zr - 0.18], [rx, 0.17, zr], 0.013),
      rod([gx, 0.34, zr + 0.15], [rx, 0.5, zr], 0.013), rod([gx, 0.34, zr - 0.15], [rx, 0.5, zr], 0.013),
      rod([rx, 0.47, zr], [gx, 0.15, zr + 0.14], 0.012),
      rod([gx, 0.26, zr - 0.2], [rx, 0.27, zr - 0.17], 0.01),
      rod([gx, 0.3, zr], [0.62 * s, CAR_DIMS.wheelRadiusRear, zr], 0.022, 10),
      axleCylinder(0.13, 0.05, 0.585 * s, CAR_DIMS.wheelRadiusRear, zr, 18),
    );
  }
  return merge(parts);
}

// ---------------------------------------------------------------- wheels

const RUBBER = new THREE.Color(0x111214);
const STRIPE = new THREE.Color(0xe0201c); // soft compound
const LOGO = new THREE.Color(0xf2f2f2);
const LOGO_BLUR = RUBBER.clone().lerp(LOGO, 0.2);

/** Slick tire about the X axis, centered. Two white sidewall logos per side show rotation; `plain` has them blurred. */
function buildTire(R: number, W: number, rimR: number, marked: boolean): THREE.BufferGeometry {
  const h = R - rimR, cR = 0.03, hw = W / 2;
  const prof: Prof[] = [];
  const sidewall = (sgn: -1 | 1, out: boolean) => {
    // Bands by fraction of sidewall height: logos 0.1-0.28, stripe 0.36-0.6.
    const fs: [number, number][] = [[0.12, 0], [0.1, 0], [0.1, 2], [0.28, 2], [0.28, 0], [0.36, 0], [0.36, 1], [0.6, 1], [0.6, 0]];
    const list = out ? fs.slice().reverse() : fs;
    for (const [f, c] of list) prof.push({ r: rimR + f * h, a: sgn * (hw + 0.006 * Math.sin((Math.PI * f) / ((h - cR) / h))), c });
  };
  prof.push({ r: rimR, a: -hw + 0.012, c: 0 }, { r: rimR + 0.012, a: -hw, c: 0 });
  sidewall(-1, false);
  for (let k = 0; k <= 5; k++) { const t = (k / 5) * (Math.PI / 2); prof.push({ r: R - cR + cR * Math.sin(t), a: -hw + cR - cR * Math.cos(t), c: 0 }); }
  for (let k = 1; k <= 3; k++) prof.push({ r: R, a: -hw + cR + ((W - 2 * cR) * k) / 4, c: 0 });
  for (let k = 0; k <= 5; k++) { const t = (k / 5) * (Math.PI / 2); prof.push({ r: R - cR + cR * Math.cos(t), a: hw - cR + cR * Math.sin(t), c: 0 }); }
  sidewall(1, true);
  prof.push({ r: rimR + 0.012, a: hw, c: 0 }, { r: rimR, a: hw - 0.012, c: 0 });
  const logoArc = 0.55;
  return revolve(prof, 72, (slot, u) => {
    if (slot === 1) return STRIPE;
    if (slot === 2) return marked ? ((u % Math.PI) < logoArc ? LOGO : RUBBER) : LOGO_BLUR;
    return RUBBER;
  });
}

/** Covered rim (current-era wheel cover) with barrel, lip and center nut. Outer face toward +X. */
function buildRim(W: number, rimR: number): THREE.BufferGeometry {
  const hw = W / 2;
  const prof: Prof[] = [
    { r: 0, a: -hw + 0.04, c: 0 }, { r: rimR - 0.03, a: -hw + 0.04, c: 0 },
    { r: rimR - 0.005, a: -hw + 0.015, c: 0 }, { r: rimR + 0.004, a: -hw + 0.015, c: 1 }, { r: rimR + 0.004, a: -hw + 0.015, c: 1 },
    { r: rimR + 0.004, a: hw - 0.015, c: 1 }, { r: rimR + 0.004, a: hw - 0.015, c: 1 },
    { r: rimR - 0.002, a: hw - 0.012, c: 1 }, { r: rimR - 0.012, a: hw - 0.02, c: 1 }, { r: rimR - 0.012, a: hw - 0.02, c: 0 },
    { r: rimR - 0.02, a: hw - 0.028, c: 0 }, { r: 0.09, a: hw - 0.028, c: 0 }, { r: 0.06, a: hw - 0.022, c: 0 },
    { r: 0.045, a: hw - 0.022, c: 2 }, { r: 0.045, a: hw - 0.022, c: 2 }, { r: 0.045, a: hw - 0.006, c: 2 }, { r: 0.045, a: hw - 0.006, c: 2 },
    { r: 0, a: hw - 0.006, c: 2 },
  ];
  const cover = new THREE.Color(0x202226), lip = new THREE.Color(0x8a8f96), nut = new THREE.Color(0xd8b23a);
  return revolve(prof, 48, (slot) => (slot === 1 ? lip : slot === 2 ? nut : cover));
}

function buildWheels(): Pick<CarGeometries, 'tireFront' | 'tireRear' | 'rimFront' | 'rimRear'> {
  const rf = CAR_DIMS.wheelRadiusFront, rr = CAR_DIMS.wheelRadiusRear, rim = 0.235;
  return {
    tireFront: { marked: buildTire(rf, FRONT_TIRE_WIDTH, rim, true), plain: buildTire(rf, FRONT_TIRE_WIDTH, rim, false) },
    tireRear: { marked: buildTire(rr, REAR_TIRE_WIDTH, rim, true), plain: buildTire(rr, REAR_TIRE_WIDTH, rim, false) },
    rimFront: buildRim(FRONT_TIRE_WIDTH, rim),
    rimRear: buildRim(REAR_TIRE_WIDTH, rim),
  };
}

// ---------------------------------------------------------------- cache

let cache: CarGeometries | null = null;

/** Shared car geometries, built on first use. Do not dispose them per car. */
export function getCarGeometries(): CarGeometries {
  if (!cache) cache = { ...buildBody(), ...buildDriver(), ...buildSteering(), suspension: buildSuspension(), ...buildWheels() };
  return cache;
}

/** Free the shared geometries once no car uses them any more. */
export function disposeCarGeometries(): void {
  if (!cache) return;
  const c = cache;
  cache = null;
  for (const g of [c.primary, c.secondary, c.carbon, c.light, c.decal, c.helmet, c.visor, c.suspension, c.steering, c.display,
    c.tireFront.marked, c.tireFront.plain, c.tireRear.marked, c.tireRear.plain, c.rimFront, c.rimRear]) g.dispose();
}
