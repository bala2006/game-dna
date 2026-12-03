# Module: kit/rooms

## What it does
A seeded dungeon generator on a tile grid. Rectangular rooms are joined by corridors: a minimum spanning tree over the room centers, plus a fraction of extra links so the map has loops. Each corridor is a one-tile L-shape. The generator checks reachability from the start before it returns. `floodDistances` gives the walking distance from a tile to every other tile.

## When to use
- Roguelike levels, maze-like stages and any tile map that must be fully connected from a seed.

## When not to use
- A hand-authored level. Build it directly.

## Public interface
`TILE` (wall 0, floor 1, door 2), `generateDungeon({ width, height, rng, maxRooms, minSize, maxSize, ... })` returning `tiles`, `rooms`, `links` and `doors`, and `floodDistances(width, height, tiles, x, y)`.

## Algorithm and invariants
- Tile (x, y) has index `y * width + x`.
- Rooms never overlap and keep wall tiles between them and from the map edge.
- Every floor tile is reachable from `start`. This is checked before the map is returned.
- The same seed gives the same map.

## Reuse and customization
Choose the room count and size for the device and the level length. Use `floodDistances` to place the exit far from the start.

## Porting notes
Port the spanning-tree and corridor rules, and keep the reachability check. A port without the check can return a split map.

## Failure cases
- A map with too little room for the requested rooms. Report the shortfall rather than returning a map with fewer rooms silently.
- An exit placed next to the start. Use `floodDistances` from the start to choose a far tile.

## Acceptance criteria
- Every floor tile is reachable from the start for a sample of seeds.

## Related
Skills: `world-generation`, `level-design`. Modules: `kit/nav`, `kit/random`.
