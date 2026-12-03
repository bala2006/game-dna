# Module: kit/chase

## What it does
Chase camera pose. `chasePose(target, heading, options)` puts the camera `distance` meters behind the target along its heading, at eye height `height`. A look yaw does not move the camera. It is a layer over `kit/shots` with chase semantics.

## When to use
- A follow camera for vehicles or characters that face the way they move.

## When not to use
- Free orbit around a target. Use `kit/orbit`. Overhead views use `kit/top-down`.

## Public interface
`chasePose(target, heading, options)` returns `{ position, lookAt }`. `target` is `[x, y, z]` in meters with Y up. `heading` is radians. `options` overrides the defaults.

## Algorithm and invariants
- Chase uses the heading alone for its circle. The look yaw is ignored by the position, which is why the camera does not swing when the player looks around.
- The pitch limits are applied before the position is computed.

## Reuse and customization
Choose distance and height from the character's size. Pass `minPitch` and `maxPitch` in radians, not degrees.

## Porting notes
Match the sign convention. Behind the target at heading 0 is -z in this module. Engines with +z forward need the opposite sign. The fixture `behind-the-target-along-heading` fixes it.

## Failure cases
- Using a heading in degrees.
- Setting `distance` to zero, which puts the camera inside the target.

## Acceptance criteria
- At heading 0 the camera sits 6.2 m behind the target at 1.9 m height (fixture `behind-the-target-along-heading`).
- A look yaw of 1.2 rad does not change the position (fixture `look-yaw-does-not-move-the-chase-camera`).

## Related
Module: `kit/shots` (pose math, occlusion pull-in and smoothing). Module: `camera/camera` (the three.js rig).
