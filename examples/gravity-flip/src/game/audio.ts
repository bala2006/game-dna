// Synthesized sound effects and a looping spooky music-box track (Web Audio, no asset files).
export type SfxName = 'flip' | 'flipDown' | 'land' | 'candy' | 'checkpoint' | 'death' | 'respawn' | 'orb' | 'win' | 'click' | 'hover';

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfxBus!: GainNode;
  private musicBus!: GainNode;
  private noiseBuf!: AudioBuffer;
  private timer = 0;
  private nextNote = 0;
  private step = 0;
  private musicOn = false;
  muted = false;

  /** Creates or resumes the context. Call from a user gesture. */
  unlock(): void {
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.8;
      this.master.connect(this.ctx.destination);
      this.sfxBus = this.ctx.createGain(); this.sfxBus.gain.value = 0.9; this.sfxBus.connect(this.master);
      this.musicBus = this.ctx.createGain(); this.musicBus.gain.value = 0.32; this.musicBus.connect(this.master);
      const len = this.ctx.sampleRate;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    if (this.musicOn && !this.timer) this.startScheduler();
  }

  get ready(): boolean { return !!this.ctx && this.ctx.state === 'running'; }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.05);
  }

  private tone(type: OscillatorType, f0: number, f1: number, t: number, dur: number, vol: number, bus?: AudioNode): void {
    const c = this.ctx!;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(bus ?? this.sfxBus);
    o.start(t); o.stop(t + dur + 0.05);
  }

  private noise(t: number, dur: number, vol: number, freq: number, q = 1, sweepTo?: number): void {
    const c = this.ctx!;
    const s = c.createBufferSource(); s.buffer = this.noiseBuf;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.sfxBus);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }

  play(name: SfxName, intensity = 1): void {
    if (!this.ready || this.muted) return;
    const t = this.ctx!.currentTime + 0.005;
    switch (name) {
      case 'flip': this.tone('sine', 260, 820, t, 0.2, 0.22); this.noise(t, 0.22, 0.12, 600, 1.5, 2400); break;
      case 'flipDown': this.tone('sine', 820, 260, t, 0.2, 0.22); this.noise(t, 0.22, 0.12, 2400, 1.5, 600); break;
      case 'land': this.noise(t, 0.09, 0.15 * Math.min(1, intensity), 260, 0.8); this.tone('sine', 120, 60, t, 0.08, 0.15 * Math.min(1, intensity)); break;
      case 'candy': [988, 1319, 1760].forEach((f, i) => this.tone('triangle', f, f, t + i * 0.055, 0.22, 0.16)); break;
      case 'checkpoint': this.tone('sine', 523, 523, t, 1.1, 0.2); this.tone('sine', 784, 784, t, 0.9, 0.12); this.tone('sine', 1568, 1568, t, 0.5, 0.05); break;
      case 'death': this.tone('sawtooth', 440, 55, t, 0.45, 0.14); this.noise(t, 0.35, 0.25, 900, 0.7, 120); break;
      case 'respawn': [392, 523, 659].forEach((f, i) => this.tone('sine', f, f * 1.01, t + i * 0.06, 0.25, 0.1)); break;
      case 'orb': this.tone('sine', 1200, 2400, t, 0.25, 0.14); this.tone('triangle', 1800, 3600, t + 0.05, 0.2, 0.07); break;
      case 'win': [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone('triangle', f, f, t + i * 0.09, 0.5, 0.15)); this.tone('sine', 262, 262, t, 1.2, 0.12); break;
      case 'click': this.tone('square', 660, 880, t, 0.07, 0.06); break;
      case 'hover': this.tone('sine', 520, 520, t, 0.05, 0.04); break;
    }
  }

  // Music: 92 BPM eighth notes in A minor, music box over a soft bass.
  startMusic(): void {
    this.musicOn = true;
    if (this.ctx && !this.timer) this.startScheduler();
  }

  private startScheduler(): void {
    if (!this.ctx) return;
    this.nextNote = this.ctx.currentTime + 0.1;
    this.timer = window.setInterval(() => this.schedule(), 50);
  }

  private schedule(): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const stepDur = 60 / 92 / 2;
    const A = 220;
    const semis = (n: number) => A * Math.pow(2, n / 12);
    const chords = [[0, 3, 7, 12], [-4, 0, 3, 8], [-2, 2, 5, 10], [-5, -1, 2, 7]];
    const pattern = [0, 2, 1, 3, 2, 1, 3, 2];
    while (this.nextNote < c.currentTime + 0.25) {
      const bar = Math.floor(this.step / 8) % chords.length;
      const s = this.step % 8;
      const chord = chords[bar];
      const n = chord[pattern[s]] + (Math.floor(this.step / 32) % 2 ? 12 : 0);
      this.tone('triangle', semis(n + 12), semis(n + 12), this.nextNote, stepDur * 1.8, 0.09, this.musicBus);
      if (s === 0 || s === 4) this.tone('sine', semis(chord[0] - 12), semis(chord[0] - 12), this.nextNote, stepDur * 3.5, 0.18, this.musicBus);
      if (this.step % 32 === 28) this.tone('sine', semis(chord[1] + 24), semis(chord[1] + 24), this.nextNote, 1.4, 0.03, this.musicBus);
      this.nextNote += stepDur;
      this.step++;
    }
  }
}

export const audio = new AudioEngine();
