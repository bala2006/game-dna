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

Each module's tests are listed in its `metadata.json`. Eleven modules have a colocated test file. The other 13 are covered by integration tests in `packages/kit/tests/` that use several modules. All 24 modules are `unit-tested` in the registry. The Kit test checks that every module imports only other modules or three.

## <span style="color:#B84D73">🚧 4. Current limits</span>

- Three modules still keep pure logic and engine or browser code in one file: `character` (gait logic with a three.js rig), `input` (pure resolvers with browser listeners) and `loop` (a pure clock with browser hooks). The split into a logic module and an adapter is planned, not done.
- `input` and `loop` depend on browser APIs for their helpers. The core functions are pure.
- Missing modules: first-person, chase, top-down and camera-shake presets, an audio module with a voice limit, and a combat module. Each needs code and tests before it is listed.
- No module has a shared fixtures file yet. The guide names the fixture each module needs before it is ported.
