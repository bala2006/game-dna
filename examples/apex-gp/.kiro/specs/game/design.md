# Design: Apex GP

## Architecture

`src/main.ts` owns the frame loop. It runs a fixed 60 Hz simulation (`FixedStepClock` from `src/kit/core/loop`) and renders once per animation frame. Each simulation step does the following in order:

1. Read input (`src/input/`) and let the AI drive any car without a human (`src/race/ai.ts`).
2. Step the cars (`src/sim/physics.ts`) and resolve contacts between cars and with the barriers.
3. Advance the race (`src/race/race.ts`): checkpoints, laps, positions and the countdown.
4. Move the camera rig (`src/camera/cameraRig.ts`), which pulls in when a barrier blocks the view.

Rendering reads the simulation state only. It never writes to it.

## Modules

| Area | Files | GameDNA kit used |
|---|---|---|
| Shared facts | `src/contracts.ts` | none |
| Simulation | `src/sim/physics.ts` | `kit/vehicle/handling`, `kit/math/random` |
| Race and AI | `src/race/` | `kit/math/random` |
| Track | `src/track/track.ts` | none |
| Cars and world | `src/car/`, `src/world/` | `kit/world/world`, `kit/rendering/stage`, `kit/math/random`, `kit/core/dispose` |
| Camera | `src/camera/cameraRig.ts` | `kit/camera/shake`, `kit/camera/shots` |
| Input | `src/input/` | `kit/input/input` |
| Feedback and audio | `src/audio/`, `src/render/effects.ts` | `kit/audio/voices`, `kit/core/loop/browser`, `kit/core/pool` |
| Rendering | `src/render/` | `kit/rendering/stage`, `kit/core/dispose` |
| HUD | `src/hud/` | none |

## Decisions

- **No assets.** Every model, texture, sound and track is generated in code from fixed seeds, so the repository has no binary files to license.
- **Invented names.** Drivers, teams, sponsors and numbers are fictional.
- **Pure physics.** The simulation never reads a clock or a DOM value, so `tests/sim/boundary.test.ts` can check it as plain TypeScript.
