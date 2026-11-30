// All sound is synthesised at runtime with the Web Audio API — no audio files.
// The context is created lazily and resumed on the first user gesture so we
// respect browser autoplay rules.

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private windGain: GainNode | null = null;
  enabled = true;

  private ensure(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const Ctor: typeof AudioContext | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    const ctx = new Ctor();
    const master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
    this.ctx = ctx;
    this.master = master;

    // One second of white noise reused for footsteps, wind and growls.
    const buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;
    return ctx;
  }

  /** Call from a click/keydown/touch so audio is allowed to start. */
  resume(): void {
    const ctx = this.ensure();
    if (ctx && ctx.state === 'suspended') void ctx.resume();
  }

  private now(): number {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  private tone(
    freq: number,
    dur: number,
    type: OscillatorType,
    gain: number,
    when = 0,
    glideTo?: number,
  ): void {
    const ctx = this.ensure();
    if (!ctx || !this.master || !this.enabled) return;
    const t = this.now() + when;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private noise(dur: number, gain: number, filterFreq: number, when = 0): void {
    const ctx = this.ensure();
    if (!ctx || !this.master || !this.noiseBuffer || !this.enabled) return;
    const t = this.now() + when;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = filterFreq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filt).connect(g).connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  footstep(): void {
    this.noise(0.12, 0.25, 220 + Math.random() * 80);
  }

  light(): void {
    // Rising three-note sparkle.
    this.tone(660, 0.18, 'triangle', 0.3, 0);
    this.tone(880, 0.2, 'triangle', 0.25, 0.08);
    this.tone(1320, 0.3, 'sine', 0.2, 0.16);
  }

  jump(): void {
    this.tone(300, 0.18, 'square', 0.15, 0, 520);
  }

  win(): void {
    const notes = [523, 659, 784, 1047];
    notes.forEach((n, i) => this.tone(n, 0.5, 'sawtooth', 0.22, i * 0.12));
  }

  lose(): void {
    this.tone(220, 0.8, 'sawtooth', 0.3, 0, 70);
    this.noise(0.8, 0.25, 120);
  }

  /** Short guttural growl; volume scales with proximity (0..1). */
  growl(intensity: number): void {
    const g = Math.max(0.05, Math.min(0.5, intensity));
    this.noise(0.5, 0.2 * g, 90 + Math.random() * 40);
    this.tone(70, 0.5, 'sawtooth', 0.25 * g, 0, 55);
  }

  /** Low continuous dusk wind bed; call once after resume. */
  startWind(): void {
    const ctx = this.ensure();
    if (!ctx || !this.master || !this.noiseBuffer || this.windGain) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 400;
    const g = ctx.createGain();
    g.gain.value = 0.05;
    src.connect(filt).connect(g).connect(this.master);
    src.start();
    this.windGain = g;
  }
}
