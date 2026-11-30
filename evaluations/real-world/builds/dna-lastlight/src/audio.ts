/**
 * Every sound is synthesised here with Web Audio: wind, crickets, footsteps, the match and the lantern's
 * catch, the zombie's groans and screech, a heartbeat as it nears, and the end stings. Buses feed a master
 * gain and a limiter. Sounds react to simulation events; none decides a rule.
 */
import { onFirstGesture, onPageHidden } from './kit/loop.js';
import { createRng, deriveSeed, clamp, lerp } from './kit/random.js';

export interface Listener { x: number; z: number; yaw: number }

export interface GameAudio {
  readonly state: AudioContextState | 'unavailable';
  readonly muted: boolean;
  toggleMute(): void;
  setPaused(paused: boolean): void;
  footstep(gain: number): void;
  jump(): void;
  land(weight: number): void;
  light(): void;
  screech(x: number, z: number): void;
  won(): void;
  lost(): void;
  click(): void;
  /** Back to the opening mix after a restart. */
  restart(): void;
  /** Per rendered frame: ambience, heartbeat and groans follow the zombie. */
  update(dt: number, listener: Listener, zombie: { x: number; z: number; mode: string; active: boolean }, lit: number): void;
}

const SILENT: GameAudio = {
  state: 'unavailable', muted: true, toggleMute() {}, setPaused() {}, footstep() {}, jump() {}, land() {}, light() {}, screech() {}, won() {}, lost() {}, click() {}, restart() {}, update() {},
};

export function createAudio(seed: number): GameAudio {
  const Ctor = globalThis.AudioContext ?? (globalThis as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return SILENT;
  const ctx = new Ctor();
  const rng = createRng(deriveSeed(seed, 'audio'));
  const master = ctx.createGain(), limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -6; limiter.knee.value = 0; limiter.ratio.value = 20; limiter.attack.value = 0.003; limiter.release.value = 0.15;
  master.connect(limiter).connect(ctx.destination);
  const bus = (g: number) => { const n = ctx.createGain(); n.gain.value = g; n.connect(master); return n; };
  const BUS = { sfx: 0.8, ui: 0.6, music: 0.4, ambience: 0.5 };
  const buses = { sfx: bus(BUS.sfx), ui: bus(BUS.ui), music: bus(BUS.music), ambience: bus(BUS.ambience) };
  let muted = false;

  const resume = () => { if (ctx.state !== 'running') void ctx.resume(); };
  onFirstGesture(resume);
  addEventListener('pointerup', resume);
  addEventListener('keydown', resume);
  onPageHidden(() => { if (document.hidden) void ctx.suspend(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) resume(); });

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  { const d = noise.getChannelData(0), r = createRng(deriveSeed(seed, 'noise')); for (let i = 0; i < d.length; i++) d[i] = r.next() * 2 - 1; }

  // Voice limits: at most 4 copies of one sound, retriggers within 40 ms dropped.
  const voices = new Map<string, { last: number; live: number }>();
  const voice = (key: string): boolean => {
    const v = voices.get(key) ?? { last: -1, live: 0 };
    voices.set(key, v);
    if (ctx.currentTime - v.last < 0.04 || v.live >= 4) return false;
    v.last = ctx.currentTime;
    v.live++;
    return true;
  };
  const done = (key: string) => () => { const v = voices.get(key); if (v) v.live = Math.max(0, v.live - 1); };

  /** Gain envelope: 5 ms ramps at both ends, so nothing clicks. */
  const env = (t: number, attack: number, hold: number, release: number, peak: number): GainNode => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + Math.max(0.005, attack));
    g.gain.setValueAtTime(peak, t + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + hold + Math.max(0.005, release));
    return g;
  };
  const noiseBurst = (key: string, out: AudioNode, { dur, type, freq, q = 1, peak, attack = 0.004, sweep }: { dur: number; type: BiquadFilterType; freq: number; q?: number; peak: number; attack?: number; sweep?: number }) => {
    if (!voice(key)) return;
    const t = ctx.currentTime, src = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    src.buffer = noise;
    src.playbackRate.value = 0.9 + rng.next() * 0.2;
    f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur);
    const g = env(t, attack, 0, dur, peak);
    src.connect(f).connect(g).connect(out);
    src.onended = done(key);
    src.start(t, rng.next() * 1.5);
    src.stop(t + dur + 0.05);
  };
  const tone = (out: AudioNode, { type = 'sine', freq, to, at = 0, dur, peak, attack = 0.01 }: { type?: OscillatorType; freq: number; to?: number; at?: number; dur: number; peak: number; attack?: number }) => {
    const t = ctx.currentTime + at, o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = env(t, attack, 0, dur, peak);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + attack + dur + 0.05);
  };
  const panned = (pan: number, gain: number): AudioNode => {
    const p = ctx.createStereoPanner(), g = ctx.createGain();
    p.pan.value = clamp(pan, -0.7, 0.7);
    g.gain.value = gain;
    p.connect(g).connect(buses.sfx);
    return p;
  };

  // Ambience: wind through a slowly wandering low-pass, and the drone bed on the music bus.
  const wind = ctx.createBufferSource(), windFilter = ctx.createBiquadFilter(), windGain = ctx.createGain(), lfo = ctx.createOscillator(), lfoGain = ctx.createGain();
  wind.buffer = noise; wind.loop = true;
  windFilter.type = 'lowpass'; windFilter.frequency.value = 420; windFilter.Q.value = 0.7;
  lfo.frequency.value = 0.06; lfoGain.gain.value = 220;
  lfo.connect(lfoGain).connect(windFilter.frequency);
  windGain.gain.value = 0.32;
  wind.connect(windFilter).connect(windGain).connect(buses.ambience);
  wind.start(); lfo.start();
  const drone = ctx.createGain(), droneFilter = ctx.createBiquadFilter();
  drone.gain.value = 0.0;
  droneFilter.type = 'lowpass'; droneFilter.frequency.value = 260;
  droneFilter.connect(drone).connect(buses.music);
  for (const [f, type, g] of [[55, 'sine', 0.5], [82.4, 'sine', 0.3], [110.3, 'sawtooth', 0.06], [164.2, 'triangle', 0.08]] as const) {
    const o = ctx.createOscillator(), og = ctx.createGain();
    o.type = type; o.frequency.value = f; o.detune.value = (rng.next() - 0.5) * 12; og.gain.value = g;
    o.connect(og).connect(droneFilter);
    o.start();
  }
  drone.gain.setTargetAtTime(0.22, ctx.currentTime + 0.5, 2);

  let nextCricket = 0, nextGroan = 2 + rng.next() * 3, nextBeat = 0, clock = 0;
  const groan = (pan: number, gain: number, chase: boolean) => {
    if (!voice('groan')) return;
    const t = ctx.currentTime, dur = 0.9 + rng.next() * 0.8, base = (chase ? 120 : 92) * (0.9 + rng.next() * 0.2);
    const o = ctx.createOscillator(), vib = ctx.createOscillator(), vibGain = ctx.createGain(), formant = ctx.createBiquadFilter(), low = ctx.createBiquadFilter();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(base, t);
    o.frequency.linearRampToValueAtTime(base * 0.78, t + dur);
    vib.frequency.value = 5 + rng.next() * 3; vibGain.gain.value = base * 0.04;
    vib.connect(vibGain).connect(o.frequency);
    formant.type = 'bandpass'; formant.frequency.value = 480 + rng.next() * 160; formant.Q.value = 3;
    low.type = 'lowpass'; low.frequency.value = 900;
    const g = env(t, 0.12, dur * 0.5, dur * 0.5, 0.55);
    o.connect(formant).connect(low).connect(g).connect(panned(pan, gain));
    o.onended = done('groan');
    o.start(t); vib.start(t);
    o.stop(t + dur + 0.3); vib.stop(t + dur + 0.3);
  };
  const where = (l: Listener, x: number, z: number) => {
    const dx = x - l.x, dz = z - l.z, d = Math.hypot(dx, dz);
    // Camera right is (-cos yaw, sin yaw); the pan follows that axis.
    const pan = d > 0.01 ? (dx * -Math.cos(l.yaw) + dz * Math.sin(l.yaw)) / d : 0;
    const gain = 3 / (3 + Math.max(0, d - 3));
    return { d, pan, gain };
  };
  let lastListener: Listener = { x: 0, z: 0, yaw: 0 };

  return {
    get state() { return ctx.state; },
    get muted() { return muted; },
    toggleMute() {
      muted = !muted;
      master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.03);
    },
    setPaused(paused) {
      const k = paused ? 0.25 : 1;
      buses.sfx.gain.setTargetAtTime(BUS.sfx * k, ctx.currentTime, 0.05);
      buses.ambience.gain.setTargetAtTime(BUS.ambience * k, ctx.currentTime, 0.05);
      buses.music.gain.setTargetAtTime(BUS.music * k, ctx.currentTime, 0.05);
    },
    footstep(gain) { noiseBurst('step', buses.sfx, { dur: 0.07 + rng.next() * 0.03, type: 'bandpass', freq: 380 + rng.next() * 260, q: 1.4, peak: 0.35 * gain }); },
    jump() { noiseBurst('jump', buses.sfx, { dur: 0.16, type: 'bandpass', freq: 500, q: 0.8, peak: 0.18, sweep: 1400 }); },
    land(weight) {
      noiseBurst('land', buses.sfx, { dur: 0.12, type: 'lowpass', freq: 600, peak: 0.35 + 0.3 * weight });
      tone(buses.sfx, { freq: 90, to: 45, dur: 0.14, peak: 0.25 + 0.25 * weight });
    },
    light() {
      // Match strike, the flame catching, then a warm chord.
      noiseBurst('strike', buses.sfx, { dur: 0.14, type: 'highpass', freq: 2400, peak: 0.45, attack: 0.002 });
      noiseBurst('whoosh', buses.sfx, { dur: 0.55, type: 'bandpass', freq: 300, q: 0.7, peak: 0.4, attack: 0.08, sweep: 1800 });
      for (const [f, at] of [[523.25, 0.12], [659.25, 0.2], [783.99, 0.28], [1046.5, 0.36]] as const) tone(buses.sfx, { freq: f, at, dur: 1.6, peak: 0.09, attack: 0.02 });
    },
    screech(x, z) {
      const w = where(lastListener, x, z), out = panned(w.pan, Math.max(0.35, w.gain));
      tone(out, { type: 'sawtooth', freq: 320, to: 760, dur: 0.55, peak: 0.25, attack: 0.04 });
      tone(out, { type: 'square', freq: 333, to: 690, dur: 0.5, peak: 0.08, attack: 0.04 });
      noiseBurst('screech', out, { dur: 0.6, type: 'bandpass', freq: 1500, q: 2, peak: 0.25, attack: 0.05 });
    },
    won() {
      drone.gain.setTargetAtTime(0.05, ctx.currentTime, 0.5);
      for (const [f, at] of [[261.63, 0], [329.63, 0.15], [392, 0.3], [523.25, 0.45], [659.25, 0.6], [783.99, 0.75]] as const) tone(buses.sfx, { type: 'triangle', freq: f, at, dur: 2.8, peak: 0.12, attack: 0.05 });
    },
    lost() {
      drone.gain.setTargetAtTime(0.0, ctx.currentTime, 0.8);
      noiseBurst('hit', buses.sfx, { dur: 0.4, type: 'lowpass', freq: 900, peak: 0.7, attack: 0.002 });
      for (const f of [65.4, 69.3, 98, 103.8]) tone(buses.sfx, { type: 'sawtooth', freq: f, to: f * 0.7, dur: 2.2, peak: 0.08, attack: 0.02 });
    },
    click() { tone(buses.ui, { type: 'triangle', freq: 880, dur: 0.05, peak: 0.12, attack: 0.002 }); },
    restart() {
      drone.gain.cancelScheduledValues(ctx.currentTime);
      drone.gain.setTargetAtTime(0.22, ctx.currentTime, 0.8);
      nextGroan = clock + 3 + rng.next() * 3;
    },
    update(dt, listener, zombie, lit) {
      lastListener = listener;
      clock += dt;
      if (ctx.state !== 'running') return;
      const t = ctx.currentTime;
      // Crickets: three quick pulses from somewhere in the grass. They fall silent as the zombie nears.
      const w = where(listener, zombie.x, zombie.z), near = zombie.active ? clamp(1 - (w.d - 2) / 14, 0, 1) : 0;
      if (clock > nextCricket) {
        nextCricket = clock + 0.5 + rng.next() * 1.4 + near * 2;
        if (near < 0.6) {
          const out = panned(rng.next() * 1.4 - 0.7, 0.5);
          for (let k = 0; k < 3; k++) tone(out, { freq: 4200 + rng.next() * 300, at: k * 0.028, dur: 0.018, peak: 0.025 * (1 - near), attack: 0.003 });
        }
      }
      if (zombie.active && clock > nextGroan) {
        const chase = zombie.mode !== 'hunt';
        nextGroan = clock + (chase ? 1.6 : 3.2) + rng.next() * (chase ? 1.5 : 3.5);
        groan(w.pan, w.gain, chase);
      }
      // Heartbeat inside 14 m: faster and louder as it closes in.
      if (near > 0 && clock > nextBeat) {
        const rate = lerp(1.1, 2.6, near);
        nextBeat = clock + 1 / rate;
        tone(buses.sfx, { freq: 62, to: 40, dur: 0.12, peak: 0.45 * near });
        tone(buses.sfx, { freq: 58, to: 38, at: 0.17, dur: 0.1, peak: 0.3 * near });
      }
      droneFilter.frequency.setTargetAtTime(240 + lit * 70 + near * 260, t, 0.5);
    },
  };
}
