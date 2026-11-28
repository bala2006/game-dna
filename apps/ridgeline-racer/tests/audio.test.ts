import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRng } from '@gamedna/kit/random';
import { createEngineSound } from '../src/audio.js';

class FakeParam {
  value = 0;
  setTargetAtTime(): void {}
}

class FakeNode {
  connect(): this {
    return this;
  }
}

class FakeOscillator extends FakeNode {
  frequency = new FakeParam();
  type = '';
  start(): void {}
}

class FakeGain extends FakeNode {
  gain = new FakeParam();
}

class FakeFilter extends FakeNode {
  frequency = new FakeParam();
  type = '';
}

/** Starts suspended, as a browser does for an AudioContext created outside a running gesture. */
class FakeAudioContext {
  static instances: FakeAudioContext[] = [];
  state: 'suspended' | 'running' = 'suspended';
  currentTime = 0;
  sampleRate = 48000;
  destination = new FakeNode();
  resume = vi.fn(async () => {
    this.state = 'running';
  });
  constructor() {
    FakeAudioContext.instances.push(this);
  }
  createGain(): FakeGain {
    return new FakeGain();
  }
  createBiquadFilter(): FakeFilter {
    return new FakeFilter();
  }
  createOscillator(): FakeOscillator {
    return new FakeOscillator();
  }
}

function lastContext(): FakeAudioContext {
  const ctx = FakeAudioContext.instances.at(-1);
  if (!ctx) throw new Error('no AudioContext was created');
  return ctx;
}

beforeEach(() => {
  FakeAudioContext.instances = [];
  vi.stubGlobal('AudioContext', FakeAudioContext);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('engine sound audio start', () => {
  it('creates no AudioContext before the first gesture', () => {
    createEngineSound(createRng(1));
    expect(FakeAudioContext.instances).toHaveLength(0);
  });

  it('resumes a suspended context on the first start, so the engine is audible', () => {
    const sound = createEngineSound(createRng(1));
    sound.start();
    const ctx = lastContext();
    expect(ctx.resume).toHaveBeenCalledTimes(1);
    expect(ctx.state).toBe('running');
  });

  it('resumes again on a later start after the browser suspended the context', () => {
    const sound = createEngineSound(createRng(1));
    sound.start();
    const ctx = lastContext();
    ctx.state = 'suspended';
    sound.start();
    expect(ctx.resume).toHaveBeenCalledTimes(2);
    expect(ctx.state).toBe('running');
  });
});
