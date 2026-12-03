# Module: kit/random

## What it does
A seeded pseudo-random generator (`createRng`), value noise (`createNoise`), and small shaping helpers: `clamp`, `lerp`, `smoothstep`, `wrapAngle`, `ease`, `shuffle`, `weightedPick`, and `deriveSeed` to split one seed into independent streams. Only 32-bit integer arithmetic is used, so the same seed gives the same stream on every JavaScript engine.

## When to use
- Any randomness that affects game rules, levels, drops or enemy choices.
- Procedural visuals that must rebuild the same way from a seed.

## When not to use
- Security-sensitive randomness. This generator is for games, not for secrets.
- Anything that must differ between runs by design, such as a live ad slot.

## Public interface
`createRng(seed)` returns `next()`, `int(min, max)`, `range(min, max)` and `state()`. Save `state()` and resume with `restoreRng(state)`. `createNoise(seed)` returns a 2D or 3D value noise. `deriveSeed(seed, label)` gives a stable child seed for a subsystem.

## Algorithm and invariants
- A stream depends only on its seed. Two generators with the same seed produce identical sequences.
- `next()` returns a float in [0, 1). `int` is inclusive at both ends.
- Derive a child seed for each system. Do not share one generator between systems that run in a different order.

## Reuse and customization
Create one generator per system and save its state with the save module. Use `deriveSeed` for per-level or per-enemy streams.

## Porting notes
Port the integer operations exactly. Use the target's 32-bit multiply with the same overflow behavior, or the sequences will differ. The unit tests fix the outputs for several seeds. No shared fixtures file exists yet; add one before you port.

## Failure cases
- A generator that is shared between systems makes results depend on call order. Give each system its own stream.
- Floating-point helpers that clamp inputs silently can hide a unit error. Check the range at the call site.

## Acceptance criteria
- The same seed gives the same first 20 values (the unit tests check this).
- `int(min, max)` never leaves its range over a large sample.

## Related
Skills: `fixed-step-simulation`, `procedural-assets`. Modules: `kit/world`, `kit/rooms`, `kit/steering`.
