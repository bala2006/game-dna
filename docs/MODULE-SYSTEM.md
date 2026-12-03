# <span style="color:#B84D73">🧬 Module system</span>

A module is reusable game code with its tests. The reference modules are TypeScript, and they are the first choice when a game can use them directly. For other languages, the module's guide explains how to port it.

Reading key:

| Symbol | Meaning |
|---|---|
| 🏭 | Reusable code |
| 🗂 | Catalog and mapping |
| 🚧 | Current limits |

## <span style="color:#B84D73">🗂 1. Where modules are today</span>

The 24 Kit modules live in `packages/kit/src/`, with one test file per module. The registry (`registry/modules.json`) lists each one with its planned target category, its implementation path, its tests and the skills that use it. Module categories are defined in `library/gamedna/library.json`: core, math, camera, physics, character, vehicle, animation, combat, ai, navigation, world, rendering, input, audio, feedback, inventory, persistence and assets.

## <span style="color:#B84D73">🏭 2. Module shape (target)</span>

A module in the target layout is a folder under `library/gamedna/modules/<category>/<module>/`:

- `SKILL.md`: when to use the module, its interface, invariants and failure cases.
- `metadata.json`: id, category, version, reference language, dependencies, engine compatibility, verification status and license.
- `implementation.ts`: the reference code.
- `implementation.test.ts`: behavior tests.
- `fixtures.json`: language-independent inputs and expected outputs, so a port can be tested the same way.
- `references/`: optional engine adaptation notes.

## <span style="color:#B84D73">🚧 3. Current limits</span>

- The folder layout above is not in place. The Kit still holds the code, and `scripts/build-registry.mjs` maps it.
- Missing modules: first-person, chase, top-down and camera-shake presets, an audio module with a voice limit, and a combat module. Each needs code and tests before it is listed.
- Several Kit modules depend on three.js or on the browser. The target layout separates their pure logic from the engine adapter. That split has not been done.
