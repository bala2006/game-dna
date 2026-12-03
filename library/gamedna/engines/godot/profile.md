# Godot profile

Status: unknown. GameDNA has no Godot code and no Godot test runs. Use the guidance below as conventions to check.

## Detection

- Strong: `project.godot` at the project root.
- Supporting: `.tscn` scenes, `.gd` scripts, a `.godot/` folder.
- The version is in `project.godot` under the config features entry. Read it before you plan.

## Languages

GDScript, or C# where the project's Godot build includes it. Choose one per project.

## Conventions to verify in your version

- Coordinates: Y up, forward is -Z. Units are meters by convention.
- Physics: physics runs at a fixed tick rate set in the project settings. Put simulation rules in `_physics_process`, not in `_process`.
- Input: the input map defines actions. Read actions by name, never raw keys, so remapping works.
- Scenes and nodes: a scene is a tree of nodes. Keep rules in scripts or resources that test without a running scene tree.
- Assets: resources are saved beside the project. Commit the `.import` files with their source assets.

## Build and test

- Export from the editor or from the command line in headless mode. Use the command your project documents.
- Tests: a third-party test framework is needed. Confirm its version works with the Godot version in use.

## Adaptation from GameDNA references

Translate the TypeScript reference behavior, not its syntax. Check the coordinate, timestep and lifecycle items in `orchestration/integration.md`. Use Godot's physics bodies and character helpers when they already meet the behavior.

## Limits

No GameDNA module has been ported and tested to Godot. Every claim here needs a check in the project's Godot version.
