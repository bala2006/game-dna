# Portability evaluation

Checks that equivalent behavior holds across languages and engines. Status by target:

| Target | Status | What ran |
| --- | --- | --- |
| TypeScript (reference) | run in `npm test` | every module fixture, through `tests/fixtures.test.ts` |
| Python | run by `npm run check:portability` | 70 cases passed, 0 failed, 47 skipped (see below) |
| C#, GDScript, C++ | not ported | nothing |
| Unity, Godot, Unreal Engine | not run | no engine builds in this repository's sandbox |

## Systems

Third-person camera, fixed-step simulation, character controller, vehicle movement, enemy decision-making, inventory and state machines.

## Procedure

1. Read each module's `fixtures.json` in `library/gamedna/modules/<category>/<name>/`. The TypeScript runner is `tests/fixture-runner.mjs`. The Python runner is `python/run_fixtures.py`.
2. Run each port against the cases it implements. A case that needs an object the port does not have is reported as skipped with its reason. A skip is never counted as a pass.
3. Compare results within the fixture's `tolerance`. A port is verified only for the language version it ran on.

## Python coverage

The Python ports live in `python/gamedna_ports.py` (health, voices, shots) and `python/gamedna_kit.py`. They cover these modules:

- `math/random` (`createRng`, `deriveSeed`, and the shaping helpers). The seeded sequences match the TypeScript recordings within the fixture tolerance (1e-12).
- `core/contracts`, `core/events`, `core/pool`, `ai/steering`, `input/input` (pure helpers), `vehicle/handling`, `character/controller` (platformer steps without a tile grid), and the four camera pose layers.

Skipped cases fall into these groups:

- three.js and DOM objects (`camera/camera`, `vehicle/vehicle`, `rendering/stage`, `core/dispose`, `camera/shake` which needs the seeded noise, and `world/world`). These need a three.js port.
- Modules with no Python port yet: `ai/behavior`, `ai/fsm`, `navigation/nav`, `persistence/save`, `world/rooms`, `core/budget`, `core/loop`, `inventory/inventory`, `feedback/feedback`, `physics/collision`, `animation/character`.
- Cases that need a fixture helper the Python runner does not resolve (for example a grid, storage or behavior tree argument).

Run `python3 evaluations/portability/python/run_fixtures.py`. It writes `results/python-fixtures.json`, which lists every skip with its reason.

## Engines

The engines this repository can test are Phaser 3.90.0 and three.js 0.170.0. Unity, Godot and Unreal Engine have no runs yet.
