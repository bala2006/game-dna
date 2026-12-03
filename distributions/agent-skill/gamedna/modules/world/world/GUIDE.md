# Module: kit/world

## What it does
Terrain and path helpers for a three.js game: `createPathIndex` finds the nearest point on a path, `pathFrames` gives a frame along it, `ribbonGeometry` builds a road or trail strip, `createHeightField` builds a height function with hills, flat areas around a path, and floors, `heightfieldGeometry` turns it into a mesh, `scatter` places props with a spacing rule and a reported shortfall, and `fadeTextureWithDistance` fades a material toward a distance color.

## When to use
- Outdoor terrain, roads, trails and props placed by a seed.

## When not to use
- Hand-placed level geometry. Use the engine's level tools.

## Public interface
`createPathIndex(points, { closed })`, `pathFrames(points, { closed })`, `ribbonGeometry(frames, options)`, `createHeightField(options)`, `scatter({ rng, count, bounds, spacing, accept, maxTries, onShortfall })`, `heightfieldGeometry(options)`, `fadeTextureWithDistance(material, color, near, far)`.

## Algorithm and invariants
- One unit is one meter.
- `scatter` takes a seeded random source. The same seed gives the same placement.
- When placement cannot fit `count` items within `maxTries` attempts, `onShortfall` reports how many were placed.

## Reuse and customization
Build the path and the height field from the same point list, so the road sits on the ground. Keep the scatter spacing in the contract when gameplay depends on it.

## Porting notes
Port the height function and the path frames. Keep the seeded placement and the shortfall report.

## Failure cases
- A road that floats or sinks, because the height field was built from a different path. Build both from the same points.
- Props that spawn inside the road. Use the `accept` callback to reject them.

## Acceptance criteria
- A seed reproduces the same placement, and a shortfall is reported instead of silently dropped.

## Related
Skills: `world-generation`, `level-design`, `performance-budgets`. Modules: `kit/random`, `kit/nav`, `kit/dispose`.
