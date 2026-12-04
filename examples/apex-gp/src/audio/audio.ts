/**
 * Procedural Web Audio for the race. No audio files: every sound is oscillators or buffers filled
 * once from seeded generators (see ./manifest.ts for the list, ./mix.ts for the math and levels).
 *
 * Graph:
 *   engine, intake, burble, squeal, wind, kerb, grass ─┐
 *   opponents (3 voices) -> opponents bus ─────────────┴> world (pause fade) -> duck ─┐
 *   hits, shift crackle -> sfx ───────────────────────────────────────────────────────┼> master (mute) -> limiter -> out
 *   lights, go, lap chime, finish -> cue ─────────────────────────────────────────────┘
 *
 * Continuous voices are created once on unlock. update() only moves AudioParams with
 * setTargetAtTime. One-shots create short-lived nodes, capped by the kit voice limiter.
 * Without an AudioContext (node, old browsers) every method is a safe no-op.
 */
import type { CarState, RaceEvent } from '../contracts';
import { createVoices } from '../kit/audio/voices/implementation';
import { onFirstGesture, onPageHidden } from '../kit/core/loop/browser';
import { clamp, createRng, deriveSeed, lerp } from '../kit/math/random/implementation';
import { AUDIO_SEED, ONE_SHOTS, type OneShotKey } from './manifest';
import {
  MIX, assignSlots, closingSpeed, createEngineParams, dbToGain, distanceGain, dopplerFactor, engineParams,
  fillCrackle, fillNoise, kerbPulseHz, opponentGain, panFromBearing, pickNearest, relativeBearing, rpmToFrequency,
  shiftDirection, softClipCurve, squealAmount, surfaceRumble, variation, windAmount,
} from './mix';

export interface RaceAudio {
  /** Creates or resumes the AudioContext. Call from a user gesture; safe to call any number of times. */
  unlock(): void;
  update(player: CarState, cars: readonly CarState[], dt: number, paused: boolean): void;
  event(e: RaceEvent, playerId: number): void;
  setMuted(m: boolean): void;
  readonly muted: boolean;
  dispose(): void;
}

export interface AudioDebug {
  state: AudioContextState | 'none';
  activeVoices: number;
  voiceLimit: number;
  activeKeys: string[];
  muted: boolean;
  paused: boolean;
}

/** RaceAudio plus a read-only debug snapshot for tests and the dev hook. */
export interface RaceAudioDebug extends RaceAudio {
  debug(): AudioDebug;
}

type Ctor = new () => AudioContext;

function audioContextCtor(): Ctor | null {
  const g = globalThis as { AudioContext?: Ctor; webkitAudioContext?: Ctor };
  return g.AudioContext ?? g.webkitAudioContext ?? null;
}

const noop = (): void => {};

interface OppVoice {
  osc1: OscillatorNode;
  osc2: OscillatorNode;
  filter: BiquadFilterNode;
  gain: GainNode;
  pan: StereoPannerNode | null;
}

interface Graph {
  ctx: AudioContext;
  master: GainNode;
  world: GainNode;
  duck: GainNode;
  sfx: GainNode;
  cue: GainNode;
  noiseBuf: AudioBuffer;
  crackleBuf: AudioBuffer;
  /** fundamental, 2nd harmonic, sub (f0/2), scream (4f0) */
  engOscs: OscillatorNode[];
  /** Resting detune (cents) of each engine oscillator. */
  engDetune: number[];
  screamGain: GainNode;
  shiftGain: GainNode;
  engFilter: BiquadFilterNode;
  engOut: GainNode;
  lopeDepth: GainNode;
  intakeGain: GainNode;
  burbleGain: GainNode;
  squealFilter: BiquadFilterNode;
  squealGain: GainNode;
  windFilter: BiquadFilterNode;
  windGain: GainNode;
  kerbLfo: OscillatorNode;
  kerbGain: GainNode;
  kerbDepth: GainNode;
  grassGain: GainNode;
  opps: OppVoice[];
  /** Persistent sources, stopped on dispose. */
  loops: AudioScheduledSourceNode[];
}

interface Live {
  out: GainNode;
  sources: AudioScheduledSourceNode[];
}

function buildGraph(ctx: AudioContext): Graph {
  const rng = createRng(deriveSeed(AUDIO_SEED, 'audio/graph'));
  const gain = (v: number, to?: AudioNode | AudioParam): GainNode => {
    const n = ctx.createGain();
    n.gain.value = v;
    // An AudioParam target (LFO depth) has a value; an AudioNode does not.
    if (to && 'value' in to) n.connect(to);
    else if (to) n.connect(to);
    return n;
  };
  const filter = (type: BiquadFilterType, f: number, q: number, to: AudioNode): BiquadFilterNode => {
    const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.connect(to); return n;
  };
  const osc = (type: OscillatorType, f: number, to: AudioNode): OscillatorNode => {
    const n = ctx.createOscillator(); n.type = type; n.frequency.value = f; n.connect(to); return n;
  };
  const buffer = (seconds: number, fill: (data: Float32Array) => void): AudioBuffer => {
    const b = ctx.createBuffer(1, Math.max(1, Math.round(seconds * ctx.sampleRate)), ctx.sampleRate);
    fill(b.getChannelData(0));
    return b;
  };
  const loops: AudioScheduledSourceNode[] = [];

  // Master: mute gain -> limiter -> speakers.
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = MIX.limiter.thresholdDb;
  limiter.knee.value = MIX.limiter.kneeDb;
  limiter.ratio.value = MIX.limiter.ratio;
  limiter.attack.value = MIX.limiter.attack;
  limiter.release.value = MIX.limiter.release;
  limiter.connect(ctx.destination);
  const master = gain(MIX.master, limiter);
  const duck = gain(1, master);
  const world = gain(MIX.bus.world, duck);
  const sfx = gain(MIX.bus.sfx, master);
  const cue = gain(MIX.bus.cue, master);
  const oppBus = gain(MIX.bus.opponents, world);

  // Seeded buffers, generated once.
  const sr = ctx.sampleRate;
  const noiseBuf = buffer(2, (d) => fillNoise(d, createRng(deriveSeed(AUDIO_SEED, 'audio/noise'))));
  const crackleBuf = buffer(1.5, (d) => fillCrackle(d, createRng(deriveSeed(AUDIO_SEED, 'audio/crackle')), sr, 40, 0.003));
  const burbleBuf = buffer(2, (d) => fillCrackle(d, createRng(deriveSeed(AUDIO_SEED, 'audio/burble')), sr, 14, 0.006));

  // Player engine: four layers -> soft-clip waveshaper -> shift dip -> lowpass -> output gain.
  const engOut = gain(0, world);
  const engFilter = filter('lowpass', 1200, 0.9, engOut);
  const shiftGain = gain(1, engFilter);
  const shaper = ctx.createWaveShaper();
  shaper.curve = softClipCurve(1024, 2.2);
  shaper.oversample = '2x';
  shaper.connect(shiftGain);
  const engMix = gain(0.8, shaper);
  const fundGain = gain(0.5, engMix);
  const h2Gain = gain(0.22, engMix);
  const subGain = gain(0.3, engMix);
  const screamGain = gain(0, engMix);
  const f0 = rpmToFrequency(MIX.idleRpm);
  const engOscs = [
    osc('sawtooth', f0, fundGain),
    osc('square', f0 * 2, h2Gain),
    osc('sawtooth', f0 / 2, subGain),
    osc('sawtooth', f0 * 4, screamGain),
  ];
  const engDetune = [0, 6, 0, -5];
  engOscs.forEach((o, i) => { o.detune.value = engDetune[i] ?? 0; });
  loops.push(...engOscs);
  // Idle lope: an 11 Hz sine added to the engine output gain, depth set from the idle amount.
  const lopeDepth = gain(0, engOut.gain);
  loops.push(osc('sine', 11, lopeDepth));

  // Shared looping noise feeds intake, squeal, wind and grass. Makeup gains offset the filter loss.
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuf;
  noise.loop = true;
  loops.push(noise);

  const intakeGain = gain(0, world);
  noise.connect(filter('bandpass', 2600, 1, gain(1.5, intakeGain)));

  const squealGain = gain(0, world);
  const squealFilter = filter('bandpass', 1300, 9, gain(5, squealGain));
  noise.connect(squealFilter);

  const windGain = gain(0, world);
  const windFilter = filter('lowpass', 300, 0.5, gain(2, windGain));
  noise.connect(windFilter);

  const grassGain = gain(0, world);
  noise.connect(filter('lowpass', 220, 0.8, gain(3, grassGain)));

  // Overrun burble: looping sparse pops.
  const burbleGain = gain(0, world);
  const burble = ctx.createBufferSource();
  burble.buffer = burbleBuf;
  burble.loop = true;
  burble.connect(filter('bandpass', 700, 0.7, gain(1.6, burbleGain)));
  loops.push(burble);

  // Kerb rumble: low triangle, amplitude-modulated 0..2x by a square LFO at the kerb-block rate.
  const kerbGain = gain(0, filter('lowpass', 320, 0.7, world));
  loops.push(osc('triangle', 52, kerbGain));
  const kerbDepth = gain(0, kerbGain.gain);
  const kerbLfo = osc('square', 10, kerbDepth);
  loops.push(kerbLfo);

  // Opponent voices: cheaper two-oscillator engines, each with gain and stereo pan.
  const canPan = typeof ctx.createStereoPanner === 'function';
  const opps: OppVoice[] = [];
  for (let i = 0; i < MIX.opponentVoices; i++) {
    let out: AudioNode = oppBus;
    let pan: StereoPannerNode | null = null;
    if (canPan) { pan = ctx.createStereoPanner(); pan.connect(oppBus); out = pan; }
    const g = gain(0, out);
    const f = filter('lowpass', 1500, 0.7, g);
    const osc1 = osc('sawtooth', f0, f);
    const osc2 = osc('square', f0 * 2, gain(0.3, f));
    osc1.detune.value = rng.range(-8, 8);
    osc2.detune.value = rng.range(-8, 8);
    loops.push(osc1, osc2);
    opps.push({ osc1, osc2, filter: f, gain: g, pan });
  }

  for (const s of loops) s.start();

  return {
    ctx, master, world, duck, sfx, cue, noiseBuf, crackleBuf,
    engOscs, engDetune, screamGain, shiftGain, engFilter, engOut, lopeDepth, intakeGain, burbleGain,
    squealFilter, squealGain, windFilter, windGain, kerbLfo, kerbGain, kerbDepth, grassGain, opps, loops,
  };
}

/** Creates the race audio. Nothing is created until unlock(); in a browser, the first gesture unlocks automatically. */
export function createAudio(): RaceAudioDebug {
  let g: Graph | null = null;
  let disposed = false;
  let muted = false;
  let paused = false;
  let prevGear = -1;
  let squealPhase = 0;

  const voices = createVoices({ limit: MIX.oneShotLimit });
  const live = new Map<number, Live>();
  const lastStart = new Map<OneShotKey, number>();
  const vary = createRng(deriveSeed(AUDIO_SEED, 'audio/vary'));
  const ep = createEngineParams();
  const nearest: number[] = new Array<number>(MIX.opponentVoices).fill(-1);
  const slots: number[] = new Array<number>(MIX.opponentVoices).fill(-1);
  const cleanups: Array<() => void> = [];

  // ---- unlock and page lifecycle -------------------------------------------------------------

  const resume = (): void => {
    if (!g || disposed || g.ctx.state === 'running' || g.ctx.state === 'closed') return;
    try { const p = g.ctx.resume(); if (p) p.catch(noop); } catch { /* resume refused, retried on the next gesture */ }
  };

  function unlock(): void {
    if (disposed) return;
    if (!g) {
      const C = audioContextCtor();
      if (!C) return;
      try {
        g = buildGraph(new C());
      } catch {
        g = null;
        return;
      }
      g.master.gain.value = muted ? 0 : MIX.master;
      if (paused) g.world.gain.value = 0;
    }
    resume();
  }

  if (typeof window !== 'undefined' && typeof document !== 'undefined' && typeof window.addEventListener === 'function') {
    onFirstGesture(() => unlock());
    // Touch activation arrives on pointerup/touchend; keep retrying until the context runs.
    const retry = (): void => { if (g) resume(); else unlock(); };
    for (const type of ['pointerup', 'touchend', 'keydown'] as const) {
      window.addEventListener(type, retry);
      cleanups.push(() => window.removeEventListener(type, retry));
    }
    cleanups.push(onPageHidden(() => { if (g && g.ctx.state === 'running') g.ctx.suspend().catch(noop); }));
    const visible = (): void => { if (!document.hidden) resume(); };
    document.addEventListener('visibilitychange', visible);
    window.addEventListener('focus', visible);
    cleanups.push(() => { document.removeEventListener('visibilitychange', visible); window.removeEventListener('focus', visible); });
  }

  // ---- one-shots ------------------------------------------------------------------------------

  function release(id: number): void {
    const v = live.get(id);
    if (!v) return;
    live.delete(id);
    voices.stop(id);
    try { v.out.disconnect(); } catch { /* already disconnected */ }
  }

  function steal(id: number, t: number): void {
    const v = live.get(id);
    if (!v) return;
    const p = v.out.gain;
    p.cancelScheduledValues(t);
    p.setValueAtTime(p.value, t);
    p.linearRampToValueAtTime(0, t + 0.005);
    for (const s of v.sources) { try { s.stop(t + 0.01); } catch { /* not started */ } }
  }

  /** Plays a one-shot through the voice limiter. `build` creates its nodes into `out` and returns its sources and end time. */
  function oneShot(key: OneShotKey, level: number, build: (ctx: AudioContext, t: number, out: GainNode) => { sources: AudioScheduledSourceNode[]; end: number }): void {
    if (!g || g.ctx.state === 'closed') return;
    const def = ONE_SHOTS[key];
    const t = g.ctx.currentTime;
    const last = lastStart.get(key);
    if (last !== undefined && t - last < MIX.retriggerS) return;
    let held = 0;
    for (const v of voices.active()) if (v.key === key) held++;
    if (held >= def.perKeyLimit) {
      // Steal the oldest copy of this key so a repeated effect stays current.
      const oldest = voices.active().find((v) => v.key === key);
      if (!oldest) return;
      steal(oldest.id, t);
      voices.stop(oldest.id);
    }
    const res = voices.play(key, def.priority);
    if (!res.accepted || !res.handle) return;
    if (res.stolen) steal(res.stolen.id, t);
    lastStart.set(key, t);
    const out = g.ctx.createGain();
    out.gain.value = level;
    out.connect(def.bus === 'cue' ? g.cue : g.sfx);
    const { sources, end } = build(g.ctx, t, out);
    const id = res.handle.id;
    live.set(id, { out, sources });
    for (const s of sources) s.stop(end);
    const first = sources[0];
    if (first) first.onended = () => release(id);
    else release(id);
  }

  /** Attack-decay envelope gain node feeding `to`. */
  function env(ctx: AudioContext, to: AudioNode, t: number, peak: number, attack: number, hold: number, releaseS: number): GainNode {
    const e = ctx.createGain();
    e.gain.setValueAtTime(0, t);
    e.gain.linearRampToValueAtTime(peak, t + attack);
    e.gain.setValueAtTime(peak, t + attack + hold);
    e.gain.linearRampToValueAtTime(0, t + attack + hold + releaseS);
    e.connect(to);
    return e;
  }

  function cueTone(key: 'light' | 'go', freq: number, dur: number): void {
    oneShot(key, MIX.oneShot[key], (ctx, t, out) => {
      const e = env(ctx, out, t, 1, 0.005, dur - 0.04, 0.035);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = freq * 5; lp.connect(e);
      const sine = ctx.createOscillator(); sine.frequency.value = freq; sine.connect(e);
      const sq = ctx.createOscillator(); sq.type = 'square'; sq.frequency.value = freq;
      const sqg = ctx.createGain(); sqg.gain.value = 0.12; sq.connect(sqg).connect(lp);
      sine.start(t); sq.start(t);
      return { sources: [sine, sq], end: t + dur + 0.01 };
    });
  }

  function hit(power: number): void {
    if (!g) return;
    const p = clamp(Number.isFinite(power) ? power : 0, 0.05, 1);
    const v = variation(vary);
    const noiseBuf = g.noiseBuf;
    oneShot('hit', MIX.oneShot.hit * (0.35 + 0.65 * p) * v.gain, (ctx, t, out) => {
      const thud = ctx.createOscillator();
      thud.frequency.setValueAtTime(95 * v.pitch, t);
      thud.frequency.exponentialRampToValueAtTime(38, t + 0.18);
      thud.connect(env(ctx, out, t, 1, 0.003, 0.02, 0.28));
      const scrapeLen = 0.25 + 0.45 * p;
      const scrape = ctx.createBufferSource();
      scrape.buffer = noiseBuf;
      scrape.playbackRate.value = v.pitch;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 1100 * v.pitch; bp.Q.value = 1.2;
      scrape.connect(bp).connect(env(ctx, out, t, 0.6 * p, 0.01, scrapeLen * 0.4, scrapeLen * 0.6));
      thud.start(t);
      scrape.start(t, vary.range(0, 1.2));
      return { sources: [thud, scrape], end: t + Math.max(0.32, scrapeLen + 0.02) };
    });
  }

  function chime(personalBest: boolean): void {
    const notes = personalBest ? [1318.5, 1975.5, 2637] : [1318.5, 1975.5];
    oneShot('lap', MIX.oneShot.lap, (ctx, t, out) => {
      const sources: OscillatorNode[] = [];
      notes.forEach((f, i) => {
        const o = ctx.createOscillator(); o.frequency.value = f;
        const t0 = t + i * 0.09;
        o.connect(env(ctx, out, t0, 0.5, 0.004, 0.05, 0.75));
        o.start(t0);
        sources.push(o);
      });
      return { sources, end: t + (notes.length - 1) * 0.09 + 0.85 };
    });
  }

  function fanfare(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    oneShot('finish', MIX.oneShot.finish, (ctx, t, out) => {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 2600; lp.connect(out);
      const sources: OscillatorNode[] = [];
      const endHold = t + 1.6;
      notes.forEach((f, i) => {
        const t0 = t + i * 0.12;
        const e = env(ctx, lp, t0, 0.28, 0.01, endHold - t0 - 0.01, 0.4);
        const tri = ctx.createOscillator(); tri.type = 'triangle'; tri.frequency.value = f; tri.connect(e);
        const saw = ctx.createOscillator(); saw.type = 'sawtooth'; saw.frequency.value = f; saw.detune.value = 4;
        const sg = ctx.createGain(); sg.gain.value = 0.15; saw.connect(sg).connect(e);
        tri.start(t0); saw.start(t0);
        sources.push(tri, saw);
      });
      return { sources, end: endHold + 0.42 };
    });
  }

  function shiftCrackle(level: number): void {
    if (!g) return;
    const buf = g.crackleBuf;
    oneShot('shift', MIX.oneShot.shift * level, (ctx, t, out) => {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = variation(vary, 0.06).pitch;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass'; hp.frequency.value = 500;
      src.connect(hp).connect(env(ctx, out, t, 1, 0.003, 0.08, 0.09));
      src.start(t, vary.range(0, Math.max(0, buf.duration - 0.25)));
      return { sources: [src], end: t + 0.19 };
    });
  }

  function duckWorld(db: number, hold: number): void {
    if (!g) return;
    const t = g.ctx.currentTime, p = g.duck.gain;
    p.cancelScheduledValues(t);
    p.setValueAtTime(p.value, t);
    p.setTargetAtTime(dbToGain(db), t, 0.02);
    p.setTargetAtTime(1, t + hold, 0.15);
  }

  function onShift(dir: -1 | 1, rpm: number): void {
    if (!g) return;
    const t = g.ctx.currentTime;
    // Ignition cut: brief pitch dip (upshift) or blip (downshift) and a gain dip.
    for (let i = 0; i < g.engOscs.length; i++) {
      const d = g.engOscs[i]!.detune;
      const base = g.engDetune[i] ?? 0;
      d.cancelScheduledValues(t);
      d.setValueAtTime(base, t);
      d.setTargetAtTime(base + (dir > 0 ? -220 : 160), t, 0.01);
      d.setTargetAtTime(base, t + 0.04, 0.05);
    }
    const s = g.shiftGain.gain;
    s.cancelScheduledValues(t);
    s.setValueAtTime(s.value, t);
    s.setTargetAtTime(dir > 0 ? 0.35 : 0.7, t, 0.008);
    s.setTargetAtTime(1, t + 0.045, 0.04);
    if (dir < 0 || rpm > 8000) shiftCrackle(dir < 0 ? 1 : 0.7);
  }

  // ---- per-frame update -----------------------------------------------------------------------

  function updateOpponents(graph: Graph, player: CarState, cars: readonly CarState[], t: number): void {
    const n = pickNearest(player, cars, MIX.opponentVoices, MIX.opponentCutoff, nearest);
    const changed = assignSlots(slots, nearest, n);
    for (let s = 0; s < graph.opps.length; s++) {
      const voice = graph.opps[s]!;
      const id = slots[s] ?? -1;
      let car: CarState | null = null;
      if (id !== -1) for (const c of cars) if (c.id === id) { car = c; break; }
      if (!car) { voice.gain.gain.setTargetAtTime(0, t, 0.1); continue; }
      const d = Math.hypot(car.x - player.x, car.z - player.z);
      const att = distanceGain(d);
      const f = rpmToFrequency(car.rpm) * dopplerFactor(closingSpeed(player, car));
      const tc = changed & (1 << s) ? 0.015 : 0.04;
      voice.osc1.frequency.setTargetAtTime(f, t, tc);
      voice.osc2.frequency.setTargetAtTime(f * 2, t, tc);
      const th = clamp(car.throttle, 0, 1);
      voice.filter.frequency.setTargetAtTime(lerp(4000, 900, clamp(d / MIX.opponentCutoff, 0, 1)) * (0.6 + 0.4 * th), t, 0.06);
      voice.gain.gain.setTargetAtTime(opponentGain(th) * att, t, 0.06);
      if (voice.pan) voice.pan.pan.setTargetAtTime(panFromBearing(relativeBearing(player.x, player.z, player.heading, car.x, car.z)), t, 0.05);
    }
  }

  function update(player: CarState, cars: readonly CarState[], dt: number, isPaused: boolean): void {
    if (disposed) return;
    const dir = shiftDirection(prevGear, player.gear);
    prevGear = player.gear;
    if (!g) { paused = isPaused; return; }
    const graph = g;
    const t = graph.ctx.currentTime;
    if (isPaused !== paused) {
      paused = isPaused;
      graph.world.gain.setTargetAtTime(paused ? 0 : MIX.bus.world, t, 0.08);
    }
    if (paused) return;

    if (dir !== 0) onShift(dir, player.rpm);

    // Player engine.
    engineParams(player.rpm, player.throttle, player.speed, ep);
    const [fund, h2, sub, scream] = graph.engOscs;
    fund!.frequency.setTargetAtTime(ep.freq, t, 0.03);
    h2!.frequency.setTargetAtTime(ep.freq * 2, t, 0.03);
    sub!.frequency.setTargetAtTime(ep.freq / 2, t, 0.03);
    scream!.frequency.setTargetAtTime(ep.freq * 4, t, 0.03);
    graph.screamGain.gain.setTargetAtTime(ep.scream * 0.18, t, 0.06);
    graph.engFilter.frequency.setTargetAtTime(ep.cutoff, t, 0.06);
    graph.engOut.gain.setTargetAtTime(ep.gain, t, 0.06);
    graph.lopeDepth.gain.setTargetAtTime(ep.idle * MIX.loopMax.engineLope, t, 0.1);
    graph.intakeGain.gain.setTargetAtTime(ep.intake * MIX.loopMax.intake, t, 0.06);
    graph.burbleGain.gain.setTargetAtTime(ep.burble * MIX.loopMax.burble, t, 0.08);

    // Tyres and wind.
    const sq = squealAmount(player.slip, player.brake, player.speed);
    squealPhase = (squealPhase + (Number.isFinite(dt) ? dt : 0) * 7) % (Math.PI * 2);
    graph.squealFilter.frequency.setTargetAtTime(1250 + 250 * sq + 60 * Math.sin(squealPhase), t, 0.05);
    graph.squealGain.gain.setTargetAtTime(sq * MIX.loopMax.squeal, t, 0.05);
    const w = windAmount(player.speed);
    graph.windFilter.frequency.setTargetAtTime(300 + 1400 * w, t, 0.1);
    graph.windGain.gain.setTargetAtTime(w * MIX.loopMax.wind, t, 0.1);

    // Surfaces.
    const rumble = surfaceRumble(player.surface, player.speed);
    graph.kerbLfo.frequency.setTargetAtTime(kerbPulseHz(player.speed), t, 0.05);
    graph.kerbGain.gain.setTargetAtTime(rumble.kerb * MIX.loopMax.kerb, t, 0.03);
    graph.kerbDepth.gain.setTargetAtTime(rumble.kerb * MIX.loopMax.kerb, t, 0.03);
    graph.grassGain.gain.setTargetAtTime(rumble.grass * MIX.loopMax.grass, t, 0.06);

    updateOpponents(graph, player, cars, t);
  }

  // ---- events ---------------------------------------------------------------------------------

  function event(e: RaceEvent, playerId: number): void {
    if (disposed || !g) return;
    switch (e.type) {
      case 'light': cueTone('light', 440, 0.2); duckWorld(MIX.duck.light.db, MIX.duck.light.hold); break;
      case 'go': cueTone('go', 880, 0.7); duckWorld(MIX.duck.go.db, MIX.duck.go.hold); break;
      case 'hit': if (e.carId === playerId) hit(e.power); break;
      case 'lap': if (e.carId === playerId) { chime(e.personalBest || e.best); duckWorld(MIX.duck.lap.db, MIX.duck.lap.hold); } break;
      case 'finish': if (e.carId === playerId) { fanfare(); duckWorld(MIX.duck.finish.db, MIX.duck.finish.hold); } break;
      default: break; // checkpoint, wrongWay: no sound (see SILENT_EVENTS in manifest.ts)
    }
  }

  // ---- mute and teardown ----------------------------------------------------------------------

  function setMuted(m: boolean): void {
    muted = m;
    if (!g) return;
    g.master.gain.setTargetAtTime(m ? 0 : MIX.master, g.ctx.currentTime, 0.03);
  }

  function dispose(): void {
    if (disposed) return;
    disposed = true;
    for (const c of cleanups) c();
    cleanups.length = 0;
    if (!g) return;
    const graph = g;
    g = null;
    for (const s of graph.loops) { try { s.stop(); } catch { /* not started */ } }
    for (const v of live.values()) for (const s of v.sources) { try { s.stop(); } catch { /* ended */ } }
    live.clear();
    try { graph.ctx.close().catch(noop); } catch { /* already closed */ }
  }

  return {
    unlock,
    update,
    event,
    setMuted,
    get muted() { return muted; },
    dispose,
    debug(): AudioDebug {
      const active = voices.active();
      return {
        state: g ? g.ctx.state : 'none',
        activeVoices: active.length,
        voiceLimit: voices.limit,
        activeKeys: active.map((v) => v.key),
        muted,
        paused,
      };
    },
  };
}
