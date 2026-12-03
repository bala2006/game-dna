# Module: kit/camera

## What it does
Camera rigs for a three.js `PerspectiveCamera`. `VIEW_PRESETS` define the follow, orbit, fixed and mount views. `createCameraRig(camera, options)` moves the camera toward its target each frame, widens the field of view with speed, limits the pitch, and swings back to the default view after a stated time without look input.

## When to use
- Third-person, chase, orbit and cockpit cameras in a three.js game built on the Kit.

## When not to use
- A 2D camera. Phaser's camera system handles 2D games.

## Public interface
`VIEW_PRESETS`, `createCameraRig(camera, { views, start, ground, occlude, near, onChange })` returns `setView(next)` and `update(dt, target, look)`. The rig reads the target's position and heading; it does not own them.

## Algorithm and invariants
- Field of view is in degrees, at rest and at top speed.
- Pitch limits are in radians, down then up.
- Look input without any target input for the stated number of seconds swings the view back to the preset.
- Smoothing is frame-rate independent, so the view looks the same at 30 and 144 frames per second.

## Reuse and customization
Choose a preset and adjust the distance, the pitch limits and the smoothing. Keep the pitch limits in the contract when the UI or the level depends on them.

## Porting notes
Port the smoothing as an exponential approach with a time constant, not a fixed fraction per frame. Check the camera's forward direction against the engine's convention.

## Failure cases
- The camera passes through a wall. Pass an `occlude` check so the rig pulls the camera in when the view is blocked.
- A pitch limit that is not symmetric in radians, so the view flips at the top.

## Acceptance criteria
- At 30 and 144 frames per second, the camera position after one simulated second agrees within a stated tolerance.
- The camera does not end inside a tested wall.

## Related
Skills: `camera-systems`, `input-and-controls`. Modules: `kit/input`, `kit/character`, `kit/vehicle`.
