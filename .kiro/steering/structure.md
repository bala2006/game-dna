---
inclusion: always
---

# Repository structure

- `library/gamedna/`: the canonical library. `SKILL.md` is the single root skill. `orchestration/` holds the procedures, `agents/` the 12 role definitions, `skills/<category>/<skill>/` the 22 skill guides, `engines/` the engine records and profiles, `genres/` and `contracts/` the game-level guidance, `registry/` the generated index, `schemas/` the JSON Schemas, `scripts/` the optional tools that ship with the library.
- `integrations/`: one adapter per host (`kiro`, `codex`, `claude-code`, `generic`), the shared installer core in `common/`, and the host registry `index.mjs`.
- `distributions/`: generated only. `agent-skill/gamedna/` is the portable skill folder, `kiro-power/` the Power, and `kiro/`, `codex/`, `claude-code/` the host agent files. Never edit these by hand.
- `scripts/`: `build-registry.mjs`, `build-distributions.mjs`, `validate-library.mjs`, `validate-knowledge.mjs`, `install.mjs`, plus the site and regression tools.
- `packages/kit`: generated facades for the 32 canonical modules under `library/gamedna/modules/`. `packages/starter`: the 2D skeleton. `packages/core`: the scenario runner. `packages/assets`: seeded generators.
- `examples/`: the six demo games (three Phaser, three three.js). Each keeps its own `.kiro/` specs and `.gamedna/` records as history.
- `evaluations/`: the skill-selection dataset and results, the delegation and quality records, the real-world benchmark, and the activation, context and portability protocols.
- `integration/kiro/installation/install.mjs`: compatibility wrapper for the 2.0 command. It forwards to `scripts/install.mjs`.
- `docs/`: current documents. `docs/archive/` holds the 2.0 documents. `docs/rules.md` governs the formatting of every document in `docs/`.
- `tests/`: repository tests for the validators, the registry, the distributions, the installer and the evaluation tools. Browser tests live in `tests/e2e/`.
