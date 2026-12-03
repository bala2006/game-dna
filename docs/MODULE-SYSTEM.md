# <span style="color:#B84D73">🧬 Module system</span>

A module is reusable game code with its guide and its tests. Each module lives in one folder under `library/gamedna/modules/`. The reference language is TypeScript. Its guide explains how to port the behavior to another language, and its fixtures are the test a port must pass.

Reading key:

| Symbol | Meaning |
|---|---|
| 🏭 | Reusable code |
| 🗂 | Catalog and mapping |
| 🚧 | Current limits |

## <span style="color:#B84D73">🏭 1. Module folder</span>

```text
library/gamedna/modules/<category>/<name>/
  SKILL.md            the guide: use, interface, invariants, porting, failure cases
  metadata.json       id, category, runtime, engines, dependencies, tests, license
  implementation.ts   the reference code
  implementation.test.ts   tests that touch only this module (when present)
```

The public package path does not change. `packages/kit/src/<name>.ts` is a generated facade that re-exports the implementation, so `@gamedna/kit/<name>` keeps working for games and for the examples.

## <span style="color:#B84D73">🗂 2. Categories and runtimes</span>

Categories are listed in `library/gamedna/library.json`: core, math, camera, physics, character, vehicle, animation, combat, ai, navigation, world, rendering, input, audio, feedback, inventory, persistence and assets.

| Runtime | Meaning | Modules |
|---|---|---|
| `portable` | Pure logic. No engine, DOM or clock calls. | 16 |
| `browser-hooks` | Pure logic plus optional browser helpers | `loop`, `input` |
| `three.js` | Builds three.js objects, depends on three 0.170.0 | `camera`, `character`, `dispose`, `stage`, `vehicle`, `world` |

The registry (`registry/modules.json`) lists each module with its guide, its implementation, its tests, the skills that use it and the roles that work with it.

## <span style="color:#B84D73">🗂 3. Module tests</span>

Each module's tests are listed in its `metadata.json`, split into `tests` (in the module folder) and `integrationTests` (repository tests that use several modules). Fourteen modules have a colocated test file. The other tests are integration tests in `packages/kit/tests/`. All 32 modules are `unit-tested` in the registry. All 32 have shared fixture files, run by `tests/fixtures.test.ts`.

## <span style="color:#B84D73">🚧 4. Current limits</span>

- The three modules that once mixed logic with engine or browser code now keep the engine part in an adapter file: `character/rig.ts`, `input/device.ts` and `loop/browser.ts`.
- `input` and `loop` depend on browser APIs for their helpers. The core functions are pure.
- Camera shake is part of the feedback module. Combat covers health and damage only. Audio covers the voice limiter only.
- Fixtures exist for eleven modules: `kit/random`, `kit/fsm`, `kit/budget`, `kit/inventory`, `kit/feedback`, `kit/collision`, `kit/character`, `kit/loop`, `kit/health`, `kit/voices` and `kit/shots`. The Python port runs only the last three. Other modules name the fixture they need in their guide before they are ported.
