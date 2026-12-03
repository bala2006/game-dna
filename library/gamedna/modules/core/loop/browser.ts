// Browser adapter for the fixed-step loop. Pure timing lives in implementation.ts; these helpers
// touch the page (visibility, user gestures, a development hook) and are the only DOM-dependent part.

export function onPageHidden(onHidden: () => void): () => void {
  const visibility = () => { if (document.hidden) onHidden(); };
  document.addEventListener('visibilitychange', visibility);
  addEventListener('blur', onHidden);
  return () => { document.removeEventListener('visibilitychange', visibility); removeEventListener('blur', onHidden); };
}

const GESTURE_EVENTS = ['pointerdown', 'touchend', 'keydown'] as const;

/** Calls `start` once, on the first pointer, touch or key press. Browsers block audio until then. */
export function onFirstGesture(start: () => void, target: Pick<EventTarget, 'addEventListener' | 'removeEventListener'> = window): void {
  const once = () => {
    for (const type of GESTURE_EVENTS) target.removeEventListener(type, once);
    start();
  };
  for (const type of GESTURE_EVENTS) target.addEventListener(type, once);
}

/**
 * Exposes a test hook as `window[name]` only when the page URL has the `?dev` flag, so shipped
 * builds carry no hook. Returns whether the hook was exposed.
 */
export function exposeDevHook(api: object, { name = '__game', flag = 'dev' } = {}): boolean {
  if (!new URLSearchParams(location.search).has(flag)) return false;
  (globalThis as Record<string, unknown>)[name] = api;
  return true;
}
