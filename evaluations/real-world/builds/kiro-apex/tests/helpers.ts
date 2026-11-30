import { forwardSpeed, type DriveInput } from '../src/core/car';
import type { Game } from '../src/core/game';
import { clamp, wrapAngle } from '../src/core/math';
import { pointAt, projectLocal } from '../src/core/track';

/**
 * A simple deterministic driver used by the tests to prove every generated circuit is
 * drivable at speed: pure-pursuit steering plus braking for the corners ahead.
 */
export function autopilot(game: Game): DriveInput {
  const { track, car } = game;
  const p = projectLocal(track, car.x, car.z, car.hint);
  const v = forwardSpeed(car);
  const look = 9 + Math.max(0, v) * 0.35;
  const target = pointAt(track, p.s + look);
  const desired = Math.atan2(target.z - car.z, target.x - car.x);
  const steer = clamp(wrapAngle(desired - car.heading) * 3, -1, 1);

  const decel = 16;
  let targetSpeed = 80;
  for (let d = 0; d < 160; d += 4) {
    const s = (p.s + d) % track.length;
    const idx = Math.min(track.count - 1, Math.floor(s / track.spacing));
    const k = Math.abs(track.curvature[idx]);
    const corner = k > 1e-4 ? Math.sqrt(11 / k) : 80;
    targetSpeed = Math.min(targetSpeed, Math.sqrt(corner * corner + 2 * decel * d));
  }
  return {
    steer,
    throttle: v < targetSpeed - 0.5 ? 1 : 0,
    brake: v > targetSpeed + 1.5 ? 1 : 0,
  };
}

/** Runs `seconds` of simulation with a constant or computed input. */
export function run(game: Game, seconds: number, input: DriveInput | ((g: Game) => DriveInput)): void {
  const steps = Math.round(seconds * 120);
  for (let i = 0; i < steps; i++) game.step(typeof input === 'function' ? input(game) : input);
}

export const GAS: DriveInput = { steer: 0, throttle: 1, brake: 0 };
export const IDLE: DriveInput = { steer: 0, throttle: 0, brake: 0 };
