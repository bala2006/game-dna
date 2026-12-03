# Module: kit/controller

## What it does
Character controllers as pure step functions over plain state. A platformer controller works in 2D side view, unit-agnostic, with y growing downward as in Phaser. A ground controller moves a body on foot in meters on the XZ plane, camera-relative. Both take tuning from the caller, read no clock and draw nothing.

## When to use
- A player body that must run, jump, fall and land predictably.
- Coyote time and a jump buffer, which count fixed ticks.

## When not to use
- A vehicle. Use `kit/handling`.

## Public interface
Platformer: `createPlatformerBody`, `createPlatformerStep`, `platformerControl`, `platformerGravity`, `platformerSettle`, `stepPlatformer(body, input, params, dt, isSolid, tileSize, out)`. Ground: `stepGround(body, input, tuning, dt, height, collide, out)`, and `approach` for smooth speed changes.

## Algorithm and invariants
- Speeds are units per second, `dt` is seconds. Coyote time and the jump buffer count fixed ticks.
- `gravitySign` +1 pulls toward +y and a jump sets vy negative. -1 reverses both.
- Ground heading = atan2(forward.x, forward.z). Movement uses the camera's forward and right, with moveY forward and moveX to the right.

## Reuse and customization
Tune with the parameter objects. Do not add a second source of gravity or jump impulse.

## Porting notes
The platformer's sign convention depends on the engine's y direction. Check the jump direction on the first frame. The ground controller depends on the camera basis, so port the camera first.

## Failure cases
- A jump that fires while falling because the buffer is not cleared on landing.
- Ground movement that drifts when the camera basis is not normalized.

## Acceptance criteria
- A jump reaches the stated height in ticks, and coyote time allows a jump for the stated number of ticks after leaving a ledge.

## Related
Skills: `character-movement`, `collision-and-response`, `input-and-controls`. Modules: `kit/collision`, `kit/random`.
