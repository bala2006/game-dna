import type { GroundPoint } from '../src/kit/world.js';
import { idleInput, TrailSim, type SimInput } from '../src/sim.js';

export const SEEDS = [1, 7, 42, 2024, 90210];

/** Steps `n` ticks with the same input built by `make` (called per tick). */
export function run(sim: TrailSim, n: number, make: (tick: number) => Partial<SimInput> = () => ({})): void {
  for (let i = 0; i < n; i++) sim.step({ ...idleInput(), ...make(i) });
}

/** Drives the walker toward `target` with camera-relative input, as a player would. Returns true on arrival. */
export function walkTo(sim: TrailSim, target: GroundPoint, { arrive = 0.4, sprint = false, maxTicks = 3600, onTick }: {
  arrive?: number; sprint?: boolean; maxTicks?: number; onTick?: () => void;
} = {}): boolean {
  for (let i = 0; i < maxTicks; i++) {
    const b = sim.body, dx = target.x - b.x, dz = target.z - b.z;
    if (Math.hypot(dx, dz) <= arrive) return true;
    sim.step({ ...idleInput(Math.atan2(dx, dz)), moveY: 1, sprint });
    onTick?.();
  }
  return false;
}

/** Stops the walker in place. */
export function settle(sim: TrailSim, ticks = 30): void {
  run(sim, ticks, () => ({ cameraYaw: sim.body.facing }));
}
