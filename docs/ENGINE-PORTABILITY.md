# <span style="color:#B84D73">🧬 Engine portability</span>

GameDNA separates what is proven from what is guidance. An engine's support is one status in `library/gamedna/engines/<engine>/engine.json`, and only that status decides how far GameDNA promises anything.

Reading key:

| Symbol | Meaning |
|---|---|
| 🧱 | Engine profiles and records |
| 📊 | Status and evidence |
| 🚧 | Claims that are not verified |

## <span style="color:#B84D73">📊 1. Statuses</span>

| Status | Meaning | Engines today |
|---|---|---|
| `reference-tested` | GameDNA code and tests run on this engine version | Phaser 3.90.0, three.js 0.170.0 |
| `engine-integration-tested` | Tested inside the engine's own build and runtime | None |
| `portable-reference` | Algorithms and conventions that hold in any engine, verified through fixtures | Generic |
| `experimental` | Partial code, not yet trusted | None |
| `unsupported` | Known to be outside GameDNA's scope | None |
| `unknown` | No evidence either way. Guidance only. | Unity, Godot, Unreal Engine |

An engine with status `unknown` or `unsupported` may not list test evidence. The validator enforces this. A `reference-tested` engine must list an existing evidence path.

## <span style="color:#B84D73">🧱 2. Detection</span>

Engines are detected from project files, as `orchestration/engine-detection.md` describes. The strong evidence is a package dependency for Phaser and three.js, `project.godot` for Godot, `ProjectSettings/ProjectVersion.txt` with `Assets/` for Unity, and a `*.uproject` file for Unreal Engine. The engine's version comes from the project, never from a guess.

## <span style="color:#B84D73">🧱 3. Adapting code across engines</span>

Port behavior, not syntax. Check these before you trust a port: coordinate system and handedness, up axis, units and scale, time-step semantics, update lifecycle, vector conventions, floating-point behavior, memory ownership, native collision queries, and threading rules. The checklist is in `orchestration/integration.md`. Prefer the engine's own components when they already meet the behavior.

## <span style="color:#B84D73">🚧 4. What is unverified</span>

No GameDNA module has been ported to Unity, Godot or Unreal Engine, so no claim about them is verified. The profiles give conventions to check against each engine's documentation and the project's version.

## <span style="color:#B84D73">🧱 5. Verified ports</span>

Python 3.11 ports of `kit/health`, `kit/voices` and `kit/shots` pass all 22 shared fixture cases (`evaluations/portability/python/run_fixtures.py`). The fixtures test behavior: the armor-then-resistance order, the single kill report, the exact invulnerability window, the steal rule and its tie-break (including a case where the oldest voice is not the lowest), the per-key cap, the heading and chase conventions, the clear-view rule of occlusion, and the approach time constant. Passing them shows the rules carried over. It does not show that the port matches the reference in every edge case, and no port exists for C#, GDScript or C++.
