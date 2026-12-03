# Module: kit/steering

## What it does
Steering behaviors for 2D agents: seek, flee, arrive, pursue, evade, wander, separation, obstacle avoidance, a weighted combination, and an integrator. Each behavior returns a steering force, the change from the current velocity toward the desired one. `integrate` applies it as an acceleration.

## When to use
- Agents that move toward, away from, or around other objects, in a plane.

## When not to use
- Agents that follow a fixed route. Use a path from `kit/nav`.

## Public interface
`seek(agent, target)`, `flee`, `arrive`, `pursue`, `evade`, `wander` (via `createWander`), `separation`, `avoidObstacles`, `combine(weights)`, and `integrate(agent, force, dt)`.

## Algorithm and invariants
- Positions are in world units, velocities in units per second, accelerations in units per second squared.
- On a 3D ground plane, pass z as y and write the result's y back to z.
- A behavior writes into an optional output, so a hot loop allocates nothing.

## Reuse and customization
Tune the weights in `combine`. Keep one weight per concern, so a tuning change does not alter another behavior.

## Porting notes
Keep the force-then-integrate split. A port that integrates inside each behavior gives different results when behaviors are combined.

## Failure cases
- Combining opposite forces with large weights makes an agent jitter. Lower the weights or add damping.
- Wander with an unseeded random source is not reproducible. Use `kit/random`.

## Acceptance criteria
- An agent seeking a fixed target reaches it within its stated radius, with the arrival slow-down.

## Related
Skill: `enemy-ai`. Modules: `kit/behavior`, `kit/nav`, `kit/random`.
