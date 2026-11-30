/** Text formats shared by the HUD and the finish screen. Pure. */

/** 62345 ms as "1:02.345"; null or negative as "-:--.---". */
export function formatTime(ms: number | null | undefined): string {
  if (ms === null || ms === undefined || !Number.isFinite(ms) || ms < 0) return '-:--.---';
  const total = Math.round(ms);
  const minutes = Math.floor(total / 60000), seconds = Math.floor((total % 60000) / 1000), millis = total % 1000;
  return `${minutes}:${String(seconds).padStart(2, '0')}.${String(millis).padStart(3, '0')}`;
}

/** A signed gap such as "+0.512" or "-1.204", in seconds with milliseconds. */
export function formatGap(ms: number): string {
  const sign = ms < 0 ? '-' : '+', a = Math.abs(Math.round(ms));
  return `${sign}${Math.floor(a / 1000)}.${String(a % 1000).padStart(3, '0')}`;
}

/** Speed in whole km/h. */
export const formatSpeed = (kmh: number): string => String(Math.max(0, Math.round(kmh)));
