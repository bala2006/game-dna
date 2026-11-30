import { describe, expect, it } from 'vitest';
import { memoryStorage } from '../src/kit/save.js';
import { createRecords } from '../src/records.js';

describe('track records', () => {
  it('keep the best lap and race per seed across reloads, and report what a race beat', () => {
    const storage = memoryStorage();
    const first = createRecords(storage).submit(42, 44_550, 129_383);
    expect(first).toMatchObject({ previous: null, newLap: true, newRace: true });
    const again = createRecords(storage);
    expect(again.get(42)).toMatchObject({ lapMs: 44_550, raceMs: 129_383 });
    const second = again.submit(42, 43_000, 131_000);
    expect(second).toMatchObject({ newLap: true, newRace: false });
    expect(createRecords(storage).get(42)).toMatchObject({ lapMs: 43_000, raceMs: 129_383 });
    expect(createRecords(storage).get(7)).toBeNull();
  });

  it('keep only the most recent tracks and survive corrupted storage', () => {
    const storage = memoryStorage();
    const r = createRecords(storage, 3);
    for (const seed of [1, 2, 3, 4]) r.submit(seed, 40_000, 120_000);
    const reloaded = createRecords(storage, 3);
    expect(reloaded.get(1)).toBeNull();
    expect(reloaded.get(4)).not.toBeNull();
    storage.setItem('apex-sprint:records', 'gds:1:deadbeef:{"broken"');
    expect(createRecords(storage).get(4)).toBeNull();
  });
});
