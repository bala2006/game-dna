# Apex Sprint

A small 3D arcade racer for the browser, built with three.js 0.170 on the GameDNA Kit. Race a sports coupe for three laps of a seeded circuit through hills and trees, against the clock. Every texture and sound is generated in code; nothing is downloaded besides the script.

```bash
npm install
npm run dev        # http://localhost:5173/?seed=42
npm run typecheck  # tsc --noEmit
npm test           # vitest --run
npm run build      # vite build -> dist/
```

## Controls

| Action | Keyboard | Controller (standard mapping) | Phone |
|---|---|---|---|
| Steer | A/D or Left/Right | Left stick | Floating stick under the left thumb |
| Gas / brake (reverse when stopped) | W/S or Up/Down | RT / LT (analog) | GAS / BRAKE pedals |
| Drift | Space | A or RB | DRIFT |
| Change view (chase, driver, hood, far chase) | C | Y | CAM |
| Restart the race | R | View | Pause card, finish card |
| New random track | N | X (on the pause or finish card) | Pause card, finish card |
| Pause | P or Esc | Menu | II |
| Sound on/off | M | | Pause card |

A 3-second countdown (with gantry lights) starts each race; input is ignored until GO. The HUD shows the lap, lap time, best and last lap, speed in km/h, split times against your best lap and a finish card with all lap times. Best lap and race time are saved per track seed.

## URL parameters

- `?seed=<n or text>`: the circuit, terrain, trees and landmarks. Without it a random seed is picked and written to the URL, so a reload or a shared link gives the same track. `N` replaces it.
- `?dev`: exposes `window.__game` (below).
- `?auto`: an automatic driver races the three laps (demos and tests).
- `?quality=low|high`: forces the render tier. Phones and CPU rasterizers (SwiftShader, llvmpipe) start at `low`.
- `?touch`: shows the phone overlay on a desktop browser.

## Test hook (`?dev`)

`window.__game.state` returns `{ phase, lap, speed, car, heading }`: phase `'countdown' | 'racing' | 'finished'`, the current lap (1-3), speed in km/h, car position `[x, z]` in meters, heading in radians (`atan2` of the forward vector's x and z, wrapped to (-π, π]). `restart()` restarts the race on the same track; `newTrack()` builds a new random track.

Extra read-only helpers: `race` (lap times, progress, checkpoint, pause), `view` (camera name, FOV, near plane), `setView(i)`, `input` (the Kit input, for injecting device state), `device`, `touchLayout()`, `touchAudit()`, `carSize()`, `audio()`, `scenery()`, `perf()` and `stage`.

On phones the pedals are DOM elements (`.gdi-btn`) whose text is `GAS` and `BRAKE`.

## How it is built

GameDNA's "Power only" mode: the director skill set the experience, the contracts and the build order; each domain skill was opened when its decision came up; game systems use the Kit in `src/kit/` (unchanged).

| File | Role |
|---|---|
| `src/contracts.ts`, `.gamedna/contract.md` | Units, 60 Hz timestep, update order, owners, actions, budgets, events; rules and look |
| `src/tuning.ts` | Every handling, race and track number |
| `src/track.ts` | Seed to centerline (centripetal Catmull-Rom, checked for corner radius and self-approach), checkpoints, grid, height field, trees, landmarks, corner boards. Pure |
| `src/sim.ts` | Race rules on Kit handling, FSM and event queue: countdown, barriers, off-road limit, slopes, checkpoints, laps, times. Pure |
| `src/autopilot.ts` | Automatic driver for tests and `?auto` |
| `src/controls.ts` | Bindings for keyboard, gamepad and touch on the Kit input module |
| `src/scenery.ts`, `src/look.ts`, `src/textures.ts` | Terrain, road ribbons, curbs, guardrails, gantry, trees, landmarks; generated materials |
| `src/carview.ts`, `src/effects.ts` | Kit coupe with seated driver, wheel blur, terrain tilt; skid marks |
| `src/hud.ts`, `index.html`, `src/audio.ts`, `src/records.ts` | DOM HUD and cards, synthesized Web Audio, saved records |
| `src/main.ts` | Stage, camera rig, fixed-step loop, quality control, dev hook |

Rules are tested in Node (`tests/`): countdown, lap and checkpoint order, backwards and skipped checkpoints, barrier containment (120-run seeded property test), off-road limit, acceleration, restart, determinism, track layout invariants for 12 seeds, contracts, bindings, touch layout, records and formats.

## Known limitations

- Frame rate on real phones and 144 Hz laptops is not measured. Headless Chromium on SwiftShader runs at 2-4 fps here; the 15-tick catch-up keeps the race close to real time down to about 4 fps.
- The car handling is an arcade model on a flat ground plane; hills tilt the drawn car and add a slope pull, but the car never leaves the ground.
- Time trial only: no rival cars, no damage.
- Touch was checked with the forced overlay (`?touch`) and injected input, not on a physical phone.
