/**
 * Minimal fake of the Web Audio API for node tests. AudioParam automation applies the target value
 * immediately, so tests can read the value a parameter is heading for. Every create* call is
 * counted, so tests can prove update() allocates no nodes.
 */

export class FakeParam {
  value: number;
  calls = 0;
  constructor(v = 0) { this.value = v; }
  setTargetAtTime(v: number): this { this.value = v; this.calls++; return this; }
  setValueAtTime(v: number): this { this.value = v; this.calls++; return this; }
  linearRampToValueAtTime(v: number): this { this.value = v; this.calls++; return this; }
  exponentialRampToValueAtTime(v: number): this { this.value = v; this.calls++; return this; }
  cancelScheduledValues(): this { return this; }
}

export class FakeNode {
  outputs: unknown[] = [];
  constructor(readonly kind: string) {}
  connect<T>(to: T): T { this.outputs.push(to); return to; }
  disconnect(): void { this.outputs.length = 0; }
}

class FakeSource extends FakeNode {
  started = false;
  stoppedAt: number | null = null;
  onended: (() => void) | null = null;
  start(): void { this.started = true; }
  stop(when = 0): void { this.stoppedAt = when; }
}

export class FakeOscillator extends FakeSource {
  type = 'sine';
  frequency = new FakeParam(440);
  detune = new FakeParam(0);
  constructor() { super('oscillator'); }
}

export class FakeBufferSource extends FakeSource {
  buffer: FakeBuffer | null = null;
  loop = false;
  playbackRate = new FakeParam(1);
  constructor() { super('bufferSource'); }
}

export class FakeGain extends FakeNode { gain = new FakeParam(1); constructor() { super('gain'); } }
export class FakePanner extends FakeNode { pan = new FakeParam(0); constructor() { super('panner'); } }

export class FakeBuffer {
  private readonly data: Float32Array;
  constructor(readonly numberOfChannels: number, readonly length: number, readonly sampleRate: number) { this.data = new Float32Array(length); }
  get duration(): number { return this.length / this.sampleRate; }
  getChannelData(): Float32Array { return this.data; }
}

export class FakeAudioContext {
  static instances: FakeAudioContext[] = [];
  state: 'suspended' | 'running' | 'closed' = 'suspended';
  currentTime = 0;
  readonly sampleRate = 8000;
  readonly destination = new FakeNode('destination');
  created = 0;
  resumeCalls = 0;
  gains: FakeGain[] = [];
  panners: FakePanner[] = [];
  oscillators: FakeOscillator[] = [];
  compressors: FakeNode[] = [];

  constructor() { FakeAudioContext.instances.push(this); }

  resume(): Promise<void> { this.resumeCalls++; if (this.state !== 'closed') this.state = 'running'; return Promise.resolve(); }
  suspend(): Promise<void> { if (this.state !== 'closed') this.state = 'suspended'; return Promise.resolve(); }
  close(): Promise<void> { this.state = 'closed'; return Promise.resolve(); }

  createGain(): FakeGain { this.created++; const g = new FakeGain(); this.gains.push(g); return g; }
  createOscillator(): FakeOscillator { this.created++; const o = new FakeOscillator(); this.oscillators.push(o); return o; }
  createBufferSource(): FakeBufferSource { this.created++; return new FakeBufferSource(); }
  createBiquadFilter(): FakeNode & { type: string; frequency: FakeParam; Q: FakeParam; gain: FakeParam } {
    this.created++;
    return Object.assign(new FakeNode('biquad'), { type: 'lowpass', frequency: new FakeParam(350), Q: new FakeParam(1), gain: new FakeParam(0) });
  }
  createWaveShaper(): FakeNode & { curve: Float32Array | null; oversample: string } {
    this.created++;
    return Object.assign(new FakeNode('waveShaper'), { curve: null, oversample: 'none' });
  }
  createStereoPanner(): FakePanner { this.created++; const p = new FakePanner(); this.panners.push(p); return p; }
  createDynamicsCompressor(): FakeNode {
    this.created++;
    const c = Object.assign(new FakeNode('compressor'), { threshold: new FakeParam(-24), knee: new FakeParam(30), ratio: new FakeParam(12), attack: new FakeParam(0.003), release: new FakeParam(0.25) });
    this.compressors.push(c);
    return c;
  }
  createBuffer(channels: number, length: number, sampleRate: number): FakeBuffer { this.created++; return new FakeBuffer(channels, length, sampleRate); }

  /** The gain node that feeds the limiter (master, carries mute). */
  master(): FakeGain {
    const m = this.gains.find((g) => g.outputs.includes(this.compressors[0]));
    if (!m) throw new Error('master not found');
    return m;
  }

  /** The world bus: the gain feeding the duck gain, which feeds master. */
  world(): FakeGain {
    const m = this.master();
    const duck = this.gains.find((g) => g.outputs.includes(m) && this.gains.some((w) => w.outputs.includes(g)));
    const w = duck && this.gains.find((g) => g.outputs.includes(duck));
    if (!w) throw new Error('world bus not found');
    return w;
  }
}
