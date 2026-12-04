/**
 * AI racing driver. No three.js. Produces DriveInput only; never writes CarState.
 *
 * Plan (once per track, cached): a minimum-curvature racing line (lateral offset per centerline sample,
 * within +-(halfWidth - LINE_MARGIN)), which gives outside-inside-outside through corners, and its curvature.
 * Plan (per driver): a speed profile from the contract grip limits, scaled by skill.
 * Drive (per tick): pure pursuit toward a lookahead point on the line, a yaw-rate trim that adapts to the
 * sim's real steering response, and a feed-forward + P speed controller.
 * Decide (every DECIDE_TICKS, staggered by car id): racecraft (pass side, following gap, side contact),
 * seeded mistakes for low skill. Modes: race -> recover (off line / off track / spun) -> reverse (stuck).
 */
import type { CarState, DriveInput } from '../contracts';
import { CAR_DIMS, TOP_SPEED, brakingDecelLimit, lateralGripLimit } from '../contracts';
import type { Track } from '../track/track';
import { createRng, deriveSeed, type Rng } from '../kit/math/random/implementation';

/** Racing line stays this far inside the road edge (m). */
export const LINE_MARGIN = 1.3;
/** Assumed front-wheel angle at steer = 1 (rad). */
export const MAX_STEER_ANGLE = 0.3;
/** Forward-pass acceleration used by the speed profile (m/s^2). */
export const PROFILE_ACCEL = 12;
/** Racecraft decisions run every this many ticks. */
export const DECIDE_TICKS = 6;
/** Cars ahead within this distance (m) are considered for following/passing. */
export const TRAFFIC_RANGE = 40;
/** Center-to-center lateral distance (m) we keep from a car we pass or run alongside. */
export const PASS_CLEARANCE = 2.8;
/** Rubber band strength relative to the player (fraction of target speed). */
export const RUBBER_BAND = 0.02;
/** Max lateral speed of a racecraft lane change (m/s). */
export const LANE_RATE = 3.5;
/** A pass that has not completed after this many seconds is abandoned. */
export const PASS_GIVE_UP = 8;

export interface RacingLine {
  /** Lateral offset per track sample (m, positive = left). */
  offset: Float64Array;
  /** Signed curvature of the line per sample (1/m, positive = left). */
  curvature: Float64Array;
  /** Line arc length from sample i to i+1 (m). */
  ds: Float64Array;
  /** Max |offset| allowed. */
  limit: number;
}

export type AIMode = 'race' | 'recover' | 'reverse';
export type MistakeKind = 'none' | 'lift' | 'wide';

export interface AIDriver {
  readonly carId: number;
  readonly skill: number;
  readonly seed: number;
  /** Fraction of the contract grip limits the profile uses (0.90..0.985). */
  readonly gripScale: number;
  readonly line: RacingLine;
  /** Target speed per sample (m/s). */
  readonly speedProfile: Float64Array;
  mode: AIMode;
  modeTime: number;
  /** Racecraft lane (absolute lateral offset, m) the driver blends toward, and its blend weight 0..1. */
  lane: number;
  laneWeight: number;
  /** Lane racecraft asks for, or null to follow the racing line. */
  laneTarget: number | null;
  /** Car being passed and the side (+1 left, -1 right). */
  passTargetId: number;
  passSide: number;
  /** Seconds spent on the current pass, and the wait before the next one. */
  passTime: number;
  passCooldown: number;
  /** Speed cap from following traffic (m/s), Infinity when free. */
  followSpeed: number;
  /** Learned steer correction from yaw-rate error. */
  steerTrim: number;
  stuckTime: number;
  sinceImpact: number;
  mistake: MistakeKind;
  mistakeTime: number;
  mistakeAmount: number;
  tick: number;
  lastHeading: number;
  hasLastHeading: boolean;
  readonly rng: Rng;
  readonly last: DriveInput;
}

const lineCache = new WeakMap<Track, RacingLine>();

const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v);
const wrapAngle = (a: number): number => Math.atan2(Math.sin(a), Math.cos(a));

/** One resolution level of the projected Gauss-Seidel minimum-curvature solve. */
function solveLevel(track: Track, m: number, init: (s: number) => number, iters: number, limit: number, omega: number): Float64Array {
  const cx = new Float64Array(m), cz = new Float64Array(m), nx = new Float64Array(m), nz = new Float64Array(m), off = new Float64Array(m);
  const step = track.length / m;
  for (let j = 0; j < m; j++) {
    const p = track.pointAt(j * step);
    cx[j] = p.x; cz[j] = p.z; nx[j] = p.nx; nz[j] = p.nz;
    off[j] = clamp(init(j * step), -limit, limit);
  }
  const px = (j: number) => cx[j] + nx[j] * off[j];
  const pz = (j: number) => cz[j] + nz[j] * off[j];
  for (let it = 0; it < iters; it++) {
    for (let i = 0; i < m; i++) {
      const a = (i - 2 + m) % m, b = (i - 1 + m) % m, c = (i + 1) % m, d = (i + 2) % m;
      const ax = px(a), az = pz(a), bx = px(b), bz = pz(b), qx = px(c), qz = pz(c), dx = px(d), dz = pz(d);
      const r0x = bx - 2 * cx[i] + qx, r0z = bz - 2 * cz[i] + qz;
      const r1x = ax - 2 * bx + cx[i], r1z = az - 2 * bz + cz[i];
      const r2x = cx[i] - 2 * qx + dx, r2z = cz[i] - 2 * qz + dz;
      const o = (2 * (nx[i] * r0x + nz[i] * r0z) - (nx[i] * r1x + nz[i] * r1z) - (nx[i] * r2x + nz[i] * r2z)) / 6;
      off[i] = clamp(off[i] + omega * (o - off[i]), -limit, limit);
    }
  }
  return off;
}

function sampler(arr: Float64Array, length: number): (s: number) => number {
  const m = arr.length, step = length / m;
  return (s: number) => {
    let f = (s % length) / step;
    if (f < 0) f += m;
    const i0 = Math.floor(f) % m, u = f - Math.floor(f);
    return arr[i0] + (arr[(i0 + 1) % m] - arr[i0]) * u;
  };
}

/** Minimum-curvature racing line for `track` (cached per track object). */
export function computeRacingLine(track: Track): RacingLine {
  const cached = lineCache.get(track);
  if (cached) return cached;
  const n = track.samples.length;
  const limit = Math.max(0, track.halfWidth - LINE_MARGIN);
  let init: (s: number) => number = () => 0;
  const levels: Array<[number, number, number]> = [[24, 3000, 1.6], [12, 1200, 1.5], [6, 500, 1.3]];
  for (const [spacing, iters, omega] of levels) {
    const m = Math.max(16, Math.round(track.length / spacing));
    if (m >= n) break;
    init = sampler(solveLevel(track, m, init, iters, limit, omega), track.length);
  }
  const raw = solveLevel(track, n, init, 300, limit, 1.2);
  // light smoothing to remove clamp kinks
  const offset = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    let acc = 0;
    for (let k = -2; k <= 2; k++) acc += raw[(i + k + n) % n];
    offset[i] = clamp(acc / 5, -limit, limit);
  }
  const lx = new Float64Array(n), lz = new Float64Array(n), ds = new Float64Array(n), hd = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const s = track.samples[i];
    lx[i] = s.x + s.nx * offset[i];
    lz[i] = s.z + s.nz * offset[i];
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, p = (i - 1 + n) % n;
    ds[i] = Math.hypot(lx[j] - lx[i], lz[j] - lz[i]);
    hd[i] = Math.atan2(lx[j] - lx[p], lz[j] - lz[p]);
  }
  const rawK = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    let arc = 0;
    for (let k = -3; k < 3; k++) arc += ds[(i + k + n) % n];
    rawK[i] = wrapAngle(hd[(i + 3) % n] - hd[(i - 3 + n) % n]) / Math.max(1e-3, arc);
  }
  const curvature = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    let acc = 0;
    for (let k = -4; k <= 4; k++) acc += rawK[(i + k + n) % n];
    curvature[i] = acc / 9;
  }
  const line: RacingLine = { offset, curvature, ds, limit };
  lineCache.set(track, line);
  return line;
}

/** Speed profile over the line: grip-limited corner speeds, then braking (backward) and acceleration (forward) passes. */
export function computeSpeedProfile(line: RacingLine, gripScale: number): Float64Array {
  const n = line.offset.length;
  const v = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const k = Math.max(1e-6, Math.abs(line.curvature[i]));
    let s = TOP_SPEED;
    for (let it = 0; it < 30; it++) s = Math.min(TOP_SPEED, Math.sqrt((gripScale * lateralGripLimit(s)) / k));
    v[i] = s;
  }
  for (let pass = 0; pass < 2; pass++) {
    for (let i = n - 1; i >= 0; i--) {
      const j = (i + 1) % n, vj = v[j];
      const latUse = (vj * vj * Math.abs(line.curvature[i])) / (gripScale * lateralGripLimit(vj));
      const dec = gripScale * brakingDecelLimit(vj) * Math.sqrt(Math.max(0.09, 1 - latUse * latUse));
      v[i] = Math.min(v[i], Math.sqrt(vj * vj + 2 * dec * line.ds[i]));
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      v[j] = Math.min(v[j], Math.sqrt(v[i] * v[i] + 2 * PROFILE_ACCEL * line.ds[i]));
    }
  }
  return v;
}

export function createAIDriver(car: CarState, track: Track, skill: number, seed: number): AIDriver {
  const sk = clamp(Number.isFinite(skill) ? skill : 0.5, 0, 1);
  const gripScale = 0.9 + 0.085 * sk;
  const line = computeRacingLine(track);
  return {
    carId: car.id, skill: sk, seed, gripScale, line, speedProfile: computeSpeedProfile(line, gripScale),
    mode: 'race', modeTime: 0, lane: 0, laneWeight: 0, laneTarget: null, passTargetId: -1, passSide: 0, passTime: 0, passCooldown: 0, followSpeed: Infinity,
    steerTrim: 0, stuckTime: 0, sinceImpact: 99, mistake: 'none', mistakeTime: 0, mistakeAmount: 0,
    tick: 0, lastHeading: car.heading, hasLastHeading: false,
    rng: createRng(deriveSeed(seed, `ai.${car.id}`)), last: { steer: 0, throttle: 0, brake: 0 },
  };
}

function at(arr: Float64Array, track: Track, s: number): number {
  const n = arr.length;
  let f = (s % track.length) / (track.length / n);
  if (f < 0) f += n;
  const i0 = Math.floor(f) % n, u = f - Math.floor(f);
  return arr[i0] + (arr[(i0 + 1) % n] - arr[i0]) * u;
}

function signedAlong(track: Track, from: number, to: number): number {
  let d = track.ahead(from, to);
  if (d > track.length / 2) d -= track.length;
  return d;
}

function racecraft(ai: AIDriver, car: CarState, cars: CarState[], track: Track): void {
  const lim = ai.line.limit;
  const v = Math.max(0, car.speed);
  const myLat = car.trackLat;
  let follow = Infinity;
  let lo = -Infinity, hi = Infinity;
  let target: CarState | null = null;
  let targetAlong = Infinity;
  // where we will be laterally when we reach a car `along` meters ahead
  const planLat = (s: number) => (ai.laneWeight > 0.5 ? ai.lane : clamp(at(ai.line.offset, track, s), -lim, lim));
  const safeGap = 3 + 0.1 * v;

  for (const o of cars) {
    if (o.id === car.id) continue;
    const along = signedAlong(track, car.trackS, o.trackS);
    const dl = myLat - o.trackLat;
    // side by side: keep PASS_CLEARANCE laterally
    if (Math.abs(along) < CAR_DIMS.length + 1 && Math.abs(dl) < PASS_CLEARANCE + 0.3) {
      if (dl >= 0) lo = Math.max(lo, o.trackLat + PASS_CLEARANCE);
      else hi = Math.min(hi, o.trackLat - PASS_CLEARANCE);
      // no room to hold the clearance and they are slightly ahead: tuck in behind, do not squeeze
      const boxed = dl >= 0 ? o.trackLat + PASS_CLEARANCE > lim + 0.3 : o.trackLat - PASS_CLEARANCE < -lim - 0.3;
      if (boxed && along > 0.5) follow = Math.min(follow, o.speed - 1.5);
    }
    // directly ahead and overlapping our path: never run into it
    if (along > 0 && along < TRAFFIC_RANGE && Math.abs(o.trackLat - myLat) < CAR_DIMS.width + 0.6) {
      follow = Math.min(follow, Math.max(0, o.speed + (along - CAR_DIMS.length - safeGap) * 0.9));
    }
    if (o.id === ai.passTargetId && along > -CAR_DIMS.length - 2 && along < TRAFFIC_RANGE + 5) { target = o; targetAlong = along; }
  }
  // give up a pass that is not working, then wait before trying again
  if (target && ai.passTime > PASS_GIVE_UP) { ai.passCooldown = 3; target = null; }
  if (!target) {
    ai.passTargetId = -1;
    ai.passSide = 0;
    for (const o of cars) {
      if (o.id === car.id) continue;
      const along = signedAlong(track, car.trackS, o.trackS);
      if (along <= 0 || along > TRAFFIC_RANGE || along >= targetAlong) continue;
      if (Math.abs(o.trackLat - planLat(o.trackS)) < PASS_CLEARANCE - 0.4) { target = o; targetAlong = along; }
    }
  }

  let lane: number | null = null;
  if (target) {
    const gap = targetAlong - CAR_DIMS.length;
    const closing = v - target.speed;
    const roomLeft = lim - target.trackLat, roomRight = target.trackLat + lim;
    const need = PASS_CLEARANCE - 0.2;
    // pass when closing, when right behind, or when our own pace there is clearly higher than theirs
    const ourPace = at(ai.speedProfile, track, target.trackS);
    const keen = ai.passCooldown <= 0 && (closing > 0.3 || gap < 10 || ourPace > target.speed + 0.5);
    if (ai.passTargetId === target.id || keen) {
      let side = ai.passTargetId === target.id ? ai.passSide : 0;
      if (side > 0 && roomLeft < need) side = 0;
      if (side < 0 && roomRight < need) side = 0;
      if (side === 0) {
        // prefer the inside of the next corner, else the side with more room
        const k = at(ai.line.curvature, track, target.trackS + 60) + at(ai.line.curvature, track, target.trackS + 110);
        const inside = k > 2e-3 ? 1 : k < -2e-3 ? -1 : 0;
        if (inside > 0 && roomLeft >= need) side = 1;
        else if (inside < 0 && roomRight >= need) side = -1;
        else if (roomLeft >= need && roomLeft >= roomRight) side = 1;
        else if (roomRight >= need) side = -1;
      }
      if (ai.passTargetId !== target.id) ai.passTime = 0;
      ai.passTargetId = side !== 0 ? target.id : -1;
      ai.passSide = side;
      // stay in the tow on the racing line until close enough to pull out and complete the move
      const engage = gap < 12 + Math.max(0, closing) * 1.5 || targetAlong < CAR_DIMS.length + 2;
      if (side !== 0 && engage) lane = target.trackLat + side * PASS_CLEARANCE;
    }
  }
  if (lo > -Infinity || hi < Infinity) {
    let want = lane ?? clamp(at(ai.line.offset, track, car.trackS + 20), -lim, lim);
    if (lo <= hi) want = clamp(want, lo, hi);
    else want = myLat; // boxed in: hold the lane
    lane = want;
  }
  ai.laneTarget = lane === null ? null : clamp(lane, -lim, lim);
  ai.followSpeed = follow;
}
function mistakes(ai: AIDriver, track: Track, car: CarState, dt: number): void {
  if (ai.mistake !== 'none') return;
  if (ai.tick % 120 !== (car.id * 7) % 120) return;
  if (ai.rng.next() >= (1 - ai.skill) * 0.15) return;
  ai.mistakeTime = ai.rng.range(0.8, 1.6) + dt;
  if (ai.rng.bool()) {
    ai.mistake = 'lift';
    ai.mistakeAmount = 1 - ai.rng.range(0.03, 0.07);
  } else {
    ai.mistake = 'wide';
    const k = at(ai.line.curvature, track, car.trackS + 40);
    ai.mistakeAmount = -(k >= 0 ? 1 : -1) * ai.rng.range(0.5, 1.2); // toward the outside
  }
}

/**
 * Inputs for `car` this tick. `cars` is every car in the race (including this one).
 * Call once per fixed tick, before the sim step.
 */
export function driveAI(ai: AIDriver, car: CarState, cars: CarState[], track: Track, dt: number): DriveInput {
  const r = decide(ai, car, cars, track, dt);
  return { steer: r.steer, throttle: r.throttle, brake: r.brake };
}

function decide(ai: AIDriver, car: CarState, cars: CarState[], track: Track, dt: number): DriveInput {
  ai.tick++;
  const out = ai.last;
  const v = car.speed;
  const yaw = ai.hasLastHeading && dt > 0 ? clamp(wrapAngle(car.heading - ai.lastHeading) / dt, -4, 4) : 0;
  ai.lastHeading = car.heading;
  ai.hasLastHeading = true;
  ai.sinceImpact = car.impact > 1 ? 0 : ai.sinceImpact + dt;

  const s = car.trackS, lat = car.trackLat;
  const tangent = track.pointAt(s);
  const headingErr = wrapAngle(car.heading - Math.atan2(tangent.tx, tangent.tz));
  const edge = track.halfWidth + track.kerbWidth;

  // --- mode transitions ---
  ai.modeTime += dt;
  if (ai.mode === 'reverse') {
    if (ai.modeTime > 1.5 || (Math.abs(headingErr) < 0.35 && ai.modeTime > 0.6)) setMode(ai, 'recover');
    else {
      out.throttle = 0;
      out.brake = 1;
      out.steer = clamp(headingErr * 2 + (lat > 0 ? 0.3 : -0.3), -1, 1);
      return out;
    }
  }
  const pinned = ai.sinceImpact < 2.5 || Math.abs(lat) > edge || Math.abs(headingErr) > 1.2;
  if (ai.last.throttle > 0.3 && Math.abs(v) < 1.5 && pinned) ai.stuckTime += dt;
  else ai.stuckTime = Math.max(0, ai.stuckTime - dt);
  if (ai.stuckTime > 2) {
    ai.stuckTime = 0;
    setMode(ai, 'reverse');
    out.throttle = 0; out.brake = 1; out.steer = clamp(headingErr * 2, -1, 1);
    return out;
  }
  const offLine = Math.abs(lat) > track.halfWidth + track.kerbWidth * 0.5 || car.offTrack || Math.abs(headingErr) > 1.0;
  if (ai.mode === 'race' && offLine) setMode(ai, 'recover');
  else if (ai.mode === 'recover' && Math.abs(lat) < track.halfWidth - 0.5 && Math.abs(headingErr) < 0.5 && ai.modeTime > 0.5) setMode(ai, 'race');

  // --- decisions (staggered) ---
  if ((ai.tick + car.id) % DECIDE_TICKS === 0) {
    if (ai.mode === 'race') racecraft(ai, car, cars, track);
    else { ai.laneTarget = null; ai.followSpeed = Infinity; ai.passTargetId = -1; ai.passSide = 0; }
  }
  mistakes(ai, track, car, dt);
  if (ai.passTargetId >= 0) ai.passTime += dt;
  ai.passCooldown = Math.max(0, ai.passCooldown - dt);
  if (ai.mistake !== 'none') {
    ai.mistakeTime -= dt;
    if (ai.mistakeTime <= 0) { ai.mistake = 'none'; ai.mistakeAmount = 0; }
  }
  if (ai.laneTarget !== null) {
    if (ai.laneWeight < 0.05) ai.lane = clamp(car.trackLat, -ai.line.limit, ai.line.limit);
    ai.lane += clamp(ai.laneTarget - ai.lane, -LANE_RATE * dt, LANE_RATE * dt);
    ai.laneWeight = Math.min(1, ai.laneWeight + 2.5 * dt);
  } else ai.laneWeight = Math.max(0, ai.laneWeight - 0.8 * dt);

  // --- steering: pure pursuit on the (shifted) line ---
  const lim = ai.line.limit;
  const sp = Math.max(0, v);
  const ld = clamp(7 + 0.3 * sp, 7, 36) + (ai.mode === 'recover' ? 6 : 0);
  const st = s + ld;
  const wide = ai.mistake === 'wide' ? ai.mistakeAmount : 0;
  const lineLat = at(ai.line.offset, track, st);
  const w = ai.mode === 'race' ? ai.laneWeight : 0;
  const tLat = clamp(lineLat + (ai.lane - lineLat) * w + wide, -lim - 0.3, lim + 0.3);
  const tp = track.pointAt(st);
  const dx = tp.x + tp.nx * tLat - car.x, dz = tp.z + tp.nz * tLat - car.z;
  const sh = Math.sin(car.heading), ch = Math.cos(car.heading);
  const lx = dx * sh + dz * ch; // forward
  const ly = dx * ch - dz * sh; // left
  const d2 = Math.max(1, lx * lx + ly * ly);
  let kappa = (2 * ly) / d2;
  if (lx < 0) kappa = (ly >= 0 ? 1 : -1) / 10;
  const delta = Math.atan(CAR_DIMS.wheelbase * kappa);
  if (sp > 8 && ai.mode !== 'reverse') {
    // learn only while the tyres have grip to spare (anti-windup when the car is at the limit)
    const err = sp * kappa - yaw;
    const atLimit = Math.abs(sp * yaw) > 0.9 * lateralGripLimit(sp);
    if (!atLimit || err * ai.steerTrim < 0) ai.steerTrim += err * 0.5 * dt;
    ai.steerTrim *= 1 - 1.0 * dt;
    ai.steerTrim = clamp(ai.steerTrim, -0.4, 0.4);
  } else ai.steerTrim *= 1 - 2 * dt;
  out.steer = clamp(delta / MAX_STEER_ANGLE + ai.steerTrim, -1, 1);

  // --- speed ---
  const look = 2 + 0.12 * sp;
  let vt = at(ai.speedProfile, track, s + look);
  const vAhead = at(ai.speedProfile, track, s + look + 12);
  let ffDecel = Math.max(0, (vt * vt - vAhead * vAhead) / 24);
  if (!car.isPlayer) {
    const player = cars.find((c) => c.isPlayer);
    if (player) {
      const rb = 1 + RUBBER_BAND * clamp((player.raceDistance - car.raceDistance) / 250, -1, 1);
      vt *= rb;
      ffDecel *= rb * rb;
    }
  }
  if (ai.mistake === 'lift') vt *= ai.mistakeAmount;
  if (ai.mode === 'race') vt = Math.min(vt, ai.followSpeed);
  else {
    vt = Math.min(vt, Math.abs(lat) > edge ? 22 : 32);
    if (Math.abs(headingErr) > 1.0) vt = Math.min(vt, 10);
  }
  // lift if the path demands more grip than the tyres have (e.g. while off the line)
  const latNeed = sp * sp * Math.abs(kappa);
  if (latNeed > ai.gripScale * lateralGripLimit(sp)) vt = Math.min(vt, Math.sqrt((ai.gripScale * lateralGripLimit(sp)) / Math.abs(kappa)) - 1);

  const aDes = 3 * (vt - v) - ffDecel;
  const hold = 0.1 + 0.4 * (sp / TOP_SPEED) * (sp / TOP_SPEED);
  if (aDes < -2.5) {
    out.throttle = 0;
    out.brake = clamp(-aDes / brakingDecelLimit(sp), 0, 1);
  } else {
    out.brake = 0;
    out.throttle = clamp(hold + aDes / 6, 0, 1);
  }
  if (v < -0.5 && out.throttle > 0) out.brake = 0; // driving forward out of a reverse
  return out;
}

function setMode(ai: AIDriver, mode: AIMode): void {
  ai.mode = mode;
  ai.modeTime = 0;
  if (mode !== 'race') { ai.laneWeight = 0; ai.laneTarget = null; }
}
