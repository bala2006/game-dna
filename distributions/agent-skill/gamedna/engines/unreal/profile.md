# Unreal Engine profile

Status: unknown. GameDNA has no Unreal Engine code and no Unreal test runs. Use the guidance below as conventions to check.

## Detection

- Strong: a `*.uproject` file. Its `EngineAssociation` field gives the engine version.
- Supporting: a `Source/` folder with `*.Build.cs` module files, and a `Config/` folder.

## Languages

C++ for gameplay code, Blueprints for visual scripting. Keep the rules that GameDNA describes in C++ or in one place a test can reach.

## Conventions to verify in your version

- Coordinates: Z up, forward is +X in the default setup. The left-handed convention is the one to check against the engine's transform helpers.
- Units: one unit is one centimeter. Convert from GameDNA's meters at the boundary, and say where.
- Physics: the engine's physics step is the simulation step only if the project sets it so. Check the substep settings before you match a fixed timestep.
- Input: enhanced input actions map devices to semantic actions. Use them rather than raw keys.
- Architecture: actors and components. Keep the rules in plain C++ classes that test without a world.
- Assets: content lives in packages. Check the cook and package settings before you test a build.

## Build and test

- Build with the engine's build tool and the cook and package commands from the engine's documentation for your version.
- Tests: the engine's automation framework.

## Adaptation from GameDNA references

Translate behavior, not syntax. Check the units, coordinate, timestep and lifecycle items in `orchestration/integration.md`. Use the engine's character movement component when it already meets the behavior.

## Limits

No GameDNA module has been ported and tested to Unreal Engine. Every claim here needs a check in the project's engine version.
