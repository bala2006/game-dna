# Ridgeline Racer contract

Typed facts are in `src/contracts.ts` (units, axes, 60 Hz timestep, update order, owners, actions, budgets, events). This file holds what types cannot.

Experience: the player drives a coupe through forested hills against the clock. They choose where to brake for the hairpins and how close to run to the barriers, and a clean lap should feel earned. A mistake costs time but never ends the run.

## Gameplay

- Core loop: 3 s countdown, then three timed laps; beat your best lap; restart (R) or roll a new track (N).
- Rules that must never break (each has a test in `tests/sim.test.ts`):
  - LAP-01: a lap counts only after checkpoint 1 and then checkpoint 2 have been crossed forwards, followed by the start line. Skipping either checkpoint, or crossing the line backwards, never counts a lap. Reversing back over checkpoint 2 disarms the line.
  - CD-01: during the 180-tick countdown no input moves the car.
  - RESET-01: reset puts the car on the grid (10 m behind the line) with a fresh race state and a new countdown. Only the session best lap on this track survives.
  - BAR-01: at the end of every tick the car's footprint is inside the barriers (12.5 m from the centerline). The push goes along the barrier normal, never forward along the track, and the barrier costs speed (restitution 0.3, keep 0.88).
  - SEED-01: the same `?seed=` gives the same circuit, terrain, forest, sun and paint.
- Events: `countdown` (3, 2, 1), `go`, `checkpoint` (index 0/1), `lap` (lap number, ticks, best), `finish`, `hit` (power 0..1 from impact speed 2..18 m/s, side), `reset`, `notice`. Slip is a per-tick readout (`sim.motion.slip`), not an event.
- Pause is outside the simulation: the loop skips ticks while paused, so nothing advances.

## Visual

- Late-day sun at 22-32 degrees elevation, seeded azimuth, so hills show their shape. ACES tone mapping (Kit stage), fog 0.0011 in the horizon color.
- Muted olive grass and dark conifers (no bright greens); grey asphalt; red and white curbs on corners only; galvanized guardrails.
- The car's seeded paint is the one saturated focal color (hues kept outside 60-180 degrees). Checkpoint gates are cyan with dark text; the start gantry is dark with a red stripe. Masts with red lamps on the highest hilltops are the landmarks.
- Every texture (asphalt, grass, banners, checker, smoke) and every sound is generated at runtime.

## Integration

| Module | Owner | Reads | Writes |
|---|---|---|---|
| `src/track.ts`, `src/terrain.ts` | world | seed | track and height data (pure) |
| `src/sim.ts` | simulation | track, controls | car, race state, events |
| `src/autodrive.ts` | simulation | track, car | controls (pure) |
| `src/controls.ts` | interaction | Kit input frames | controls (pure) |
| `src/scenery.ts`, `src/effects.ts` | visual | track, terrain, sim readouts | three.js meshes only |
| `src/audio.ts`, `src/hud.ts` | experience | events, sim state | Web Audio graph, DOM |
| `src/main.ts` | director | everything | loop wiring, camera, pause, dev hook |
