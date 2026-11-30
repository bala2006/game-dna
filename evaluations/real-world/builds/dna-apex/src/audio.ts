/**
 * Every sound is synthesized with Web Audio: an engine whose pitch follows a 6-speed gearbox,
 * tire squeal from slip, wind and road roar from speed, grass rumble, barrier hits and UI tones.
 * The context is created and resumed from a user gesture (keydown, mouse pointerdown, touch
 * pointerup or touchend), suspended on hidden tabs, and every bus ends in a limiter.
 * Sounds react to simulation events and state; they never decide rules.
 */
import { createRng, clamp, type Rng } from './kit/random.js';

/** Upper speed of each gear in m/s; the last one is top speed. */
const GEARS = [13, 21, 29, 37, 45, 53];
const IDLE_RPM = 950, RED_RPM = 7600;

/** Engine rpm and gear for a road speed. Pure, so the HUD and tests can share it. */
export function engineRpm(speed: number): { rpm: number; gear: number } {
  const v = Math.abs(speed);
  let gear = 0;
  while (gear < GEARS.length - 1 && v > (GEARS[gear] ?? 0)) gear++;
  const lo = gear === 0 ? 0 : (GEARS[gear - 1] ?? 0) * 0.72, hi = GEARS[gear] ?? 53;
  const t = clamp((v - lo) / (hi - lo), 0, 1);
  return { rpm: IDLE_RPM + (RED_RPM - IDLE_RPM) * (gear === 0 ? t : 0.35 + 0.65 * t), gear: gear + 1 };
}

export interface AudioFrame {
  speed: number;
  throttle: number;
  slip: number;
  offroad: boolean;
  /** True while the world is running (not paused, not before the first frame). */
  live: boolean;
}

export interface GameAudio {
  readonly state: AudioContextState | 'none';
  readonly muted: boolean;
  setMuted(muted: boolean): void;
  setPaused(paused: boolean): void;
  update(f: AudioFrame): void;
  hit(power: number): void;
  beep(kind: 'count' | 'go' | 'lap' | 'best' | 'finish' | 'ui'): void;
  dispose(): void;
}

interface Graph {
  ctx: AudioContext;
  master: GainNode;
  world: GainNode;
  ui: GainNode;
  engine: { oscA: OscillatorNode; oscB: OscillatorNode; sub: OscillatorNode; filter: BiquadFilterNode; gain: GainNode };
  squeal: { filter: BiquadFilterNode; gain: GainNode };
  wind: { filter: BiquadFilterNode; gain: GainNode };
  rumble: { gain: GainNode };
  noise: AudioBuffer;
}

function noiseBuffer(ctx: AudioContext, rng: Rng, seconds = 2): AudioBuffer {
  const b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = rng.next() * 2 - 1;
  return b;
}

function buildGraph(): Graph {
  const ctx = new AudioContext();
  const rng = createRng(77);
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -6;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.15;
  const master = ctx.createGain();
  master.connect(limiter).connect(ctx.destination);
  const bus = (g: number) => { const n = ctx.createGain(); n.gain.value = g; n.connect(master); return n; };
  const world = bus(0.8), ui = bus(0.6);
  const noise = noiseBuffer(ctx, rng);
  const loop = () => { const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true; s.start(); return s; };

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.Q.value = 3;
  const gain = ctx.createGain();
  gain.gain.value = 0;
  filter.connect(gain).connect(world);
  const osc = (type: OscillatorType, detune: number, level: number) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.detune.value = detune;
    g.gain.value = level;
    o.connect(g).connect(filter);
    o.start();
    return o;
  };
  const engine = { oscA: osc('sawtooth', 0, 0.5), oscB: osc('square', 9, 0.25), sub: osc('sine', 0, 0.6), filter, gain };

  const sqFilter = ctx.createBiquadFilter();
  sqFilter.type = 'bandpass';
  sqFilter.frequency.value = 1900;
  sqFilter.Q.value = 6;
  const sqGain = ctx.createGain();
  sqGain.gain.value = 0;
  loop().connect(sqFilter).connect(sqGain).connect(world);

  const wFilter = ctx.createBiquadFilter();
  wFilter.type = 'lowpass';
  wFilter.frequency.value = 600;
  const wGain = ctx.createGain();
  wGain.gain.value = 0;
  loop().connect(wFilter).connect(wGain).connect(world);

  const rFilter = ctx.createBiquadFilter();
  rFilter.type = 'lowpass';
  rFilter.frequency.value = 140;
  const rGain = ctx.createGain();
  rGain.gain.value = 0;
  loop().connect(rFilter).connect(rGain).connect(world);

  return { ctx, master, world, ui, engine, squeal: { filter: sqFilter, gain: sqGain }, wind: { filter: wFilter, gain: wGain }, rumble: { gain: rGain }, noise };
}

export function createGameAudio({ muted: startMuted = false } = {}): GameAudio {
  let graph: Graph | null = null, muted = startMuted, paused = false, lastHit = -1;
  const variation = createRng(5150);

  const ensure = () => {
    if (!graph) {
      try { graph = buildGraph(); } catch { return; }
      graph.master.gain.value = muted ? 0 : 1;
    }
    if (graph.ctx.state !== 'running' && !document.hidden) void graph.ctx.resume();
  };
  const onKey = (e: KeyboardEvent) => { if (e.code !== 'Escape') ensure(); };
  const onPointerDown = (e: PointerEvent) => { if (e.pointerType === 'mouse') ensure(); };
  const onTouchEnd = () => ensure();
  addEventListener('keydown', onKey);
  addEventListener('pointerdown', onPointerDown);
  addEventListener('pointerup', onTouchEnd);
  addEventListener('touchend', onTouchEnd);
  const onVisibility = () => { if (graph) void (document.hidden ? graph.ctx.suspend() : graph.ctx.resume()); };
  document.addEventListener('visibilitychange', onVisibility);

  const ramp = (p: AudioParam, v: number, tau = 0.06) => { if (graph) p.setTargetAtTime(v, graph.ctx.currentTime, tau); };

  function tone(freqs: readonly number[], { dur = 0.16, gap = 0.12, type = 'sine' as OscillatorType, level = 0.35 } = {}): void {
    if (!graph || graph.ctx.state !== 'running') return;
    const { ctx, ui } = graph;
    freqs.forEach((f, i) => {
      const t = ctx.currentTime + i * gap, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type;
      o.frequency.value = f;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(level, t + 0.008);
      g.gain.setTargetAtTime(0, t + dur * 0.6, dur * 0.25);
      o.connect(g).connect(ui);
      o.start(t);
      o.stop(t + dur + 0.4);
    });
  }

  return {
    get state() { return graph ? graph.ctx.state : 'none'; },
    get muted() { return muted; },
    setMuted(m) {
      muted = m;
      if (graph) ramp(graph.master.gain, m ? 0 : 1, 0.03);
    },
    setPaused(p) {
      paused = p;
      if (graph) ramp(graph.world.gain, p ? 0.8 * 0.18 : 0.8, 0.05);
    },
    update(f) {
      if (!graph || graph.ctx.state !== 'running') return;
      const { engine, squeal, wind, rumble } = graph;
      const live = f.live && !paused;
      const { rpm } = engineRpm(f.speed);
      const hz = (rpm / 60) * 2;
      ramp(engine.oscA.frequency, hz, 0.05);
      ramp(engine.oscB.frequency, hz * 0.5, 0.05);
      ramp(engine.sub.frequency, hz * 0.5, 0.05);
      ramp(engine.filter.frequency, 380 + rpm * 0.32 + f.throttle * 900, 0.06);
      ramp(engine.gain.gain, live ? 0.11 + 0.1 * f.throttle + 0.03 * (rpm / RED_RPM) : 0.03, 0.07);
      const sq = live ? clamp((f.slip - 3) / 9, 0, 1) * (f.offroad ? 0.2 : 1) : 0;
      ramp(squeal.gain.gain, sq * 0.16, 0.05);
      ramp(squeal.filter.frequency, 1700 + f.slip * 40, 0.1);
      const v = clamp(Math.abs(f.speed) / 52, 0, 1);
      ramp(wind.gain.gain, live ? 0.02 + 0.12 * v * v : 0, 0.15);
      ramp(wind.filter.frequency, 400 + 1400 * v, 0.2);
      ramp(rumble.gain.gain, live && f.offroad ? 0.35 * clamp(Math.abs(f.speed) / 20, 0, 1) : 0, 0.08);
    },
    hit(power) {
      if (!graph || graph.ctx.state !== 'running') return;
      const { ctx, world, noise } = graph;
      if (ctx.currentTime - lastHit < 0.05) return;
      lastHit = ctx.currentTime;
      const t = ctx.currentTime, level = (0.25 + 0.6 * power) * (1 + variation.range(-0.1, 0.1));
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = noise;
      src.playbackRate.value = 0.7 + variation.range(-0.04, 0.04);
      f.type = 'lowpass';
      f.frequency.value = 900 + 1400 * power;
      g.gain.setValueAtTime(level, t);
      g.gain.setTargetAtTime(0, t + 0.02, 0.07 + 0.08 * power);
      src.connect(f).connect(g).connect(world);
      src.start(t, variation.range(0, 1.5));
      src.stop(t + 0.8);
      const thump = ctx.createOscillator(), tg = ctx.createGain();
      thump.frequency.setValueAtTime(95, t);
      thump.frequency.exponentialRampToValueAtTime(42, t + 0.25);
      tg.gain.setValueAtTime(level * 0.9, t);
      tg.gain.setTargetAtTime(0, t + 0.03, 0.08);
      thump.connect(tg).connect(world);
      thump.start(t);
      thump.stop(t + 0.6);
    },
    beep(kind) {
      if (kind === 'count') tone([523.25], { dur: 0.18 });
      else if (kind === 'go') tone([1046.5], { dur: 0.45, level: 0.4 });
      else if (kind === 'lap') tone([659.25, 880], { dur: 0.16 });
      else if (kind === 'best') tone([659.25, 830.6, 987.8, 1318.5], { dur: 0.18, gap: 0.09, type: 'triangle' });
      else if (kind === 'finish') tone([523.25, 659.25, 783.99, 1046.5, 1318.5], { dur: 0.3, gap: 0.11, type: 'triangle', level: 0.4 });
      else tone([740], { dur: 0.08, level: 0.2 });
    },
    dispose() {
      removeEventListener('keydown', onKey);
      removeEventListener('pointerdown', onPointerDown);
      removeEventListener('pointerup', onTouchEnd);
      removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('visibilitychange', onVisibility);
      void graph?.ctx.close();
      graph = null;
    },
  };
}
