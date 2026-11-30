/**
 * Best lap and best race per track seed, saved with the Kit's versioned, checksummed save slot.
 * Keeps the 60 most recently raced tracks. Storage failures (private mode, quota) never break a race.
 */
import { createSaveSystem, memoryStorage, type StorageLike } from './kit/save.js';

export interface TrackRecord { lapMs: number; raceMs: number; at: number }
interface RecordBook { counter: number; tracks: Record<string, TrackRecord> }

const isBook = (d: unknown): d is RecordBook => {
  if (typeof d !== 'object' || d === null) return false;
  const b = d as RecordBook;
  return Number.isInteger(b.counter) && typeof b.tracks === 'object' && b.tracks !== null
    && Object.values(b.tracks).every((r) => Number.isFinite(r?.lapMs) && Number.isFinite(r?.raceMs) && Number.isFinite(r?.at));
};

export interface Records {
  get(seed: number): TrackRecord | null;
  /** Records a finished race. Returns the record before this race and which records it beat. */
  submit(seed: number, lapMs: number, raceMs: number): { previous: TrackRecord | null; newLap: boolean; newRace: boolean; current: TrackRecord };
}

export function createRecords(storage: StorageLike = memoryStorage(), limit = 60): Records {
  const slot = createSaveSystem<RecordBook>({ key: 'apex-sprint:records', version: 1, storage, validate: isBook });
  let book: RecordBook = slot.load()?.data ?? { counter: 0, tracks: {} };
  return {
    get(seed) { return book.tracks[String(seed)] ?? null; },
    submit(seed, lapMs, raceMs) {
      const key = String(seed), previous = book.tracks[key] ?? null;
      const newLap = !previous || lapMs < previous.lapMs, newRace = !previous || raceMs < previous.raceMs;
      const current = { lapMs: Math.min(lapMs, previous?.lapMs ?? Infinity), raceMs: Math.min(raceMs, previous?.raceMs ?? Infinity), at: book.counter + 1 };
      const tracks = { ...book.tracks, [key]: current };
      const keys = Object.keys(tracks).sort((a, b) => (tracks[b]?.at ?? 0) - (tracks[a]?.at ?? 0));
      for (const k of keys.slice(limit)) delete tracks[k];
      book = { counter: book.counter + 1, tracks };
      slot.save(book);
      return { previous, newLap, newRace, current };
    },
  };
}

/** `localStorage` when it works, otherwise an in-memory store. */
export function safeStorage(): StorageLike {
  try {
    const s = globalThis.localStorage;
    const probe = '__apex_probe__';
    s.setItem(probe, '1');
    s.removeItem(probe);
    return s;
  } catch {
    return memoryStorage();
  }
}
