# Module: kit/health

## What it does
Hit points with invulnerability frames, healing and death. `createHealth` returns a pool whose `damage(amount)` reports how much landed, whether the hit was ignored, and whether it killed. `tick()` counts invulnerability down in simulation ticks. `resolveDamage(base, { armor, resistance })` gives the damage a hit deals after armor and resistance.

## When to use
- Player and enemy health in a game with discrete hits and short invulnerability after a hit.
- Any damage formula that combines a flat armor value with a percentage resistance.

## When not to use
- Continuous damage over time that needs its own tick accounting. Build that on top of `damage`, one call per tick.
- Health that is shared across networked players. Synchronization is outside this module.

## Public interface
`createHealth({ max, start, invulnerableTicks })` returns `damage`, `heal`, `tick` and the readonly `current`, `max`, `alive` and `invulnerableTicks`. `resolveDamage(base, { armor, resistance })` returns a number.

## Algorithm and invariants
- `damage` removes at most the remaining health. A hit that lands grants `invulnerableTicks` of protection, and a zero-point hit grants none.
- A hit on a dead or protected target returns `ignored: true` and removes nothing.
- The hit that reduces health to zero reports `killed: true` once. Later hits are ignored.
- `heal` never exceeds `max` and never revives a dead target.
- Resistance is clamped to [0, 0.9]. Armor is subtracted before resistance is applied.

## Reuse and customization
Keep one health pool per character. Apply `resolveDamage` at the hit site so the formula is visible in one place. Choose `invulnerableTicks` from the simulation rate: 0.5 seconds at 60 ticks per second is 30.

## Porting notes
Port the three rules exactly: the order of armor and resistance, the zero-point hit that grants no protection, and the single kill report. The fixtures in `fixtures.json` describe these rules in language-neutral form.

## Failure cases
- Damage applied inside an animation or at a rate the tick does not drive. Invulnerability then expires at the wrong time.
- Healing a dead target through a separate code path. Check `alive` before every heal.
- Negative or non-finite amounts. The module throws a RangeError rather than guessing.

## Acceptance criteria
- Invulnerability lasts exactly the configured number of ticks (the fixture `invulnerability-in-ticks`).
- A target is killed once and never revived by healing (the fixture `killed-once-then-ignored`).

## Related
Skills: `game-mechanics`, `enemy-ai`. Modules: `kit/events` (announce kills), `kit/contracts` (tick rate).
