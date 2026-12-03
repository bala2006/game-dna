# Module: kit/orbit

## What it does
Orbit camera pose. `orbitPose(target, heading, options)` places the camera on a circle around the target at `distance`, using the absolute `yaw` option. The `heading` argument is accepted for call-site symmetry with the other shots and does not affect the pose. It is a layer over `kit/shots`.

## When to use
- A view the player rotates freely around a character, a vehicle or a prop.

## When not to use
- A view that follows the target heading. Use `kit/chase`.

## Public interface
`orbitPose(target, heading, options)` returns `{ position, lookAt }`. `target` is `[x, y, z]` in meters with Y up. `heading` is radians. `options` overrides the defaults.

## Algorithm and invariants
- Yaw is absolute: forward on the ground is (sin yaw, cos yaw) in (x, z), and the camera sits on the opposite side of that direction.
- The eye is `height` above the target; the camera rises by `distance * sin(pitch)`.

## Reuse and customization
Choose distance and height from the character's size. Pass `minPitch` and `maxPitch` in radians, not degrees.

## Porting notes
Keep yaw absolute in the port. A port that adds the heading will swing the camera with the vehicle. Fixture `target-heading-is-ignored` catches that.

## Failure cases
- Feeding the target heading as `yaw` and expecting the camera to follow it. Use `kit/chase` for that.

## Acceptance criteria
- A yaw of pi/2 puts the camera 5 m away on the -x side, at 1.5 m height (fixture `yaw-places-the-camera-on-the-circle`).
- Changing the heading to 2.5 rad does not move it (fixture `target-heading-is-ignored`).

## Related
Module: `kit/shots` (pose math, occlusion pull-in and smoothing). Module: `camera/camera` (the three.js rig).
