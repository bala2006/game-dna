# Apex Sprint contract

Typed facts are in `src/contracts.ts`. This file holds what types cannot.

**Experience:** a player on a phone, a laptop or a controller throws a sports coupe through three laps of a hilly, tree-lined circuit against the clock, and should feel speed held at the edge of grip and the pull to beat their best lap.

## Gameplay

- Core loop: brake, turn in, power out, shave time off the lap; three laps, then try again or try a new track.
- Verbs: steer, throttle, brake, drift. View, restart, new track and pause are meta actions.
- Rules that must never break (ids match `src/sim.ts` and `tests/sim.test.ts`):
  - CD-01 Input is ignored during the 3 s countdown (180 ticks); the car does not move.
  - LAP-01 A lap counts only after checkpoints 1..7 are crossed forward, in order, then the line.
  - LAP-02 Driving backwards over the line or skipping a checkpoint never advances the lap.
  - WALL-01 The car never ends a tick past a barrier; barrier contact never moves it forward.
  - TIME-01 Lap times are whole ticks, they sum to the race time, and the best lap is their minimum.
  - FIN-01 After lap 3 the phase is `finished`; times freeze; the car brakes to a stop.
  - RST-01 `restart()` gives exactly the state of a fresh race on the same track.
- Events: `countdown` (beat 3, 2, 1), `go`, `checkpoint` (index, split), `lap` (time, best flag), `finish` (race and best lap), `hit` (power 0..1 from impact speed 2..18 m/s). Off-road and wrong-way are per-tick state, not events.
- A mistake costs time, never the run: grass caps speed near 24 m/s, barriers bounce and keep 94 percent of speed.

## Visual

- Late afternoon summer, sun at about 25 degrees so the hills show their shape; warm base temperature; ACES tone mapping at exposure 0.95.
- Neutrals cover the screen: grey asphalt, sage and olive grass (never saturated green), dark conifers, warm rock on steep slopes.
- Peak saturation belongs to the player car (seeded paint from a short list of strong hues), then to red and white curbs and chevron boards that mark corners.
- Shape language: round trees, angular chevrons and barriers for hazards, tall unique landmarks (wind turbine, water tower, radio mast) every 380-520 m.
- HUD: white tabular numbers with a dark shadow; amber for the active readout, purple plus the word BEST for best laps (never color alone).
- Every texture and sound is generated in code from the seed; no files are loaded.

## Integration

| Module | Owner | Reads | Writes |
|---|---|---|---|
| `src/track.ts` | world | seed | centerline, checkpoints, height, trees, landmarks (pure data) |
| `src/sim.ts` | simulation, gameplay | track, `DriveInput` | car motion, contact, race phase, progress, times, events |
| `src/autopilot.ts` | quality | sim, track | `DriveInput` only |
| `src/controls.ts` | interaction | Kit input frames | `DriveInput`, bindings, touch layout |
| `src/scenery.ts`, `src/textures.ts`, `src/carview.ts` | visual, motion | track, sim state | three.js objects only |
| `src/hud.ts`, `src/audio.ts`, `src/effects.ts` | experience | sim state, events | DOM, Web Audio, effect meshes |
| `src/main.ts` | director | everything | wiring, camera, dev hook, URL seed |

Timestep: 60 Hz with up to 15 catch-up ticks per frame (the racing profile suggests 5). A tick costs about 0.015 ms, so the budget holds, and the race keeps real time on CPU-rendered browsers down to about 4 fps instead of running in slow motion.

Presentation never writes simulation state. Events leave the sim through the Kit event queue and are flushed once per rendered frame.
