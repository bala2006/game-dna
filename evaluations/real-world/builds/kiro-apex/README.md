# Apex Sprint

A small 3D arcade time-trial racer for the browser, built with three.js. Drive a sports car for
three laps around a generated circuit through hills and trees, against the clock.

```bash
npm install
npm run dev        # http://localhost:5173/?seed=42
npm test           # vitest --run
npm run typecheck  # tsc --noEmit
npm run build      # vite build -> dist/
```

## Playing

| Action      | Keyboard              | Controller (standard mapping) | Phone / touch          |
| ----------- | --------------------- | ----------------------------- | ---------------------- |
| Steer       | Left/Right or A/D     | Left stick or d-pad           | Steering pad (drag)    |
| Gas         | Up or W               | RT (analog) or A              | **GAS** button         |
| Brake / reverse | Down, S or Space  | LT (analog) or B              | **BRAKE** button       |
| Camera      | C                     | Y                             | CAM button             |
| Restart     | R (Enter on finish)   | Start (A on finish)           | restart button         |
| New track   | N                     | Back / Select                 | NEW button             |
| Sound       | M                     |                               | speaker button         |

- A 3-second countdown starts every race; the car is held on the grid until GO.
- The HUD shows lap, current lap time, best lap, speed (km/h) and gear, plus a minimap.
- After lap 3 the finish screen shows total time, every lap, the best lap and the per-track record
  (saved in `localStorage`).
- Cameras: chase, driver's seat and far chase.
- Holding brake at a standstill reverses. Driving backwards never counts towards a lap.

## URL parameters

- `?seed=<text>`: circuit and scenery seed (numbers or words, e.g. `?seed=monza`). Without it a random
  seed is chosen and written into the URL so the track can be shared. N picks a new random seed.
- `?dev`: exposes the test hooks on `window.__game`:
  - `state`: `{ phase, lap, speed, car, heading }`, where `phase` is `'countdown' | 'racing' | 'finished'`,
    `lap` is the current lap (1..3, stays 3 once finished), `speed` is km/h, `car` is `[x, z]` in metres
    and `heading` is in radians, wrapped to (-PI, PI]. The car faces `(cos heading, sin heading)` in
    `(x, z)`, and a higher heading means a right turn.
  - `restart()`: restart the race on the same circuit.
  - `newTrack()`: new random seed (URL updated), new circuit, race restarted.
  - `seed`: the current seed (read only).
- `?quality=low|high` overrides the automatic choice (phones get `low`: no shadow maps, fewer trees,
  coarser terrain, capped pixel ratio).

## How it is built

```
src/core/   pure, deterministic game logic (no DOM, no three.js), fully unit tested
  rng.ts      seeded PRNG, seed parsing
  noise.ts    value noise / fBm for hills
  track.ts    circuit generation (closed spline, validation, start on a straight, hills) and queries
  car.ts      arcade car physics (speed-sensitive steering, grip limit, drift, grass, slopes)
  race.ts     countdown, progress-based lap counting with sub-step timing, best lap, finish
  game.ts     simulation at a fixed 120 Hz: car + track + barriers + race rules, dev state
  loop.ts     fixed-timestep accumulator (same result at 60, 120 or 144 Hz)
  input.ts    keyboard / gamepad / touch mapping to one DriveInput
src/gfx/    three.js rendering and Web Audio
  pixels.ts   procedural texture images (asphalt, grass, kerbs, barrier, sky, tyre, ...)
  world.ts    terrain, road, kerbs, barriers, start gantry, instanced trees, mountains, sky
  carModel.ts the car (extruded profiles, steering wheels, brake lights, cockpit)
  cameraRig.ts chase / driver / far cameras, portrait-aware field of view
  audio.ts    synthesised engine, tyres, gravel, wind, beeps and jingles
src/ui/     DOM HUD, minimap, keyboard/gamepad/touch controls
```

Every texture and sound is generated in code; there are no asset files. `three` is the only runtime
dependency.

Frame-rate independence: physics always steps at 1/120 s and rendering interpolates between the last
two steps, so a 144 Hz laptop and a 60 Hz phone drive identically. Camera and body-lean smoothing
use `1 - exp(-rate * dt)`. Slow devices catch up on up to 1 s per frame so the race clock stays
real time; the renderer also lowers its resolution when frames take longer than 25 ms.

## Tests

`tests/` covers the rules: seeded track determinism and validity for 40 seeds (length, corner radius,
no overlapping sections, gentle grades, start on a straight), projections, car physics (acceleration,
top speed, braking, reverse, steering direction, grip limit, hills, determinism), countdown timing,
lap timing and best lap, no laps from reversing, the finish, barriers, wrong-way detection, restart
and new track, identical results at 60/120/144 Hz, input mapping, HUD formatting, textures and cameras.
An autopilot driver completes 3 laps on several seeds to prove generated circuits are drivable.
