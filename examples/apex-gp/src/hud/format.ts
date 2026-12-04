/**
 * Pure HUD formatting helpers. No DOM, so they run under vitest in node.
 * Times are seconds, speeds m/s, as in src/contracts.ts.
 */

export const EMPTY_TIME = '-:--.---';

/** m:ss.mmm. Non-finite input gives the placeholder; with `emptyIfZero`, 0 or less does too (LAST/BEST before a lap exists). */
export function formatLapTime(seconds: number, emptyIfZero = false): string {
  if (!Number.isFinite(seconds)) return EMPTY_TIME;
  if (seconds <= 0) {
    if (emptyIfZero) return EMPTY_TIME;
    seconds = 0;
  }
  const ms = Math.round(seconds * 1000);
  const m = Math.floor(ms / 60000);
  const s = Math.floor(ms / 1000) % 60;
  const f = ms % 1000;
  return `${m}:${String(s).padStart(2, '0')}.${String(f).padStart(3, '0')}`;
}

/** Whole laps a car is behind the leader. A car 0.9 laps back is not lapped. */
export function lapsDown(leaderDistance: number, carDistance: number, trackLength: number): number {
  if (!(trackLength > 0)) return 0;
  return Math.max(0, Math.floor((leaderDistance - carDistance) / trackLength + 1e-9));
}

function lapsText(n: number): string {
  return `+${n} LAP${n === 1 ? '' : 'S'}`;
}

/** Timing-tower gap: "LEADER", "+1 LAP" when lapped, otherwise "+1.234". */
export function formatGap(gapSeconds: number, isLeader: boolean, laps = 0): string {
  if (isLeader) return 'LEADER';
  if (laps >= 1) return lapsText(laps);
  const g = Number.isFinite(gapSeconds) ? Math.max(0, gapSeconds) : 0;
  return `+${g.toFixed(3)}`;
}

/** Signed delta vs a reference: "-0.123" is faster, "+0.456" slower. */
export function formatDelta(delta: number): string {
  if (!Number.isFinite(delta)) return '';
  const r = Math.round(delta * 1000) / 1000;
  return `${r < 0 ? '-' : '+'}${Math.abs(r).toFixed(3)}`;
}

/** Gear label: R when rolling backwards, N for gear 0, else 1..8. */
export function formatGear(gear: number, speed: number): string {
  if (speed < -0.5) return 'R';
  if (!(gear >= 1)) return 'N';
  return String(Math.min(8, Math.round(gear)));
}

/** km/h as an integer string. */
export function formatSpeed(speed: number): string {
  return String(Math.round(Math.abs(Number.isFinite(speed) ? speed : 0) * 3.6));
}

/** Lap counter "2/3": the lap being driven, capped at the total. */
export function formatLapCounter(lapsCompleted: number, total: number, finished: boolean): string {
  const cur = finished ? total : Math.min(total, Math.max(1, lapsCompleted + 1));
  return `${cur}/${total}`;
}

/** 0xRRGGBB to "#rrggbb". */
export function cssColor(hex: number): string {
  return `#${(hex & 0xffffff).toString(16).padStart(6, '0')}`;
}

/** Results column: winner's total time, "+gap", "+N LAPS" or "DNF". */
export function formatClassification(
  car: { finished: boolean; finishTime: number; lap: number },
  winner: { finished: boolean; finishTime: number; lap: number },
): string {
  if (!car.finished) return 'DNF';
  if (car === winner) return formatLapTime(car.finishTime);
  const laps = winner.lap - car.lap;
  if (laps >= 1) return lapsText(laps);
  return `+${Math.max(0, car.finishTime - winner.finishTime).toFixed(3)}`;
}

export const SHIFT_LED_COUNT = 15;
/** First LED lights at this rpm. */
export const SHIFT_LED_START = 9000;
/** All LEDs lit; above this they flash (shift now). */
export const SHIFT_LED_FLASH = 12200;
/** Blink rate while flashing, Hz. Kept at 3 to stay within the photosensitive-flash limit. */
export const SHIFT_LED_BLINK_HZ = 3;

export type LedColor = 'green' | 'red' | 'blue';

export function ledColor(i: number): LedColor {
  return i < 5 ? 'green' : i < 10 ? 'red' : 'blue';
}

export interface ShiftLights {
  /** LEDs lit, 0..15. */
  lit: number;
  /** Over the shift point. */
  flash: boolean;
  /** Whether lit LEDs are visible this frame (false during the off half of a blink). */
  on: boolean;
}

/** Shift-light state. Reduced motion keeps the LEDs steady instead of blinking. */
export function shiftLights(rpm: number, timeSeconds: number, reducedMotion: boolean): ShiftLights {
  const r = Number.isFinite(rpm) ? rpm : 0;
  if (r > SHIFT_LED_FLASH) {
    const on = reducedMotion ? true : Math.floor(timeSeconds * SHIFT_LED_BLINK_HZ * 2) % 2 === 0;
    return { lit: SHIFT_LED_COUNT, flash: true, on };
  }
  const f = (r - SHIFT_LED_START) / (SHIFT_LED_FLASH - SHIFT_LED_START);
  const lit = Math.max(0, Math.min(SHIFT_LED_COUNT, Math.ceil(f * SHIFT_LED_COUNT - 1e-9)));
  return { lit, flash: false, on: true };
}

export const CAMERA_LABELS: Readonly<Record<string, string>> = {
  chase: 'CHASE CAM',
  cockpit: 'COCKPIT',
  thirdPerson: 'THIRD PERSON',
};
