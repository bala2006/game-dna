/**
 * Hit points with invulnerability frames, healing and death, plus the damage formula that turns a
 * hit into the amount that actually lands. Pure: time is counted in simulation ticks, the caller
 * advances it with `tick()`, and nothing reads a clock or random source.
 *
 * Units: damage and health share one unit (points). Invulnerability is counted in ticks.
 */

export interface DamageResult {
  /** Points actually removed. */
  readonly applied: number;
  /** True when the hit was refused: the target is dead or still invulnerable. */
  readonly ignored: boolean;
  /** True only on the hit that reduced health to zero. */
  readonly killed: boolean;
}

export interface Health {
  readonly max: number;
  readonly current: number;
  readonly alive: boolean;
  /** Ticks of invulnerability left after the last hit. */
  readonly invulnerableTicks: number;
  damage(amount: number): DamageResult;
  /** Restores points up to `max`. Returns the points restored. Does not revive a dead target. */
  heal(amount: number): number;
  /** Advances invulnerability by one simulation tick. */
  tick(): void;
}

export interface HealthOptions {
  /** Maximum health, a finite number above zero. */
  max: number;
  /** Starting health, clamped to [0, max]. Defaults to `max`. */
  start?: number;
  /** Ticks of invulnerability granted by each landed hit. Defaults to 0. */
  invulnerableTicks?: number;
}

const finiteNonNegative = (value: number, name: string): void => {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(`${name} must be a finite number of at least 0`);
};

/** Creates a health pool. Throws a RangeError for a bad maximum or a negative invulnerability. */
export function createHealth({ max, start = max, invulnerableTicks = 0 }: HealthOptions): Health {
  if (!Number.isFinite(max) || max <= 0) throw new RangeError('max must be a finite number above 0');
  finiteNonNegative(invulnerableTicks, 'invulnerableTicks');
  let current = Math.min(max, Math.max(0, start));
  let alive = current > 0;
  let invulnerableLeft = 0;

  return {
    get max() { return max; },
    get current() { return current; },
    get alive() { return alive; },
    get invulnerableTicks() { return invulnerableLeft; },

    damage(amount: number): DamageResult {
      finiteNonNegative(amount, 'amount');
      if (!alive || invulnerableLeft > 0) return { applied: 0, ignored: true, killed: false };
      const applied = Math.min(amount, current);
      current -= applied;
      if (applied > 0) invulnerableLeft = invulnerableTicks;
      const killed = applied > 0 && current === 0;
      if (killed) alive = false;
      return { applied, ignored: false, killed };
    },

    heal(amount: number): number {
      finiteNonNegative(amount, 'amount');
      if (!alive) return 0;
      const restored = Math.min(amount, max - current);
      current += restored;
      return restored;
    },

    tick(): void {
      if (invulnerableLeft > 0) invulnerableLeft -= 1;
    },
  };
}

export interface DamageModifiers {
  /** Flat reduction taken before the resistance. Defaults to 0. */
  armor?: number;
  /** Fraction of the remaining damage that is absorbed, in [0, 0.9]. Defaults to 0. */
  resistance?: number;
}

/**
 * The damage a hit deals after armor and resistance: `max(0, base - armor) * (1 - resistance)`.
 * Resistance is clamped to [0, 0.9] so a target can never become fully immune by resistance alone.
 */
export function resolveDamage(base: number, { armor = 0, resistance = 0 }: DamageModifiers = {}): number {
  finiteNonNegative(base, 'base');
  finiteNonNegative(armor, 'armor');
  const r = Math.min(0.9, Math.max(0, resistance));
  return Math.max(0, base - armor) * (1 - r);
}
