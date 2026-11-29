# Trail Walk contract

Typed facts (units, scales, 60 Hz timestep, update order, owners, actions, budgets, events) are in `src/contracts.ts`. This file holds what types cannot.

Experience: a walker at real human scale follows a seeded valley trail past a small village and feels curiosity paid off, one glowing marker at a time.

## Gameplay
- Core loop: walk the trail, spot a light column, step off the trail, press interact, look for the next column.
- COLLECT-01: a marker is collected only on a tick where `interact` was pressed and the player's center is within 1.2 m (ground plane) of the marker's center. Standing in reach without a press, or pressing from further away, does nothing.
- FINISH-01: `finish` fires exactly once, on the tick the eighth marker is collected; the timer (playing ticks) stops then.
- SOLID-01: the walker (radius 0.3 m) never ends a tick inside a building, barn wall, the parked car or a tree trunk. The barn's front wall has a 0.9 m x 2.1 m doorway; marker 8 is inside the barn.
- Events: `start` (title card left), `jump`, `land`, `collect` {index, count}, `finish` {ticks, seconds}, `pause`, `resume`, `view` {view}.
- Flow: ready -> playing <-> paused; playing -> finished. Reset rebuilds the run on the same seed.

## Visual
- Realistic low-poly daylight: afternoon sun about 30 degrees up, ACES, fog in the horizon color, meadow and foliage kept dark and grey (art-direction realistic table).
- One focal accent: marker blue (hue 222) for orbs, rings and light columns; the walker's rust jacket is the warm counterpoint. Collected markers lose orb, halo and column and keep a grey ring.
- All textures are generated at runtime with `proceduralSurface` and `canvasTexture`; no files are downloaded.

## Integration
| Module | Owner | Reads | Writes |
|---|---|---|---|
| `src/layout.ts` | world | seed | height function, trail, buildings, barn walls, car, trees, markers, spawn |
| `src/sim.ts` | movement, collision, rules, flow | layout, SimInput | player body, view, collected, timer, phase, events |
| `src/controls.ts` | input | Kit bindings | action to SimInput mapping |
| `src/scenery.ts` | presentation | layout, sim.collected | meshes only |
| `src/main.ts`, `src/hud.ts` | presentation | sim state, events | camera, HUD, dev hook |
