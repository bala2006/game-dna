# Module: kit/first-person

## What it does
First-person camera pose. `firstPersonPose(target, heading, options)` puts the eye at 1.6 m above the target and looks along the heading. Pitch is clamped to plus or minus 1.4 rad. It is a layer over `kit/shots`.

## When to use
- A first-person view in any engine, where the camera pose must be testable without a renderer.

## When not to use
- Third-person or orbit views. Use `kit/chase`, `kit/orbit` or `kit/shots` directly.

## Public interface
`firstPersonPose(target, heading, options)` returns `{ position, lookAt }`. `target` is `[x, y, z]` in meters with Y up. `heading` is radians. `options` overrides the defaults.

## Algorithm and invariants
- Forward on the ground is (sin heading, cos heading) in (x, z). Look pitch raises or lowers the look point, not the eye.
- Pitch is clamped to the limits before the look point is computed.

## Reuse and customization
Choose distance and height from the character's size. Pass `minPitch` and `maxPitch` in radians, not degrees.

## Porting notes
Check the forward axis in the engine first. A camera that looks along the wrong axis passes the fixtures only if the fixtures are read with the same convention. Match the fixture `quarter-turn-looks-along-x`.

## Failure cases
- Pitch given in degrees. The limits are radians.
- Eye height in the wrong unit, such as feet.

## Acceptance criteria
- At zero pitch and zero heading the eye sits at 1.6 m above the target and looks one meter ahead along +z (fixture `eye-at-height-looking-along-heading`).

## Related
Module: `kit/shots` (pose math, occlusion pull-in and smoothing). Module: `camera/camera` (the three.js rig).
