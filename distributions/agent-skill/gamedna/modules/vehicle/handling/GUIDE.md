# Module: kit/handling

## What it does
Arcade vehicle handling on the ground plane. Velocity splits into forward speed and lateral slide. Grip removes slide each tick, and drifting keeps more of it. `stepVehicle` advances a state by `dt` using the input and a tuning object. `bounceOffWall` reflects the velocity off a wall with a restitution and a keep factor.

## When to use
- Arcade driving where the car must feel responsive and stop predictably.

## When not to use
- Simulation-grade tire models. This module is tuned for play, not for engineering accuracy.

## Public interface
`createVehicleState(x, z, heading)`, `createVehicleStep()`, `stepVehicle(state, input, tuning, dt, out, limit)`, `bounceOffWall(body, nx, nz, depth, restitution, keep)`.

## Algorithm and invariants
- Meters, seconds and radians. +Y is up, +Z is forward, the ground plane is XZ, and heading = atan2(forward.x, forward.z).
- Positive steer raises the heading, which turns the car left. At heading 0 the driver faces +Z and +X is on the left.
- Every tuning number comes from the caller.

## Reuse and customization
Put tuning in one object per vehicle class. Use `limit` to cap top speed per surface.

## Porting notes
Port the sign convention for steer first. A left/right flip passes a straight-line test and fails the first corner.

## Failure cases
- A steer input applied at zero speed turns the car in place. Scale steer by speed.
- Restitution above 1 adds energy at each wall hit.

## Acceptance criteria
- From a standstill, the state reaches the stated top speed within the stated time, and braking from top speed stops within the stated distance.

## Related
Skills: `vehicle-dynamics`, `input-and-controls`. Modules: `kit/vehicle`, `kit/collision`, `kit/random`.
