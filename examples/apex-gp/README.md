# Apex GP

Apex GP is a 3D circuit race built with three.js 0.170.0 and TypeScript, as one of the two GameDNA 3.0 example games. Eight cars race three laps on a procedurally built circuit. The player car can be driven by hand or by the built-in AI. The race uses three cameras (chase, cockpit and third person), a standings board, lap timing and a minimap.

The game ships no image, audio or model files. Its cars, track, trackside scenery, sound and textures are generated in code when the page loads.

## Run

From the GameDNA repository root, after `npm ci`:

```bash
npm run dev -w apex-gp        # http://127.0.0.1:5176/
npm run build -w apex-gp      # typecheck, production build to examples/apex-gp/dist/
npm run preview -w apex-gp    # http://127.0.0.1:4176/ serves the production build
npm test -w apex-gp           # unit, property and GameDNA sync tests
```

The browser test for this game runs after the build: `npx vitest --run --config vitest.e2e.config.ts tests/e2e/apex-gp.e2e.test.ts`. It needs Chromium from `npx playwright install chromium`.

Query parameters for the page:

| Parameter | Values | Effect |
|---|---|---|
| `auto` | present or absent | The AI drives the player car |
| `cam` | `chase`, `cockpit`, `thirdPerson` | Starts with that camera |
| `quality` | `low`, `medium`, `high` | Fixes the render quality instead of adapting it |

## Controls

| Action | Keyboard | Gamepad | Touch |
|---|---|---|---|
| Steer | A / D or Left / Right | Left stick | Steer pads |
| Throttle | W or Up | RT | GAS |
| Brake | S or Down | LT | BRAKE |
| Camera | C | Y | CAM |
| Look back | Hold Q | Hold X | |
| Reset car | R | B | |
| Pause | P or Esc | Menu | II |
| Mute | M | | |

## Layout

- `src/contracts.ts`: the shared facts every system codes against (fixed 60 Hz step, eight cars, three laps, camera modes, liveries).
- `src/sim/physics.ts`: the car physics. It is pure and reads no clock, DOM or three.js object.
- `src/race/`: race rules, lap timing and the AI driver.
- `src/track/track.ts`: the circuit geometry and its projection.
- `src/car/`, `src/world/`, `src/render/`: the procedural car models, the trackside world and the renderer.
- `src/camera/cameraRig.ts`: the three camera modes, with occlusion against the barriers.
- `src/hud/`, `src/input/`, `src/audio/`: the standings, minimap and menus; keyboard, gamepad and touch input; generated audio.
- `src/kit/`: copies of GameDNA library modules. Each file is byte-identical to `library/gamedna/modules/`, and `tests/kit/library-sync.test.ts` checks that.

## GameDNA use

`src/kit/` holds 18 files from 16 GameDNA library modules. The game imports 11 of the modules directly: the fixed-step loop, the random generator, the input layer, the camera shake and shots, the object pool, the dispose helpers, the rendering stage, the vehicle handling, the world builder and the audio voices. The camera rig module (`camera/camera`) is reached through the camera shots and the rendering stage.

Four modules are not used at all: steering (`ai/steering`), the chase camera (`camera/chase`), feedback (`feedback/feedback`) and collision (`physics/collision`). The input device file (`input/input/device.ts`) is also unused. They stay byte-identical so the copy set matches the library.

The configuration is in `.gamedna/project.json`, and the design rules are in `.kiro/`.

## Tests

`npm test -w apex-gp` runs 16 test files under `tests/` (148 tests). They cover the physics, the race rules, the AI, the camera rig, the HUD and styles, the input, the world, the audio, the effects, a race integration run, the GameDNA kit sync and the rule that the simulation stays pure.

## Licence

Apex GP is MIT licensed. See [LICENSE](LICENSE). The repository root [LICENSE](../../LICENSE) carries the same terms. The build writes `dist/THIRD_PARTY_LICENSES.txt`, which holds the licence of the bundled three.js package. Apex GP contains no third-party asset files.
