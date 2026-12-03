# Module: kit/shots

## What it does
Camera pose math for five shots: first-person, third-person, chase, orbit and top-down. `shotPose(kind, target, heading, options)` returns the camera position and the point it looks at. `approach` smooths a value toward a target independently of frame rate. `pullInForOcclusion` leaves a clear view alone and brings the camera in to just short of an obstruction that a sight test found. The margin is a fraction of the segment, not a distance. `clampPitch` keeps the pitch within its limits.

## When to use
- Choosing where the camera goes in a three.js, Unity, Godot or Unreal game when the camera logic must be testable without a renderer.
- Shots that must match across frame rates.

## When not to use
- A complete camera rig with input handling and three.js objects. The three.js rig is in `camera/camera`.
- A 2D game. Use the engine's 2D camera.

## Public interface
`shotPose(kind, target, heading, { distance, height, yaw, pitch, minPitch, maxPitch })`. `approach(current, target, dt, tau)`. `pullInForOcclusion(target, desired, clearFraction, marginFraction)`. `clampPitch(pitch, min, max)`. Shot kinds are the strings `first-person`, `third-person`, `chase`, `orbit` and `top-down`.

## Algorithm and invariants
- Y is up. The forward direction on the ground is (sin yaw, cos yaw) in (x, z).
- Third-person adds the look yaw to the target heading. Chase uses the heading alone. Orbit uses the look yaw alone. The three differ only in this choice.
- `approach` covers about 63% of the remaining distance after `tau` seconds, whatever the frame rate. A `tau` of zero snaps.
- Pitch is clamped before the position is computed.

## Reuse and customization
Feed `clearFraction` from the engine's raycast along the segment from target to desired position. Choose `tau` from the feel you want: a short time constant tracks tightly, a long one drifts.

## Porting notes
Port the coordinate convention first. A camera that looks along the wrong axis passes a unit test and fails in the engine. Check the forward and up axes in the engine's documentation, then match the fixtures, which use Y up and the (sin, cos) forward.

## Failure cases
- A pitch range given in degrees where radians are expected. Check units at the call site.
- An occlusion fraction from a ray that starts inside the target's collider. The camera then sits on the target.
- Smoothing with a frame time that is not seconds. `approach` expects seconds.

## Acceptance criteria
- Two half-second steps of `approach` give the same value as one full second (unit test), so the result does not depend on the frame count. The fixture `approach-time-constant` fixes the value at one time constant.
- The camera never ends inside a blocked segment: `pullInForOcclusion` returns a point before the obstruction (fixture `occlusion-half-clear`).

## Related
Skills: `camera-systems`, `input-and-controls`. Modules: `camera/camera` (the three.js rig), `interaction` inputs in `kit/input`, `kit/character` for the body being followed.
