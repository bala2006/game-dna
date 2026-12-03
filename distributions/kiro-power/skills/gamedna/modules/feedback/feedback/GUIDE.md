# Module: kit/feedback

## What it does
Game feel: trauma screen shake (`createShake`), hit stop (`HitStop`), hit flashes (`Flash`, `flashLevel`), easing curves (`linear`, `quadOut`, `cubicOut`, `backOut`, `elasticOut`), and number tweens (`Tween`). The module is pure: callers pass elapsed time in, and shake noise is seeded. Shake is implemented in `kit/shake` (`camera/shake`) and re-exported here, so existing imports keep working.

## When to use
- Screen shake, a brief freeze on impact, a flash on damage, or a number that counts up.

## When not to use
- Audio. Sound timing belongs to the audio role's module set.

## Public interface
`createShake({ seed, maxOffset, maxAngle, decay, frequency, exponent, reducedMotion })`, `HitStop`, `Flash`, `flashLevel(remaining, duration, easing)`, `Tween`, and the easing functions and `EASINGS`.

## Algorithm and invariants
- Shake works in seconds. Hit stop works in simulation ticks. `Flash` and `Tween` use whatever unit their `dt` is in, which the caller states.
- The same seed and the same `dt` sequence give the same motion.
- Every easing maps 0 to 0 and 1 to 1.
- `reducedMotion` removes the shake offset and keeps the rest of the feedback.

## Reuse and customization
Give each effect its own seed. Keep strength in one place so every impact scales together.

## Porting notes
Keep the seeded noise and the unit for each effect. A port that mixes ticks and seconds changes how long a hit stop lasts.

## Failure cases
- A shake that continues after the game pauses, because its time is not the simulation's time.
- A hit stop applied to the input pipeline as well as the rules, so the player's input is lost.

## Acceptance criteria
- A shake decays to zero offset within its stated duration, and `reducedMotion` gives no offset at any time.

## Related
Skills: `game-feel`, `hud-and-menus`. Modules: `kit/random`, `kit/contracts`, `kit/camera`.
