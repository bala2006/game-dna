/** All sound is synthesised with Web Audio at runtime. */
export class Sfx {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private engineGain!: GainNode;
  private engineFilter!: BiquadFilterNode;
  private osc1!: OscillatorNode;
  private osc2!: OscillatorNode;
  private skidGain!: GainNode;
  private windGain!: GainNode;
  private noise!: AudioBuffer;
  private lastHit = 0;
  muted = false;

  /** Must be called from a user gesture (browser autoplay rules). */
  unlock(): void {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.55;
    this.master.connect(ctx.destination);

    // White noise buffer shared by skid, wind and impacts.
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    this.engineFilter = ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 600;
    this.engineFilter.Q.value = 4;
    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0;
    this.osc1 = ctx.createOscillator();
    this.osc1.type = 'sawtooth';
    this.osc2 = ctx.createOscillator();
    this.osc2.type = 'square';
    const g2 = ctx.createGain();
    g2.gain.value = 0.45;
    this.osc1.connect(this.engineFilter);
    this.osc2.connect(g2).connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain).connect(this.master);
    this.osc1.start();
    this.osc2.start();

    this.skidGain = this.loopNoise('bandpass', 1500, 1.2);
    this.windGain = this.loopNoise('lowpass', 420, 0.7);
  }

  private loopNoise(type: BiquadFilterType, freq: number, q: number): GainNode {
    const ctx = this.ctx as AudioContext;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.value = 0;
    src.connect(f).connect(g).connect(this.master);
    src.start();
    return g;
  }

  /** Per-frame engine/skid/wind update. speed in m/s. */
  update(speed: number, throttle: number, slip: number, active: boolean): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime;
    const v = Math.abs(speed);
    // Five fake gears for a shifting engine note.
    const gears = [0, 13, 23, 33, 44, 70];
    let gear = 0;
    while (gear < gears.length - 2 && v > gears[gear + 1]) gear++;
    const frac = (v - gears[gear]) / (gears[gear + 1] - gears[gear]);
    const rpm = 900 + Math.min(1, frac) * 5600 + throttle * 400;
    const f = (rpm / 60) * 2;
    this.osc1.frequency.setTargetAtTime(f, t, 0.03);
    this.osc2.frequency.setTargetAtTime(f * 0.5 * 1.01, t, 0.03);
    this.engineFilter.frequency.setTargetAtTime(350 + throttle * 1500 + rpm * 0.15, t, 0.05);
    const on = active && !this.muted ? 1 : 0;
    this.engineGain.gain.setTargetAtTime(on * (0.1 + throttle * 0.14), t, 0.05);
    this.skidGain.gain.setTargetAtTime(on * Math.min(0.35, Math.max(0, slip - 2.5) * 0.06), t, 0.05);
    this.windGain.gain.setTargetAtTime(on * Math.min(0.25, v / 220), t, 0.1);
  }

  private tone(freq: number, dur: number, type: OscillatorType, vol: number, delay = 0): void {
    const ctx = this.ctx;
    if (!ctx || this.muted) return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  beep(go: boolean): void {
    this.tone(go ? 880 : 440, go ? 0.6 : 0.25, 'square', 0.18);
  }

  checkpoint(): void {
    this.tone(1046, 0.15, 'triangle', 0.2);
  }

  lap(best: boolean): void {
    this.tone(784, 0.2, 'triangle', 0.22);
    this.tone(best ? 1568 : 1175, 0.35, 'triangle', 0.22, 0.12);
  }

  finish(): void {
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.5, 'triangle', 0.2, i * 0.13));
  }

  hit(impact: number): void {
    const ctx = this.ctx;
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    if (now - this.lastHit < 0.12) return;
    this.lastHit = now;
    const vol = Math.min(0.9, 0.15 + impact * 0.05);
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 700 + impact * 60;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    src.connect(f).connect(g).connect(this.master);
    src.start(now, Math.random());
    src.stop(now + 0.4);
    this.tone(55, 0.3, 'sine', vol * 0.8);
  }

  setPaused(paused: boolean): void {
    if (!this.ctx) return;
    if (paused) void this.ctx.suspend();
    else void this.ctx.resume();
  }
}
