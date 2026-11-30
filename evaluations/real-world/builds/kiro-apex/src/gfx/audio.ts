/**
 * All sound is synthesised with the Web Audio API: engine, tyres, gravel, wind, beeps, jingles.
 * The AudioContext is only created after a user gesture (browser autoplay rules).
 */
export class Sound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private engineGain: GainNode | null = null;
  private osc: OscillatorNode[] = [];
  private engineFilter: BiquadFilterNode | null = null;
  private tireGain: GainNode | null = null;
  private gravelGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private wantMuted = false;

  get muted(): boolean {
    return this.wantMuted;
  }

  /** Call from any user gesture. Safe to call repeatedly. */
  unlock(): void {
    if (!this.ctx) {
      const Ctor: typeof AudioContext | undefined =
        window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      try {
        this.ctx = new Ctor();
      } catch {
        return;
      }
      this.build(this.ctx);
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume().catch(() => undefined);
  }

  suspend(): void {
    if (this.ctx && this.ctx.state === 'running') void this.ctx.suspend().catch(() => undefined);
  }

  resume(): void {
    if (this.ctx && this.ctx.state === 'suspended') void this.ctx.resume().catch(() => undefined);
  }

  setMuted(m: boolean): void {
    this.wantMuted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.7, this.ctx.currentTime, 0.05);
  }

  private build(ctx: AudioContext): void {
    const master = ctx.createGain();
    master.gain.value = this.wantMuted ? 0 : 0.7;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    this.master = master;

    // Engine: detuned saw + square + sub sine through a resonant low-pass.
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 600;
    filter.Q.value = 3;
    const eg = ctx.createGain();
    eg.gain.value = 0;
    filter.connect(eg).connect(master);
    const parts: [OscillatorType, number, number][] = [
      ['sawtooth', 1, 0.35],
      ['square', 0.5, 0.22],
      ['sine', 0.25, 0.5],
      ['sawtooth', 2.01, 0.08],
    ];
    for (const [type, , vol] of parts) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = 40;
      const g = ctx.createGain();
      g.gain.value = vol;
      o.connect(g).connect(filter);
      o.start();
      this.osc.push(o);
    }
    this.engineFilter = filter;
    this.engineGain = eg;

    // Shared looping white noise for tyres, gravel and wind.
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let seed = 12345;
    for (let i = 0; i < data.length; i++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      data[i] = (seed / 0x7fffffff) * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    noise.start();

    const noiseBranch = (type: BiquadFilterType, freq: number, q: number): GainNode => {
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = q;
      const g = ctx.createGain();
      g.gain.value = 0;
      noise.connect(f).connect(g).connect(master);
      return g;
    };
    this.tireGain = noiseBranch('bandpass', 1900, 7);
    this.gravelGain = noiseBranch('lowpass', 500, 1);
    this.windGain = noiseBranch('highpass', 900, 0.5);
    this.engineRatios = parts.map((p) => p[1]);
  }

  private engineRatios: number[] = [];

  /** Per-frame update of the continuous sounds. */
  update(rpm: number, throttle: number, slip: number, offRoad: boolean, speed: number, active: boolean): void {
    const ctx = this.ctx;
    if (!ctx || !this.engineGain || !this.engineFilter) return;
    const t = ctx.currentTime;
    const tc = 0.04;
    const base = (rpm / 60) * 2; // 4-cylinder firing frequency
    this.osc.forEach((o, i) => o.frequency.setTargetAtTime(base * this.engineRatios[i], t, tc));
    this.engineFilter.frequency.setTargetAtTime(250 + rpm * 0.22 + throttle * 1400, t, tc);
    this.engineGain.gain.setTargetAtTime(active ? 0.1 + throttle * 0.12 : 0, t, 0.08);
    const sp = Math.abs(speed);
    const squeal = active && !offRoad ? Math.min(1, Math.max(0, (slip - 2.2) / 5)) * Math.min(1, sp / 8) : 0;
    this.tireGain?.gain.setTargetAtTime(squeal * 0.22, t, 0.05);
    const gravel = active && offRoad ? Math.min(1, sp / 15) : 0;
    this.gravelGain?.gain.setTargetAtTime(gravel * 0.35, t, 0.05);
    this.windGain?.gain.setTargetAtTime(active ? Math.min(1, (sp / 70) ** 2) * 0.06 : 0, t, 0.1);
  }

  private tone(freq: number, start: number, dur: number, type: OscillatorType = 'square', vol = 0.18): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const g = ctx.createGain();
    const t0 = ctx.currentTime + start;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(this.master);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }

  count(): void {
    this.tone(440, 0, 0.25);
  }

  go(): void {
    this.tone(880, 0, 0.6);
  }

  lap(best: boolean): void {
    this.tone(660, 0, 0.12, 'triangle', 0.22);
    this.tone(best ? 1320 : 990, 0.12, 0.25, 'triangle', 0.22);
  }

  finish(): void {
    const notes = [523, 659, 784, 1047, 784, 1047];
    notes.forEach((f, i) => this.tone(f, i * 0.13, i === notes.length - 1 ? 0.7 : 0.18, 'triangle', 0.22));
  }

  hit(strength: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    this.tone(70 + strength * 40, 0, 0.25, 'sine', 0.25 + strength * 0.35);
    this.tone(160, 0, 0.08, 'square', 0.06 + strength * 0.1);
  }
}
