# Module: kit/collision

## What it does
Collision tests, push-outs, casts, a tile-grid mover and a spatial hash. The 2D functions work in (x, y) with y growing downward, as in Phaser, and are unit-agnostic. `pushCircleOutOfBox` works on the ground plane (XZ) in meters, for boxes turned to a heading. Each test is pure: no rendering, clocks or randomness.

## When to use
- Player and enemy bodies against walls, floors and other bodies, in a fixed-step simulation.
- Tile-based movement where the body must stop at tile edges.

## When not to use
- Mesh-accurate collision against arbitrary geometry. This module uses boxes and circles.

## Public interface
`aabbOverlap`, `circleOverlap`, `circleAabbOverlap`, `circleVsAabb(x, y, r, box, out)`, `circleVsCircle`, `pushCircleOutOfBox(x, z, r, box, out)`, `rayVsAabb`, `segmentVsCircle`, `createTileMove`, `overlapsTiles`, `moveAndCollideTiles`, and the `SpatialHash` class.

## Algorithm and invariants
- A box is its min corner plus its size. `top` is the smaller y.
- Overlap tests are strict: shapes that only touch do not overlap.
- Casts treat boundaries as solid.
- Push-outs write the corrected center into `out` and return whether it moved.
- On the ground plane, a box's local +Z points along (sin yaw, cos yaw).

## Reuse and customization
Keep one collision resolution per game. Use `SpatialHash` for many bodies, and the tile mover for grids.

## Porting notes
Port the strict-overlap rule and the push-out direction. Off-by-one differences at exact contact show up as jitter when bodies rest on surfaces.

## Failure cases
- A body larger than a tile can tunnel through a thin wall at high speed. Limit the step length or sweep the move.
- Rest contact that jitters when the push-out and the gravity step disagree. Settle the body in one place.

## Acceptance criteria
- A body moved into a wall stops at the wall within the skin distance, and no body ends inside a solid tile.

## Related
Skills: `collision-and-response`, `character-movement`, `vehicle-dynamics`. Modules: `kit/controller`, `kit/handling`, `kit/nav`.
