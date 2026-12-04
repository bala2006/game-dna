/**
 * Pure audio math and the mix table for the race audio. No Web Audio dependency, so every
 * function here runs (and is unit tested) in node. src/audio/audio.ts turns these numbers into
 * AudioParam targets.
 *
 * Conventions follow src/contracts.ts: heading = atan2(forward.x, forward.z), +X is the driver's
 * LEFT at heading 0. Stereo pan is Web Audio's: -1 = left speaker, +1 = right speaker.
 */
import { TOP_SPEED } from '../contracts';
import { clamp, lerp, smoothstep, type Rng } from '../kit/math/random/implementation';

// ---------------------------------------------------------------------------------------------
// Mix table. Linear amplitudes unless the name ends in Db.
// ---------------------------------------------------------------------------------------------

export const MIX = {
  /** Master gain before the limiter. */
  master: 0.6,
  /** Limiter on the master bus (DynamicsCompressorNode settings). */
  limiter: { thresholdDb: -6, kneeDb: 0, ratio: 20, attack: 0.003, release: 0.15 },
  /** Bus gains. world = engine and all loops (fades to 0 on pause), sfx = hits and shift crackle, cue = lights, chimes, fanfare. */
  bus: { world: 0.7, opponents: 0.6, sfx: 0.8, cue: 0.9 },
  /** Peak gain of each continuous loop at its loudest. */
  loopMax: {
    engine: 0.45,
    /** Idle lope LFO depth added on top of the engine gain. */
    engineLope: 0.04,
    intake: 0.05,
    burble: 0.22,
    squeal: 0.32,
    wind: 0.22,
    /** Kerb rumble is amplitude modulated 0..2x, this is the base. */
    kerb: 0.16,
    grass: 0.24,
  },
  /** Opponent engine voice peak gain (full throttle, at or inside the reference distance). */
  opponentMax: 0.25,
  opponentVoices: 3,
  opponentRefDistance: 6,
  opponentCutoff: 150,
  /** One-shot peaks on their bus. */
  oneShot: { light: 0.7, go: 0.8, lap: 0.45, finish: 0.55, hit: 0.9, shift: 0.35 },
  /** World-bus ducking under cues: dB and hold seconds. */
  duck: {
    light: { db: -8, hold: 0.25 },
    go: { db: -10, hold: 0.6 },
    lap: { db: -3, hold: 0.6 },
    finish: { db: -8, hold: 1.6 },
  },
  /** Total one-shot voices alive at once (the kit voice limiter's limit). */
  oneShotLimit: 8,
  /** Same-key retriggers inside this window are dropped (seconds). */
  retriggerS: 0.04,
  /** Engine pitch rule: a V6 fires cylinders/2 times per crank revolution. */
  cylinders: 6,
  idleRpm: 4500,
  redlineRpm: 12500,
  /** Stereo pan never goes past this, so a car never sounds like it is in one ear only. */
  maxPan: 0.7,
  speedOfSound: 343,
} as const;

export const dbToGain = (db: number): number => 10 ** (db / 20);
export const gainToDb = (g: number): number => (g > 0 ? 20 * Math.log10(g) : -Infinity);

const finite = (v: number, fallback: number): number => (Number.isFinite(v) ? v : fallback);

// ---------------------------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------------------------

/** Firing frequency in Hz: rpm / 60 revolutions per second times cylinders / 2. A V6 gives rpm / 20. */
export function rpmToFrequency(rpm: number, cylinders: number = MIX.cylinders): number {
  return (Math.max(0, finite(rpm, 0)) / 60) * (cylinders / 2);
}

/** rpm normalized 0 at idle, 1 at the redline. */
export const rpmNorm = (rpm: number): number => clamp((finite(rpm, MIX.idleRpm) - MIX.idleRpm) / (MIX.redlineRpm - MIX.idleRpm), 0, 1);

export interface EngineParams {
  /** Fundamental frequency in Hz. */
  freq: number;
  /** Lowpass cutoff in Hz. */
  cutoff: number;
  /** Engine output gain. */
  gain: number;
  /** Gain of the 4th-harmonic scream layer, 0..1 (relative). */
  scream: number;
  /** Off-throttle overrun burble, 0..1. */
  burble: number;
  /** 0 when moving or on throttle, 1 standing still and idle; drives the idle lope. */
  idle: number;
  /** Intake noise, 0..1. */
  intake: number;
}

export const createEngineParams = (): EngineParams => ({ freq: 0, cutoff: 0, gain: 0, scream: 0, burble: 0, idle: 0, intake: 0 });

/** Engine synthesis targets from rpm, throttle 0..1 and forward speed (m/s). Writes into `out`. */
export function engineParams(rpm: number, throttle: number, speed: number, out: EngineParams = createEngineParams()): EngineParams {
  const r = rpmNorm(rpm);
  const th = clamp(finite(throttle, 0), 0, 1);
  const v = Math.abs(finite(speed, 0));
  out.freq = rpmToFrequency(clamp(finite(rpm, MIX.idleRpm), 0, MIX.redlineRpm * 1.1));
  // The filter opens with throttle (load) and a little with rpm.
  out.cutoff = 700 + 2500 * r + 4500 * th;
  // 0.12 at idle, up to MIX.loopMax.engine at full throttle at the redline.
  out.gain = Math.min(MIX.loopMax.engine, 0.12 + 0.18 * r + 0.15 * th);
  out.scream = smoothstep(8000, MIX.redlineRpm, finite(rpm, 0)) * (0.4 + 0.6 * th);
  out.burble = (1 - smoothstep(0, 0.2, th)) * smoothstep(6500, 9500, finite(rpm, 0)) * smoothstep(5, 15, v);
  out.idle = (1 - smoothstep(0.5, 4, v)) * (1 - th);
  out.intake = th * (0.3 + 0.7 * r);
  return out;
}

/** Shift direction from the previous and current gear: +1 upshift, -1 downshift, 0 none. Neutral/reverse (0) never counts. */
export function shiftDirection(prevGear: number, gear: number): -1 | 0 | 1 {
  if (!(prevGear >= 1) || !(gear >= 1) || prevGear === gear) return 0;
  return gear > prevGear ? 1 : -1;
}

// ---------------------------------------------------------------------------------------------
// Tyres, wind, surfaces
// ---------------------------------------------------------------------------------------------

/** Tyre squeal 0..1 from lateral slip (m/s, audible above 3) and heavy-braking lock-up. */
export function squealAmount(slip: number, brake: number, speed: number): number {
  const v = Math.abs(finite(speed, 0));
  if (v < 2) return 0;
  const slide = smoothstep(3, 9, Math.abs(finite(slip, 0)));
  const b = clamp(finite(brake, 0), 0, 1);
  const lock = b > 0.85 ? ((b - 0.85) / 0.15) * 0.6 * Math.min(1, v / 40) : 0;
  return clamp(Math.max(slide, lock), 0, 1);
}

/** Wind 0..1 rising with speed squared, 1 at TOP_SPEED. */
export const windAmount = (speed: number): number => clamp((finite(speed, 0) / TOP_SPEED) ** 2, 0, 1);

/** Kerb pulse rate (Hz): one thump per painted kerb block (~1.6 m) passing under the tyres. */
export const kerbPulseHz = (speed: number): number => clamp(Math.abs(finite(speed, 0)) / 1.6, 4, 45);

/** Rumble 0..1 for the surface: kerb and grass scale with speed, road is silent. */
export function surfaceRumble(surface: 'road' | 'kerb' | 'grass', speed: number): { kerb: number; grass: number } {
  const v = smoothstep(1, 25, Math.abs(finite(speed, 0)));
  return { kerb: surface === 'kerb' ? v : 0, grass: surface === 'grass' ? v : 0 };
}

// ---------------------------------------------------------------------------------------------
// Spatial: attenuation, pan, doppler
// ---------------------------------------------------------------------------------------------

/**
 * Inverse distance attenuation: 1 inside `ref`, ref / d beyond it, tapered linearly to 0 over the
 * last quarter before `cutoff` so a car never pops in or out. 0 at and beyond `cutoff`.
 */
export function distanceGain(d: number, ref: number = MIX.opponentRefDistance, cutoff: number = MIX.opponentCutoff): number {
  const dist = finite(d, Infinity);
  if (dist >= cutoff) return 0;
  const inv = dist <= ref ? 1 : ref / dist;
  const taper = clamp((cutoff - dist) / (cutoff * 0.25), 0, 1);
  return inv * taper;
}

/**
 * Bearing of a source relative to the listener's facing, radians in (-PI, PI].
 * 0 = dead ahead, +PI/2 = on the listener's LEFT, -PI/2 = on the right.
 */
export function relativeBearing(listenerX: number, listenerZ: number, heading: number, srcX: number, srcZ: number): number {
  const dx = srcX - listenerX, dz = srcZ - listenerZ;
  const s = Math.sin(heading), c = Math.cos(heading);
  const fwd = dx * s + dz * c; // forward = (sin h, cos h)
  const left = dx * c - dz * s; // left = (cos h, -sin h); +X at heading 0
  return Math.atan2(left, fwd);
}

/** Stereo pan -maxPan..+maxPan from a relative bearing (left bearing -> negative pan). */
export const panFromBearing = (bearing: number, maxPan: number = MIX.maxPan): number => clamp(-Math.sin(finite(bearing, 0)) * maxPan, -maxPan, maxPan);

interface Moving { x: number; z: number; vx: number; vz: number }

/** Speed (m/s) at which the source closes on the listener; positive = approaching. */
export function closingSpeed(listener: Moving, source: Moving): number {
  const dx = listener.x - source.x, dz = listener.z - source.z;
  const d = Math.hypot(dx, dz);
  if (!(d > 1e-6)) return 0;
  return ((source.vx - listener.vx) * dx + (source.vz - listener.vz) * dz) / d;
}

/** Doppler pitch factor c / (c - closing), clamped to 0.7..1.4. */
export function dopplerFactor(closing: number, c: number = MIX.speedOfSound): number {
  return clamp(c / (c - clamp(finite(closing, 0), -0.9 * c, 0.9 * c)), 0.7, 1.4);
}

// ---------------------------------------------------------------------------------------------
// Opponent voice selection (allocation free)
// ---------------------------------------------------------------------------------------------

interface Placed { id: number; x: number; z: number; isPlayer: boolean }

const nearestDist = new Float64Array(16);

/**
 * Writes the ids of the `n` (<= 16) nearest non-player cars within `cutoff` into `out`, nearest
 * first, and returns how many were found. `out` must have room for `n`.
 */
export function pickNearest(player: Placed, cars: readonly Placed[], n: number, cutoff: number, out: number[]): number {
  const k = Math.min(n, 16);
  let count = 0;
  for (const car of cars) {
    if (car.isPlayer || car.id === player.id) continue;
    const d = Math.hypot(car.x - player.x, car.z - player.z);
    if (!(d < cutoff)) continue;
    let i: number;
    if (count < k) i = count++;
    else if (d < (nearestDist[k - 1] ?? Infinity)) i = k - 1;
    else continue;
    while (i > 0 && (nearestDist[i - 1] ?? 0) > d) { nearestDist[i] = nearestDist[i - 1] ?? 0; out[i] = out[i - 1] ?? -1; i--; }
    nearestDist[i] = d;
    out[i] = car.id;
  }
  return count;
}

/**
 * Keeps each voice slot on the same car while that car stays among the nearest, and gives free
 * slots to newly near cars, so a voice does not glide from one car's pitch to another's.
 * `slots` holds car ids (-1 = empty) and is updated in place. Returns a bitmask of slots that got a new car.
 */
export function assignSlots(slots: number[], nearest: readonly number[], count: number): number {
  let changed = 0;
  for (let s = 0; s < slots.length; s++) {
    const id = slots[s] ?? -1;
    let keep = false;
    for (let i = 0; i < count; i++) if (nearest[i] === id) { keep = true; break; }
    if (!keep && id !== -1) { slots[s] = -1; changed |= 1 << s; }
  }
  for (let i = 0; i < count; i++) {
    const id = nearest[i] ?? -1;
    if (slots.includes(id)) continue;
    const free = slots.indexOf(-1);
    if (free < 0) break;
    slots[free] = id;
    changed |= 1 << free;
  }
  return changed;
}

// ---------------------------------------------------------------------------------------------
// Seeded sample generators (filled once into AudioBuffers)
// ---------------------------------------------------------------------------------------------

/** White noise in [-1, 1). */
export function fillNoise(out: Float32Array, rng: Rng): Float32Array {
  for (let i = 0; i < out.length; i++) out[i] = rng.next() * 2 - 1;
  return out;
}

/**
 * Sparse exhaust pops: `popsPerSecond` short decaying noise bursts (decay `decayS`) at random
 * times with random amplitude 0.3..1. Used for the shift crackle and the overrun burble loop.
 */
export function fillCrackle(out: Float32Array, rng: Rng, sampleRate: number, popsPerSecond: number, decayS: number): Float32Array {
  out.fill(0);
  const pops = Math.max(1, Math.round((out.length / sampleRate) * popsPerSecond));
  const len = Math.max(1, Math.round(decayS * 4 * sampleRate));
  for (let p = 0; p < pops; p++) {
    const start = rng.int(0, Math.max(0, out.length - 1));
    const amp = rng.range(0.3, 1);
    for (let j = 0; j < len && start + j < out.length; j++) {
      const env = Math.exp(-j / (decayS * sampleRate));
      out[start + j] = clamp((out[start + j] ?? 0) + amp * env * (rng.next() * 2 - 1), -1, 1);
    }
  }
  return out;
}

/** Soft-clip waveshaper curve tanh(drive x) / tanh(drive), `n` points over [-1, 1]. */
export function softClipCurve(n: number, drive: number): Float32Array<ArrayBuffer> {
  const curve = new Float32Array(n);
  const norm = Math.tanh(drive);
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1;
    curve[i] = Math.tanh(drive * x) / norm;
  }
  return curve;
}

/** Small seeded per-play variation: pitch factor within +-pct and gain within +-db. */
export function variation(rng: Rng, pct = 0.04, db = 1.5): { pitch: number; gain: number } {
  return { pitch: 1 + rng.range(-pct, pct), gain: dbToGain(rng.range(-db, db)) };
}

// ---------------------------------------------------------------------------------------------
// Gain budget (static peak analysis of the mix table)
// ---------------------------------------------------------------------------------------------

/** Worst-case summed peak of every world loop at maximum plus all opponent voices, at the master input. */
export function worstCaseBedPeak(): number {
  const l = MIX.loopMax;
  const loops = l.engine + l.engineLope + l.intake + l.burble + l.squeal + l.wind + 2 * l.kerb + l.grass;
  const opp = MIX.opponentVoices * MIX.opponentMax * MIX.bus.opponents;
  return (loops + opp) * MIX.bus.world;
}

/**
 * World bed on the starting grid during the countdown (speed 0, so no wind, squeal or rumble):
 * the player's engine and three opponents at the reference distance, idling or revving at full throttle.
 */
export function gridBedPeak(revving: boolean): number {
  const player = revving ? MIX.loopMax.engine + MIX.loopMax.intake : 0.12 + MIX.loopMax.engineLope;
  const opp = MIX.opponentVoices * opponentGain(revving ? 1 : 0) * MIX.bus.opponents;
  return (player + opp) * MIX.bus.world;
}

/** Opponent engine voice gain before distance attenuation. */
export const opponentGain = (throttle: number): number => lerp(0.1, MIX.opponentMax, clamp(finite(throttle, 0), 0, 1));

/** Worst-case peak at the limiter input: bed plus every one-shot voice at the loudest one-shot level, times the master gain. */
export function worstCaseLimiterInputPeak(): number {
  const loudest = Math.max(...Object.values(MIX.oneShot)) * Math.max(MIX.bus.sfx, MIX.bus.cue);
  return (worstCaseBedPeak() + MIX.oneShotLimit * loudest) * MIX.master;
}

/** Static hard-knee limiter curve: output level in dBFS for an input level in dBFS. */
export function limiterOutputDb(inDb: number): number {
  const t = MIX.limiter.thresholdDb;
  return inDb <= t ? inDb : t + (inDb - t) / MIX.limiter.ratio;
}
