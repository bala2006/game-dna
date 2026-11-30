/** Formats seconds as m:ss.mmm (e.g. 1:05.042). Null or invalid values show placeholders. */
export function formatTime(seconds: number | null | undefined): string {
  if (seconds == null || !Number.isFinite(seconds) || seconds < 0) return '-:--.---';
  const totalMs = Math.round(seconds * 1000);
  const m = Math.floor(totalMs / 60000);
  const s = Math.floor((totalMs % 60000) / 1000);
  const ms = totalMs % 1000;
  return `${m}:${String(s).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
}

/** Gear and engine rpm for a forward speed in m/s (6-speed box, for sound and HUD). */
export function gearAndRpm(speed: number): { gear: number; rpm: number } {
  const v = Math.abs(speed);
  const tops = [13, 22, 32, 43, 55, 72];
  let gear = tops.length;
  for (let i = 0; i < tops.length; i++) {
    if (v < tops[i]) {
      gear = i + 1;
      break;
    }
  }
  const top = tops[gear - 1];
  const low = gear === 1 ? 0 : tops[gear - 2] * 0.72;
  const t = Math.min(1, Math.max(0, (v - low) / (top - low)));
  return { gear: speed < -0.5 ? -1 : gear, rpm: Math.round(1000 + t * 6800) };
}
