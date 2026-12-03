# Portability evaluation

Checks that equivalent behavior holds across languages and engines. Status by target:

| Target | Status | What ran |
| --- | --- | --- |
| TypeScript (reference) | run in `npm test` | every module fixture, through `tests/fixtures.test.ts` |
| Python | run by `npm run check:portability` | 108 cases passed, 0 failed, 9 skipped (see below) |
| C# | run by `npm run check:portability:csharp` | 24 cases passed, 0 failed, 0 skipped in the ported modules (`math/random`, `ai/steering`, `core/events`, `core/pool`, `input/input` helpers) |
| GDScript, C++ | not ported | nothing |
| Unity, Godot, Unreal Engine | not run | no engine builds in this repository's sandbox |

## Systems

Third-person camera, fixed-step simulation, character controller, vehicle movement, enemy decision-making, inventory and state machines.

## Procedure

1. Read each module's `fixtures.json` in `library/gamedna/modules/<category>/<name>/`. The TypeScript runner is `tests/fixture-runner.mjs`. The Python runner is `python/run_fixtures.py`.
2. Run each port against the cases it implements. A case that needs an object the port does not have is reported as skipped with its reason. A skip is never counted as a pass.
3. Compare results within the fixture's `tolerance`. A port is verified only for the language version it ran on.

## C# coverage

`csharp/Ports.cs` ports the random generator (createRng, deriveSeed, clamp, lerp, smoothstep, ease), the steering forces, the event queue, the object pool and the pure input helpers. `csharp/Program.cs` reads the same fixtures and applies the same comparison rules. Modules outside those five are not ported in C# and are reported as skipped. The runner needs the .NET 9 SDK; it uses only the base class library.

The ported C# random generator gives the same seeded values as the TypeScript recordings, so both agree on that generator within the fixture tolerance.

## Python coverage

The Python ports are split by area: `python/gamedna_ports.py` (health, voices, shots), `gamedna_kit.py` (random, contracts, events, pool, steering, input helpers, handling, controller, camera poses), `gamedna_systems.py` (loop, budget sampler, state machine, behavior-tree core, save), `gamedna_feel.py` (budget helper, collision tests, feedback easings, hit stop, flashes, tweens), `gamedna_nav.py` (grid, A* with the reference's heap and tie-breaking, line of sight), `gamedna_more.py` (value noise, shake, humanoid layout), `gamedna_world.py` (path index and frames), `gamedna_rooms.py` (dungeon generation, flood fill) and `gamedna_inventory.py` (inventory core operations).

Every module with a fixture has Python coverage except the three.js modules below. Two parts of the reference are not ported, and no fixture reaches them:

- `inventory/inventory` `load` (restoring an inventory from saved JSON with its problem list).
- `character/controller` tile-grid movement (`stepPlatformer` and `moveAndCollideTiles`); the Python port covers the platformer control, gravity and settle steps.

The 9 skipped cases all need three.js objects: `camera/camera` (the rig), `rendering/stage` (color conversion), `core/dispose` (object disposal and the resource tracker) and `vehicle/vehicle` (car geometry). The runner has no three.js equivalent, so these are reported, not passed.

A skipped case is never counted as a pass. Run `python3 evaluations/portability/python/run_fixtures.py`. It writes `results/python-fixtures.json`, which lists every skip with its reason.

## Engines

The engines this repository can test are Phaser 3.90.0 and three.js 0.170.0. Unity, Godot and Unreal Engine have no runs yet.
