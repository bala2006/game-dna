/**
 * All sound is synthesized at runtime with Web Audio: an engine loop whose pitch follows a fake
 * gearbox rpm, tire squeal and wind from filtered noise, barrier hits, countdown beeps and lap and
 * finish chimes. Sounds react to simulation events and per-frame state; they never decide rules.
 */
import { onFirstGesture, onPageHidden } from './kit/loop.js';
import { createRng, deriveSeed } from './kit/random.js';

export interface DriveSound { speed: number; throttle: number; slip: number; offroad: boolean }

export interface RaceAudio {
  readonly state: AudioContextState | 'unavailable';
  update(s: DriveSound): void;
  beep(go: boolean): void;
  hit(power: number): void;
  chime(kind: 'checkpoint' | 'lap' | 'best' | 'finish'): void;
  setPaused(paused: boolean): void;
  setMuted(muted: boolean): void;
  readonly muted: boolean;
  /** Gear (1-6) and rpm the engine sound uses, for the HUD. */
  readonly gear: number;
  readonly rpm: number;
}

const GEARS = [0, 13, 22, 30, 38, 45, 60];

/** Gear and rpm for a speed in m/s. */
export function gearFor(speed: number): { gear: number; rpm: number } {
  const v = Math.abs(speed);
  let g = 1;
  while (g < 6 && v > (GEARS[g] ?? 99)) g++;
  const lo = GEARS[g - 1] ?? 0, hi = GEARS[g] ?? 60, f = Math.min(1, Math.max(0, (v - lo) / (hi - lo)));
  return { gear: g, rpm: 1100 + f * 5600 + (g === 1 ? 0 : 900 * (1 - f)) };
}

export function createRaceAudio(seed: number): RaceAudio {
  const AC = globalThis.AudioContext ?? (globalThis as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  let gear = 1, rpm = 900, muted = false;
  if (!AC) {
    return { state: 'unavailable', update() {}, beep() {}, hit() {}, chime() {}, setPaused() {}, setMuted(m) { muted = m; }, get muted() { return muted; }, get gear() { return gear; }, get rpm() { return rpm; } };
  }
  const ctx = new AC();
  const rng = createRng(deriveSeed(seed, 'audio'));
  const master = ctx.createGain();
  master.gain.value = 0.9;
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -6;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.15;
  master.connect(limiter).connect(ctx.destination);
  const bus = (v: number) => { const g = ctx.createGain(); g.gain.value = v; g.connect(master); return g; };
  const sfx = bus(0.8), ui = bus(0.6), world = bus(1);
  world.disconnect();
  world.connect(sfx);

  // White noise buffer made once, shared by squeal, wind and hits.
  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = rng.next() * 2 - 1;
  const loopNoise = () => { const src = ctx.createBufferSource(); src.buffer = noise; src.loop = true; return src; };

  // Engine: two detuned oscillators and a sub, through a low-pass that opens with rpm and throttle.
  const engineGain = ctx.createGain();
  engineGain.gain.value = 0;
  const engineFilter = ctx.createBiquadFilter();
  engineFilter.type = 'lowpass';
  engineFilter.Q.value = 2.5;
  engineFilter.connect(engineGain).connect(world);
  const oscA = ctx.createOscillator(), oscB = ctx.createOscillator(), sub = ctx.createOscillator();
  oscA.type = 'sawtooth';
  oscB.type = 'square';
  sub.type = 'sine';
  const gA = ctx.createGain(), gB = ctx.createGain(), gS = ctx.createGain();
  gA.gain.value = 0.32; gB.gain.value = 0.14; gS.gain.value = 0.5;
  oscA.connect(gA).connect(engineFilter);
  oscB.connect(gB).connect(engineFilter);
  sub.connect(gS).connect(engineFilter);

  // Tires and wind from noise.
  const squealSrc = loopNoise(), squealFilter = ctx.createBiquadFilter(), squealGain = ctx.createGain();
  squealFilter.type = 'bandpass';
  squealFilter.frequency.value = 2300;
  squealFilter.Q.value = 9;
  squealGain.gain.value = 0;
  squealSrc.connect(squealFilter).connect(squealGain).connect(world);
  const windSrc = loopNoise(), windFilter = ctx.createBiquadFilter(), windGain = ctx.createGain();
  windFilter.type = 'lowpass';
  windFilter.frequency.value = 600;
  windGain.gain.value = 0;
  windSrc.connect(windFilter).connect(windGain).connect(world);
  const rumbleSrc = loopNoise(), rumbleFilter = ctx.createBiquadFilter(), rumbleGain = ctx.createGain();
  rumbleFilter.type = 'lowpass';
  rumbleFilter.frequency.value = 180;
  rumbleGain.gain.value = 0;
  rumbleSrc.connect(rumbleFilter).connect(rumbleGain).connect(world);

  let started = false;
  const start = () => {
    if (ctx.state !== 'running') void ctx.resume();
    if (started) return;
    started = true;
    const t = ctx.currentTime + 0.02;
    for (const s of [oscA, oscB, sub, squealSrc, windSrc, rumbleSrc]) s.start(t);
  };
  onFirstGesture(start);
  addEventListener('pointerup', start);
  addEventListener('touchend', start);
  onPageHidden(() => void ctx.suspend());
  // Wake a context suspended on blur or a hidden tab at the next sign of the player.
  const wake = () => { if (started && !document.hidden && ctx.state !== 'running') void ctx.resume(); };
  for (const ev of ['focus', 'keydown', 'pointerup', 'touchend'] as const) addEventListener(ev, wake);
  document.addEventListener('visibilitychange', wake);

  const ramp = (p: AudioParam, v: number, tau = 0.06) => p.setTargetAtTime(v, ctx.currentTime, tau);
  const tone = (freq: number, dur: number, type: OscillatorType, gain: number, when = 0, dest: AudioNode = ui) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + when;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.005);
    g.gain.setTargetAtTime(0, t + dur * 0.6, dur * 0.25);
    o.connect(g).connect(dest);
    o.start(t);
    o.stop(t + dur * 2);
  };
  let lastHit = -1;

  return {
    get state() { return ctx.state; },
    get muted() { return muted; },
    get gear() { return gear; },
    get rpm() { return rpm; },
    update(s) {
      const g = gearFor(s.speed);
      gear = g.gear;
      rpm = g.rpm;
      const base = rpm / 60;
      ramp(oscA.frequency, base * 2);
      ramp(oscB.frequency, base * 2 * 1.007);
      ramp(sub.frequency, base);
      ramp(engineFilter.frequency, 380 + rpm * 0.22 + s.throttle * 900);
      ramp(engineGain.gain, 0.1 + 0.11 * s.throttle + 0.04 * (rpm / 6700));
      const squeal = Math.min(1, Math.max(0, (s.slip - 3) / 8)) * (Math.abs(s.speed) > 4 ? 1 : 0) * (s.offroad ? 0.15 : 1);
      ramp(squealGain.gain, squeal * 0.16, 0.05);
      ramp(squealFilter.frequency, 1900 + squeal * 900 + (rng.next() - 0.5) * 60, 0.05);
      const v = Math.min(1, Math.abs(s.speed) / 52);
      ramp(windGain.gain, v * v * 0.18, 0.2);
      ramp(windFilter.frequency, 400 + v * 1400, 0.2);
      ramp(rumbleGain.gain, s.offroad && Math.abs(s.speed) > 2 ? 0.35 * Math.min(1, Math.abs(s.speed) / 20) : 0, 0.08);
    },
    beep(go) { tone(go ? 880 : 440, go ? 0.5 : 0.18, 'square', go ? 0.28 : 0.22); },
    hit(power) {
      const t = ctx.currentTime;
      if (t - lastHit < 0.045) return;
      lastHit = t;
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = noise;
      f.type = 'lowpass';
      f.frequency.value = 900 + power * 2200 * (0.95 + rng.next() * 0.1);
      const peak = (0.35 + power * 0.65) * 10 ** ((rng.next() - 0.5) * 0.1);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.005);
      g.gain.setTargetAtTime(0, t + 0.04, 0.09 + power * 0.08);
      src.connect(f).connect(g).connect(sfx);
      src.start(t, rng.next() * 1.5);
      src.stop(t + 0.8);
      tone(70 + power * 30, 0.25, 'sine', 0.4 * (0.4 + power), 0, sfx);
    },
    chime(kind) {
      if (kind === 'checkpoint') { tone(988, 0.12, 'triangle', 0.22); tone(1319, 0.18, 'triangle', 0.2, 0.08); }
      else if (kind === 'lap' || kind === 'best') {
        const notes = kind === 'best' ? [784, 988, 1175, 1568] : [659, 880, 1047];
        notes.forEach((n, i) => tone(n, 0.2, 'triangle', 0.22, i * 0.09));
      } else [523, 659, 784, 1047, 1319].forEach((n, i) => tone(n, 0.35, 'triangle', 0.24, i * 0.12));
    },
    setPaused(paused) { ramp(world.gain, paused ? 0.18 : 1, 0.05); },
    setMuted(m) { muted = m; ramp(master.gain, m ? 0 : 0.9, 0.03); },
  };
}
