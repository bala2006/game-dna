---
name: gamedna
description: Game development intelligence for video games, game engines, gameplay, characters, cameras, vehicles, game physics, graphics, levels, game AI, animation, game audio and interactive game worlds. Gives engine-independent guidance, reusable reference implementations, engine profiles and specialist roles. Use when designing, creating, extending, debugging, optimizing or testing a game. Not for unrelated software such as apps, websites, backend services or databases.
license: MIT
metadata:
  library: gamedna
  version: 3.0.0-rc.1
---

# GameDNA

GameDNA is a library of game development knowledge. It holds skill guides, reusable reference code, engine profiles, genre profiles and specialist role definitions. It does not write code or call a model. You do the reasoning, edits, tests and delivery with the tools your host gives you.

## When this skill applies

Activate for game work: a new game, a game feature, an engine question, a bug in game code, game performance or game testing.

Positive examples: "Create a racing game", "Implement enemy AI", "Fix character collision", "Add camera shake", "Build a Godot platformer".

Stay inactive for: "Create an Android expense tracker", "Fix a React login form", "Optimize a database query", "Add camera permissions to a banking app".

If a word such as camera, physics or agent appears in an unrelated request, stay inactive. Re-check when the user's goal changes to game work.

## Library root

The paths in this file, and in every registry file, are relative to the directory that contains this `SKILL.md`. That directory is the library root. The exceptions are `evidence` and `integrationTests` in the registry, which name repository paths that a distribution does not ship. It is usually not the project directory and not the working directory. If the host gives you the path of this file, use its parent directory. If you cannot find the root, say so before reading any other file.

Use each `path` value from the registry exactly as written. Do not rebuild paths by hand.

## Capability index

| Area | Where to look |
|---|---|
| Skill guides, 12 categories | `registry/index.json`, then `registry/categories/<category>.json` |
| Skill metadata | `registry/skills.json` |
| Specialist roles | `registry/agents.json`, then `agents/<role>.md` |
| Reusable implementations | `registry/modules.json` |
| Engine profiles and status | `registry/engines.json`, then `engines/<engine>/profile.md` |
| Genre profiles | `genres/<genre>.md` |
| Game contracts | `contracts/game-contracts.md` |
| Orchestration procedures | `orchestration/` (routing, delegation, verification and others) |

## How to work a game task

1. Find the target engine. Read `orchestration/engine-detection.md`. Check the status in `registry/engines.json` before you promise anything about that engine.
2. Classify the task with `orchestration/routing.md`: direct work, one specialist, or a planned multi-system job.
3. Find relevant guides. Read the category file for the topic, or run `node scripts/query-registry.mjs "<keywords>"` from the library root. Open only the guides your current decision needs.
4. Check for existing code before you write a system. Look in `registry/modules.json` and in the project. Port or adapt code using `orchestration/integration.md`.
5. Delegate only when `orchestration/delegation.md` says so. Give each specialist a packet and the role file from `agents/`.
6. Verify with real commands and browser or scenario checks. Follow `orchestration/verification.md`.
7. When context was compacted, or the task changed, recover with `orchestration/recovery.md`.

## Host fallbacks

- No native skill discovery: read this file yourself when the request is about game work.
- No subagents: run the specialist roles one after another. Load only each role's skills. Do not claim the roles were isolated.
- No shell: state which checks you could not run.

## Limits

GameDNA is not a game engine, a server or a model. Engine support is only what `registry/engines.json` marks as tested. For other engines, use the portable guidance and the engine's own documentation, and say which claims are unverified.
