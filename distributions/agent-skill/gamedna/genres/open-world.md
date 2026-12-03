# Open world

## Player experience

The player chooses a direction and a pace across a large map, and the world stays readable while they move. Distance is part of the fun: a far ridge is visible, a village is found by following a road, and nothing loads in view. Failure costs time, not progress.

## Systems

| System | Owner specialist | Needed when | Skills | Kit modules |
|---|---|---|---|---|
| Fixed tick, seeded world | simulation-engineer | Core | `fixed-step-simulation` | `@gamedna/kit/loop`, `@gamedna/kit/random` |
| Traversal: walk, run, mount a vehicle | simulation-engineer | Core | `character-movement`, `vehicle-dynamics` | `@gamedna/kit/controller`, `@gamedna/kit/handling` |
| Terrain height field, roads, scatter | world-designer | Core | `world-generation` | `@gamedna/kit/world`, `@gamedna/kit/random` |
| Chunk streaming and detail levels | world-designer | Maps beyond about 1 km across | `world-generation`, `performance-budgets` | `@gamedna/kit/world`, `@gamedna/kit/dispose` |
| Points of interest, routes, landmarks | world-designer | Core | `level-design` | `@gamedna/kit/nav`, `@gamedna/kit/world` |
| Quests, discoveries, saved progress | gameplay-engineer | Sessions over about 15 minutes | `game-mechanics`, `game-architecture` | `@gamedna/kit/save`, `@gamedna/kit/events` |
| Camera follow, free look | interaction-engineer | Core | `camera-systems` | `@gamedna/kit/camera` |
| Input on every device | interaction-engineer | Core | `input-and-controls` | `@gamedna/kit/input` |
| Ambient audio by area | audio-engineer | Core | `audio-design` | `@gamedna/kit/random` |
| Compass, prompts, minimal map | experience-designer | Core | `hud-and-menus` | `@gamedna/kit/input` |
| Culling, instancing, draw budget | performance-engineer | Core | `performance-budgets` | `@gamedna/kit/budget`, `@gamedna/kit/dispose` |
| Route and reachability checks | quality-engineer | Core | `game-verification` | `@gamedna/core` |

## Shared contracts first

Write the map scale (meters per unit), the streaming radius, the walking and driving speeds, and the event names for discoveries. Every system reads these; none changes them.

## Dependency order

1. Spatial scale and the height field.
2. Traversal speeds and the camera rig.
3. Chunk streaming, which depends on the height field and the budget.
4. Points of interest and routes, which need the terrain.
5. Save and discovery events, which need the events above.

## Genre numbers

| Measure | Typical value | Why |
|---|---|---|
| Walking speed | About 1.5 to 2 m/s | Matches a casual walk; sets the time to cross the map |
| Driving speed | About 15 to 25 m/s | Makes distance feel fast without losing the terrain |
| Streaming radius | 300 to 600 m, set from the frame budget | Load ahead of the player, not in view |
| Draw budget | Set by the target device | Chunks beyond the radius are not drawn |

These are starting points. Measure them on the target device and in the level's scenario test.

## Acceptance

- Crossing the map at walking speed takes the stated time, with the route checked by a test.
- The frame budget holds while the player moves across chunk borders.
- A saved game restores the discoveries and the vehicle state.

## Example

A 2 km by 2 km island. A height field with a road loop; scattered trees and rocks under a seed; four landmarks linked by the road; a car parked at the start. Streaming holds 400 m of chunks; a test walks the road and checks the frame time at each chunk border.
