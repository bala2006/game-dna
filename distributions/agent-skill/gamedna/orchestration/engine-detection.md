# Engine detection: find the target from project evidence

Detect the engine from files in the project, not from the user's words. Support status comes from `registry/engines.json`, and it decides how far GameDNA's engine guidance can go.

## Evidence

| Engine | Strong evidence | Supporting evidence |
|---|---|---|
| Phaser | `phaser` in `package.json` dependencies, or Phaser imports in source | `vite.config` and an HTML entry point |
| three.js | `three` in `package.json` dependencies, or `three` imports in source | `vite.config` and an HTML entry point |
| Godot | `project.godot` at the project root | `.godot/`, `.tscn` scenes, `.gd` scripts |
| Unity | `ProjectSettings/ProjectVersion.txt` and an `Assets/` folder | `Packages/manifest.json`, `.cs` scripts |
| Unreal | A `*.uproject` file | `Source/` with `*.Build.cs` module files |
| Generic | No engine evidence, but the user asks for a custom engine | Source files with a custom loop |

## Procedure

1. Scan the project root and, in a monorepo, each package folder. Skip `node_modules`, `dist`, `build`, `.git`, and `.gamedna`.
2. Match each engine's strong evidence first. Use supporting evidence only to confirm.
3. If two engines match in one folder, treat that folder as the target only when the user names it. Otherwise ask which game folder to work on.
4. Read the version from the project file: the `package.json` dependency, `ProjectVersion.txt`, or the `project.godot` config version. Do not guess a version.
5. Report the engine, the version and the status from `registry/engines.json` to the user before planning work.

## Empty projects

When no engine evidence exists, choose with the user. Offer the supported paths in `registry/engines.json`, and keep the choice visible in the contract. Do not pick an engine silently.

## Status

- `reference-tested` engines have GameDNA code and tests. Use the reference implementations directly.
- `unknown` engines have portable guidance only. Consult the engine's own documentation and the installed APIs. Say which claims you could not verify.
- Never upgrade an engine version without the user's approval.

## Tool

`scripts/fingerprint.mjs` reports the detected evidence for a project. It is a development aid. Read its output, but check any engine it reports against the table above.
