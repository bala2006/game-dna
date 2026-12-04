/**
 * Asset manifest for the race audio. Every sound is synthesized at runtime: oscillators, or
 * buffers filled once from the seeded generators in ./mix.ts. There are no audio files.
 *
 * Priorities feed the kit voice limiter (src/kit/audio/voices): a new one-shot steals the
 * lowest-priority voice only when its own priority is strictly higher. 3 = rule-carrying cue
 * (start lights), 2 = player feedback, 1 = texture.
 */

/** Root seed for every generated buffer and per-play variation. */
export const AUDIO_SEED = 0xf1a0d10;

export type LoopKey = 'engine' | 'intake' | 'burble' | 'squeal' | 'wind' | 'kerb' | 'grass' | 'opponent';
export type OneShotKey = 'light' | 'go' | 'finish' | 'hit' | 'lap' | 'shift';

export interface LoopDef {
  readonly kind: 'loop';
  readonly source: string;
  readonly drivenBy: string;
  readonly bus: 'world' | 'opponents';
  /** Voices this loop holds for the whole session. */
  readonly voices: number;
  /** Seed label for deriveSeed(AUDIO_SEED, label), or null for pure oscillators. */
  readonly seedLabel: string | null;
}

export interface OneShotDef {
  readonly kind: 'oneShot';
  readonly source: string;
  readonly trigger: string;
  readonly bus: 'sfx' | 'cue';
  readonly priority: 1 | 2 | 3;
  /** Most copies of this key alive at once. */
  readonly perKeyLimit: number;
  readonly seedLabel: string | null;
}

export const LOOPS: Readonly<Record<LoopKey, LoopDef>> = {
  engine: { kind: 'loop', source: 'saw f0 + square 2f0 + saw f0/2 + saw 4f0 -> tanh waveshaper -> lowpass; 11 Hz idle lope LFO', drivenBy: 'player rpm, throttle, speed, gear change', bus: 'world', voices: 1, seedLabel: null },
  intake: { kind: 'loop', source: 'shared noise buffer -> bandpass 2.6 kHz', drivenBy: 'player throttle, rpm', bus: 'world', voices: 1, seedLabel: 'audio/noise' },
  burble: { kind: 'loop', source: 'crackle buffer (14 pops/s) -> bandpass 700 Hz', drivenBy: 'player off-throttle at high rpm', bus: 'world', voices: 1, seedLabel: 'audio/burble' },
  squeal: { kind: 'loop', source: 'shared noise -> bandpass ~1.3 kHz Q 9', drivenBy: 'player slip > 3 m/s, brake lock-up', bus: 'world', voices: 1, seedLabel: 'audio/noise' },
  wind: { kind: 'loop', source: 'shared noise -> lowpass 300..1700 Hz', drivenBy: 'player speed^2', bus: 'world', voices: 1, seedLabel: 'audio/noise' },
  kerb: { kind: 'loop', source: 'triangle 52 Hz amplitude-modulated by a square LFO at speed / 1.6 m', drivenBy: "player surface === 'kerb'", bus: 'world', voices: 1, seedLabel: null },
  grass: { kind: 'loop', source: 'shared noise -> lowpass 220 Hz', drivenBy: "player surface === 'grass'", bus: 'world', voices: 1, seedLabel: 'audio/noise' },
  opponent: { kind: 'loop', source: 'saw f0 + square 2f0 -> lowpass -> gain -> stereo pan', drivenBy: '3 nearest AI cars: rpm, throttle, distance (inverse, ref 6 m, cutoff 150 m), bearing, closing speed (doppler)', bus: 'opponents', voices: 3, seedLabel: null },
};

export const ONE_SHOTS: Readonly<Record<OneShotKey, OneShotDef>> = {
  light: { kind: 'oneShot', source: 'sine + square 440 Hz, 0.2 s', trigger: "RaceEvent 'light'", bus: 'cue', priority: 3, perKeyLimit: 2, seedLabel: null },
  go: { kind: 'oneShot', source: 'sine + square 880 Hz, 0.7 s', trigger: "RaceEvent 'go'", bus: 'cue', priority: 3, perKeyLimit: 1, seedLabel: null },
  finish: { kind: 'oneShot', source: 'C major arpeggio C5 E5 G5 C6, triangle + saw, 2 s', trigger: "RaceEvent 'finish' for the player", bus: 'cue', priority: 3, perKeyLimit: 1, seedLabel: null },
  hit: { kind: 'oneShot', source: 'sine thud 95 -> 38 Hz + noise scrape bandpass 1.1 kHz, length and level from power', trigger: "RaceEvent 'hit' for the player", bus: 'sfx', priority: 2, perKeyLimit: 3, seedLabel: 'audio/vary' },
  lap: { kind: 'oneShot', source: 'sine chime E6 + B6 (+E7 on personal best), 0.9 s', trigger: "RaceEvent 'lap' for the player", bus: 'cue', priority: 2, perKeyLimit: 1, seedLabel: null },
  shift: { kind: 'oneShot', source: 'crackle buffer (40 pops/s) slice -> highpass 500 Hz, 0.18 s', trigger: 'player gear change (detected from CarState.gear)', bus: 'sfx', priority: 1, perKeyLimit: 2, seedLabel: 'audio/crackle' },
};

/** Race events that carry no sound. Reported to the Experience Designer; the events are unchanged. */
export const SILENT_EVENTS = ['checkpoint', 'wrongWay', "'hit'/'lap'/'finish' for AI cars"] as const;
