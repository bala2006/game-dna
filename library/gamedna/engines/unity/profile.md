# Unity profile

Status: unknown. GameDNA has no Unity code and no Unity test runs. Use the guidance below as conventions to check, not as proven fact for your project.

## Detection

- Strong: `ProjectSettings/ProjectVersion.txt` (the `m_EditorVersion` line gives the version) and an `Assets/` folder.
- Supporting: `Packages/manifest.json`, `.cs` scripts, `.meta` files beside assets.

## Languages

C#. Scripts are `MonoBehaviour` or plain C# classes. Visual scripting exists but is not used for GameDNA reference code.

## Conventions to verify in your version

- Coordinates: left-handed, Y up, forward is +Z. Units are meters by convention.
- Physics: `FixedUpdate` runs on the fixed timestep set in the project's time settings. Put simulation rules there, not in `Update`.
- Input: the Input System package or the legacy Input Manager. Map device input to semantic actions in one place.
- Rendering: the Universal or High Definition pipeline. Check which one the project uses before you tune materials or lights.
- Scene and entity architecture: GameObjects with components. Keep rules in plain C# classes that the components call, so they test without a scene.
- Assets: import settings live in `.meta` files. Commit them with the asset.

## Build and test

- Build from the editor or with the Unity command line in batch mode. Use the command your project documents.
- Tests: Unity Test Framework, EditMode for logic and PlayMode for runtime behavior.

## Adaptation from GameDNA references

Translate the TypeScript reference behavior, not its syntax. Check the coordinate, unit, timestep and lifecycle items in `orchestration/integration.md`. Use Unity's own character controller or physics query when it already meets the behavior, and say so.

## Limits

No GameDNA module has been ported and tested to Unity. Every claim here needs a check in the project's Unity version.
