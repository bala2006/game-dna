export interface LevelRecord { candies: number; time: number; deaths: number }
export interface SaveData { unlocked: number; best: Record<number, LevelRecord>; muted: boolean }

const KEY = 'gravity-flip-save-v1';

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw) as Partial<SaveData>;
      return { unlocked: Math.max(0, Number(d.unlocked) || 0), best: d.best ?? {}, muted: !!d.muted };
    }
  } catch { /* storage unavailable or corrupt: start fresh */ }
  return { unlocked: 0, best: {}, muted: false };
}

export function writeSave(d: SaveData): void {
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* storage unavailable */ }
}

/** Records a finished level, keeping the best candies and time separately. Returns the updated save. */
export function recordLevel(index: number, rec: LevelRecord, levelCount: number): SaveData {
  const d = loadSave();
  const prev = d.best[index];
  d.best[index] = prev
    ? { candies: Math.max(prev.candies, rec.candies), time: Math.min(prev.time, rec.time), deaths: Math.min(prev.deaths, rec.deaths) }
    : rec;
  d.unlocked = Math.min(levelCount - 1, Math.max(d.unlocked, index + 1));
  writeSave(d);
  return d;
}

export function formatTime(ticks: number): string {
  const s = ticks / 60;
  const m = Math.floor(s / 60);
  return `${m}:${(s % 60).toFixed(2).padStart(5, '0')}`;
}
