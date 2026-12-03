# Module: kit/nav

## What it does
Grid navigation: A* paths (`findPath`), line of sight (`losClear`), path smoothing (`smoothPath`), and flow fields (`flowField`, `FlowField`) that give every agent a direction toward one goal. Cells have an entry cost: 0 is blocked, and walkable cells cost at least 1.

## When to use
- Enemies or companions that move around walls on a tile or cell grid.
- Many agents that share one goal. A flow field costs one computation for all of them.

## When not to use
- Free movement in continuous space without a grid. Use steering (`kit/steering`) with obstacle avoidance.

## Public interface
`createGrid(width, height)`, `inBounds`, `isWalkable`, `setCost`, `findPath(grid, start, goal, options)`, `losClear`, `smoothPath`, `flowField(grid, goal)`.

## Algorithm and invariants
- Cell (x, y) has index `y * width + x`. Its center is at (x + 0.5, y + 0.5).
- A diagonal step costs `cost * √2`. The octile, euclidean and chebyshev heuristics never overestimate.
- The manhattan heuristic overestimates once diagonals are allowed, so `findPath` throws for that combination.

## Reuse and customization
Store terrain costs once and rebuild the flow field when the goal moves. Keep the grid resolution at the collision resolution, or agents will clip corners.

## Porting notes
The algorithms are plain array code. Keep the heuristic rule, or paths will be suboptimal without an error.

## Failure cases
- A goal that is not walkable. Check it before calling `findPath`.
- Smoothing that cuts through a corner. Test smoothed paths against `losClear`.

## Acceptance criteria
- A path is never shorter than the octile distance between its endpoints, and every cell on it is walkable.

## Related
Skills: `enemy-ai`, `level-design`, `world-generation`. Modules: `kit/behavior`, `kit/steering`, `kit/rooms`.
