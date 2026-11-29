# Ridgeline Racer

A small three.js racing game: three timed laps in a coupe around a procedurally generated circuit
through hills and forest. Everything (track, terrain, trees, car paint, textures, sounds) is generated
at runtime from the `?seed=` URL value. No assets are downloaded.

```
npm run dev          # play at http://localhost:5173/?seed=ridge
npx tsc --noEmit     # type check
npx vitest --run     # deterministic simulation tests
npx vite build       # production build in dist/
```

## URL parameters

| Parameter | Effect |
|-----------|--------|
| `seed=<text>` | Circuit, terrain, trees, sky and car paint. A random seed is picked (and written into the URL) when missing. |
| `auto=1` | An automatic driver drives the car around the track. |
| `dev` | Exposes `window.__game`. `__game.state` has `phase` (`countdown`, `racing` or `finished`), `lap`, `speed` (km/h), `car` (`[x, z]`), `heading` (radians), `view`, and also lap times, checkpoint progress and pause state. |
| `touch=1` | Shows the touch controls even on a desktop. |

## Controls

| Action | Keyboard | Mouse | Gamepad | Touch |
|--------|----------|-------|---------|-------|
| Steer | A/D, ←/→ | move left/right (after clicking the game to lock the pointer) | left stick, d-pad | steering stick |
| Gas | W, ↑ | left button | RT, A | GAS |
| Brake / reverse | S, ↓, Space | right button | LT, X | BRAKE |
| Camera (Chase, Chase far, Hood, Cockpit) | C | | Y | CAM |
| Reset to grid + countdown | R | | Back/View | RESET |
| Pause | P | | Start/Menu | PAUSE |
| New track | N | | | NEW |

With the pointer locked, the mouse also controls the view: the camera turns into the steering direction and
vertical movement tilts it up and down. Esc releases the pointer.

## Rules

* A 3-second countdown starts the race on load and after every reset. The car is held on the grid until GO.
* The start/finish line is at track distance 0; checkpoints sit at 1/3 and 2/3 of the lap. A lap counts only
  when checkpoint 1, checkpoint 2 and then the line are crossed going forwards in that order. Skipping a
  checkpoint, reversing over the line, or driving the circuit backwards never counts.
* Barriers on both sides keep the car on the road. On contact the car is pushed back, the velocity into the wall
  is reflected (damped) and the car loses speed in proportion to the impact plus a scraping loss.
* The best lap is kept for the current track across resets; a new track starts a fresh session.

## Code layout

* `src/core/` holds the pure, DOM-free simulation, which is what the tests cover: seeded RNG and noise, track
  generation and projection, terrain, car physics and barriers, race rules, autopilot and camera view list.
* `src/render/` builds the three.js scene: the world (sky, terrain, road, barriers, arches, forest), the
  car model, canvas textures and the camera rig.
* `src/input.ts`, `src/audio.ts` and `src/hud.ts` handle input devices, Web Audio synthesis and the HUD.
  `src/main.ts` wires everything together with a fixed 120 Hz simulation step.
* `tests/` has the lap/checkpoint, reset/countdown/pause, barrier and autopilot tests.
