# Module: kit/vehicle

## What it does
The three.js car: real dimensions in meters, a layout from a preset (`CAR_PRESETS`) or a custom spec (`carLayout`), materials (`carMaterials`), a built model with wheels (`buildCar`), an animation step (`animateCar`) that turns wheels from steer, speed and acceleration, a cockpit view switch (`setCockpitView`), and `measureCar` to check the real size.

## When to use
- A drivable car model in a three.js game built on the Kit, with the handling module for motion.

## When not to use
- A non-three.js engine. The module builds three.js objects.
- Motion. Physics belongs to `kit/handling`; this module only shows it.

## Public interface
`buildCar({ preset, paint, caliper, ... })` returns a view. `animateCar(view, motion, dt)` takes `steerAngle`, `speed`, `lateralAccel`, `longitudinalAccel` and `braking`. `measureCar(view)` returns length, width and height.

## Algorithm and invariants
- Profile heights are absolute. Cabin and roof spans are shares of the length from the tail.
- The model's measured size should match the contract's car size. Check it with `measureCar`.
- Wheel rotation and body roll come from the motion values, never from extra state.

## Reuse and customization
Choose a preset, then override paint and caliper. Keep the spec in the contract when two systems use the car size.

## Porting notes
Rebuild the layout, not the mesh code. Match the dimensions and the axis convention before you match the look.

## Failure cases
- A car whose wheels do not touch the ground in the collision shape. Compare `measureCar` with the physics width and length.
- Cockpit view placed inside the body. Check the camera mount against the layout.

## Acceptance criteria
- `measureCar` returns the spec's length, width and height within a stated tolerance.

## Related
Skills: `vehicle-design`, `vehicle-dynamics`. Modules: `kit/handling`, `kit/camera`, `kit/dispose`.
