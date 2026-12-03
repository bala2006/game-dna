/**
 * Voice limiter for sound playback: a fixed number of voices, priorities, and stealing. Pure: it
 * decides which sounds play and which are stolen. The engine's audio API starts and stops the
 * sounds it is told to start and stop, so this module has no browser or audio-context dependency.
 *
 * Rules:
 * - A new sound plays when a voice is free.
 * - When every voice is busy, the lowest-priority voice is stolen, but only by a strictly higher priority.
 *   Ties keep the sound that is already playing (the oldest voice).
 * - `perKeyLimit` caps how many voices one sound key may hold, so a repeated effect cannot take every voice.
 */

export interface VoiceHandle {
  /** Unique, increasing id. Lower ids are older voices. */
  readonly id: number;
  readonly key: string;
  readonly priority: number;
}

export interface PlayResult {
  readonly accepted: boolean;
  /** The new voice when accepted, otherwise null. */
  readonly handle: VoiceHandle | null;
  /** The voice that was stolen to make room, if any. */
  readonly stolen: VoiceHandle | null;
}

export interface Voices {
  readonly limit: number;
  readonly count: number;
  play(key: string, priority: number): PlayResult;
  /** Stops a voice by id. Returns false when that voice is not playing. */
  stop(id: number): boolean;
  /** Playing voices, oldest first. */
  active(): VoiceHandle[];
}

export interface VoicesOptions {
  /** Most voices playing at once, an integer of at least 1. */
  limit: number;
  /** Most voices one key may hold, an integer of at least 1. Defaults to no per-key limit. */
  perKeyLimit?: number;
}

/** Creates a voice limiter. Throws a RangeError for an invalid limit. */
export function createVoices({ limit, perKeyLimit = Infinity }: VoicesOptions): Voices {
  if (!Number.isInteger(limit) || limit < 1) throw new RangeError('limit must be an integer of at least 1');
  if (perKeyLimit !== Infinity && (!Number.isInteger(perKeyLimit) || perKeyLimit < 1)) throw new RangeError('perKeyLimit must be an integer of at least 1');
  let nextId = 1;
  const voices: VoiceHandle[] = [];

  const countKey = (key: string) => voices.reduce((n, v) => n + (v.key === key ? 1 : 0), 0);

  return {
    limit,
    get count() { return voices.length; },

    play(key: string, priority: number): PlayResult {
      if (!Number.isFinite(priority)) throw new RangeError('priority must be a finite number');
      if (countKey(key) >= perKeyLimit) return { accepted: false, handle: null, stolen: null };
      if (voices.length < limit) {
        const handle = { id: nextId++, key, priority };
        voices.push(handle);
        return { accepted: true, handle, stolen: null };
      }
      // Lowest priority wins the steal; among equal priorities the oldest (lowest id) goes.
      let victim = voices[0] as VoiceHandle;
      for (const v of voices) if (v.priority < victim.priority) victim = v;
      if (!(priority > victim.priority)) return { accepted: false, handle: null, stolen: null };
      voices.splice(voices.indexOf(victim), 1);
      const handle = { id: nextId++, key, priority };
      voices.push(handle);
      return { accepted: true, handle, stolen: victim };
    },

    stop(id: number): boolean {
      const i = voices.findIndex((v) => v.id === id);
      if (i < 0) return false;
      voices.splice(i, 1);
      return true;
    },

    active(): VoiceHandle[] {
      return [...voices].sort((a, b) => a.id - b.id);
    },
  };
}
