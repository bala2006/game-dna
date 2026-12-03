# Portability evaluation

Checks that equivalent behavior holds across languages and engines. Status by target:

| Target | Status | What ran |
| --- | --- | --- |
| TypeScript (reference) | run in `npm test` | every module fixture, through `tests/fixtures.test.ts` |
| Python | run by `npm run check:portability` | 103 cases passed, 0 failed, 14 skipped (see below) |
| C#, GDScript, C++ | not ported | nothing |
| Unity, Godot, Unreal Engine | not run | no engine builds in this repository's sandbox |

## Systems

Third-person camera, fixed-step simulation, character controller, vehicle movement, enemy decision-making, inventory and state machines.

## Procedure

1. Read each module's `fixtures.json` in `library/gamedna/modules/<category>/<name>/`. The TypeScript runner is `tests/fixture-runner.mjs`. The Python runner is `python/run_fixtures.py`.
2. Run each port against the cases it implements. A case that needs an object the port does not have is reported as skipped with its reason. A skip is never counted as a pass.
3. Compare results within the fixture's `tolerance`. A port is verified only for the language version it ran on.

## Python coverage

The Python ports are split by area: `python/gamedna_ports.py` (health, voices, shots), `gamedna_kit.py` (random, contracts, events, pool, steering, input helpers, handling, controller, camera poses), `gamedna_systems.py` (loop, budget sampler, state machine, behavior-tree core, save), `gamedna_feel.py` (budget helper, collision tests, feedback easings, hit stop, flashes, tweens), `gamedna_nav.py` (grid, A* with the reference's heap and tie-breaking, line of sight) and `gamedna_more.py` (value noise, shake, humanoid layout).

Modules with Python coverage: `math/random`, `core/contracts`, `core/events`, `core/pool`, `core/loop`, `core/budget`, `ai/steering`, `ai/fsm`, `ai/behavior`, `navigation/nav`, `persistence/save`, `physics/collision`, `feedback/feedback`, `camera/shake`, `camera/shots`, `camera/first-person`, `camera/chase`, `camera/top-down`, `camera/orbit`, `input/input` (pure helpers), `vehicle/handling`, `character/controller` (platformer steps without a tile grid), `animation/character` (humanoid layout), `combat/health`, `audio/voices`.

The 14 skipped cases:

- three.js objects: `camera/camera` (rig), `rendering/stage` (color), `core/dispose`, and `vehicle/vehicle` (car geometry). A Python port needs a three.js-equivalent scene, which this runner does not have.
- Modules with no Python port yet: `world/rooms` (dungeon generation), `world/world` (path index and frames), and `inventory/inventory`.

A skipped case is never counted as a pass. Run `python3 evaluations/portability/python/run_fixtures.py`. It writes `results/python-fixtures.json`, which lists every skip with its reason.

## Engines

The engines this repository can test are Phaser 3.90.0 and three.js 0.170.0. Unity, Godot and Unreal Engine have no runs yet.
