# Module: kit/shake

## What it does
Trauma-based screen shake. `createShake(options)` returns an object with `add(amount)` to add trauma (clamped to 0 to 1), `update(dt)` to decay trauma and return this frame's offset (x, y and roll angle), `reset()`, and a `reducedMotion` switch that zeroes the offset while trauma still decays.

## When to use
- Impacts, explosions and landings that should shake the camera, in any engine, when the shake must be reproducible from a seed.
- Games that offer a reduced-motion option.

## When not to use
- Keyframed camera animation. Use the engine's animation system.

## Public interface
`createShake({ seed, maxOffset, maxAngle, decay, frequency, exponent, reducedMotion })`, returning `{ trauma, reducedMotion, add, update, reset }`. The module also exports the `Shake`, `ShakeOffset` and `ShakeOptions` types.

## Algorithm and invariants
- Offset is trauma to the power `exponent` (default 2) times `maxOffset`, along seeded noise per channel. Roll is the same shape times `maxAngle`.
- Trauma falls by `decay * dt` per update and never goes below 0.
- `update` returns the same object every call. Copy the values if they must outlive the frame.

## Reuse and customization
Apply x and y in camera space and roll as a rotation about the view axis. In 2D, x and y are pixels. Use one shake per camera so trauma from different sources does not interfere.

## Porting notes
The noise is the Kit's seeded value noise from `kit/random`. A port that uses another noise function will shake differently. Match the fixtures for the decay and reduced-motion rules, which do not depend on the noise.

## Failure cases
- Passing `dt` in milliseconds. Decay becomes a thousand times too fast.
- Reading the returned offset after the next `update`. It is the same object and has changed.

## Acceptance criteria
- Trauma decays by exactly `decay * dt` (fixture `trauma-decays-at-its-rate`).
- Reduced motion returns zero offsets while trauma still decays (fixture `reduced-motion-gives-no-offset-but-still-decays`).

## Related
Modules: `feedback/feedback` (re-exports this module, with hit stop and flashes), `camera/camera` (the three.js rig that applies offsets).
