/**
 * Reduced-motion setting, stored the way Gravity Shift stores its comfort settings: one localStorage
 * entry per game, falling back to the OS reduced-motion preference when the player has not chosen.
 */
export interface ComfortStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const KEY = 'ridgeline-racer:settings';

const browserStore = (): ComfortStore | null => (typeof localStorage === 'undefined' ? null : localStorage);
const systemPrefersReducedMotion = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The saved choice if one readable exists, otherwise the OS preference. */
export function loadReducedMotion(store: ComfortStore | null = browserStore(), systemPrefers = systemPrefersReducedMotion()): boolean {
  try {
    const raw = store?.getItem(KEY);
    if (raw == null) return systemPrefers;
    const { reducedMotion } = JSON.parse(raw) as { reducedMotion?: unknown };
    return typeof reducedMotion === 'boolean' ? reducedMotion : systemPrefers;
  } catch {
    return systemPrefers;
  }
}

export function saveReducedMotion(reducedMotion: boolean, store: ComfortStore | null = browserStore()): void {
  try {
    store?.setItem(KEY, JSON.stringify({ reducedMotion }));
  } catch {
    // Storage can be unavailable (private mode, sandboxed frame). The choice then lasts for this page only.
  }
}

/** Camera jitter in world units: off-road rumble plus hit shake, both off under reduced motion. */
export function cameraRumble({ reducedMotion, offroad, shake }: { reducedMotion: boolean; offroad: number; shake: number }): number {
  return reducedMotion ? 0 : offroad + shake;
}
