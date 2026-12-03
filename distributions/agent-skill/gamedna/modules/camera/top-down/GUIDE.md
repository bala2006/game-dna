# Module: kit/top-down

## What it does
Top-down camera pose. `topDownPose(target, heading, options)` puts the camera `distance` meters above the target and looks straight down at it. The heading does not change the pose; a top-down camera that rotates with the player is a different shot and is not provided here.

## When to use
- Strategy, racing overhead, or map-style views where the whole area around the target must stay in frame.

## When not to use
- Third-person or chase views. Use `kit/chase`. Use `kit/orbit` for a view that the player rotates.

## Public interface
`topDownPose(target, heading, options)` returns `{ position, lookAt }`. `target` is `[x, y, z]` in meters with Y up. `heading` is radians. `options` overrides the defaults.

## Algorithm and invariants
- The camera position is the target with Y raised by `distance`. The look point is the target itself.
- Pitch limits are zero, so the look direction is fixed at straight down.

## Reuse and customization
Choose distance and height from the character's size. Pass `minPitch` and `maxPitch` in radians, not degrees.

## Porting notes
Check that the engine's up axis is Y. With Z up, swap the axis in the position.

## Failure cases
- Using a distance in pixels in a 3D game.
- Expecting the view to rotate with the heading. It does not.

## Acceptance criteria
- A target at (5, 0, 5) gives a camera at (5, 18, 5) looking at (5, 0, 5) (fixture `directly-above-the-target`).

## Related
Module: `kit/shots` (pose math, occlusion pull-in and smoothing). Module: `camera/camera` (the three.js rig).
