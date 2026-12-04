# Changelog

## Unreleased

### Added

- `examples/apex-gp`: Apex GP, a three.js race with eight cars, three laps, AI racing lines and chase, cockpit and third-person cameras. It has 16 test files (148 tests), a test that keeps its `src/kit` copies byte-identical to the library, a test that keeps the simulation pure, and its own `.gamedna/`, `.kiro/`, README and MIT licence. The F1 name, real driver codes and real sponsor names from the source folder are removed.
- `examples/gravity-flip`: Gravity Flip, a Phaser 3.90 platformer with five levels. A solver proves each level has a winning route and reachable candy. It has its own `.gamedna/`, `.kiro/`, README and MIT licence.
- Both games play on the project website (`play/apex-gp/` and `play/gravity-flip/`). Both are built by `npm run build:apps`, and both are covered by CI: the build job, a Phaser browser suite that now includes Gravity Flip, and a new Apex GP browser suite.

### Changed

- The root typecheck skips the two new games. Each one typechecks with its own `tsconfig.json` during its build.
- The games page and home page describe all six games as playable on the site.

## 3.0.0

### Changed (breaking)

- GameDNA is now a portable library in `library/gamedna/`. One root skill, `SKILL.md`, is the discovery entry point. Nested guides are named `GUIDE.md` in distributions.
- Skills moved from `power/skills/` into 12 categories under `library/gamedna/skills/`. The two engine skills became engine profiles under `library/gamedna/engines/`.
- Specialist roles moved from `integration/kiro/agents/` to `library/gamedna/agents/`. The roles were renamed from `gamedna-*` to role ids (`simulation-engineer` and others). A producer and an audio engineer were added.
- Kiro custom agents are JSON files in `.kiro/agents/`. The 2.0 Markdown agents are no longer written.
- The always-on Kiro steering file is no longer installed.
- The installer is `scripts/install.mjs`, with hosts `kiro`, `codex`, `claude-code`, `generic` and `all`. The 2.0 command `integration/kiro/installation/install.mjs --target` still works.
- Example games moved from `apps/` to `examples/`.
- The 2.0 architecture, install and migration documents are in `docs/archive/`.

### Added

- Registry generation (`scripts/build-registry.mjs`) and its freshness check.
- 32 reference modules under `library/gamedna/modules/`, each with a guide, metadata and implementation. Engine and browser code is in adapter files (`character/rig.ts`, `input/device.ts`, `loop/browser.ts`). `packages/kit/src` holds generated facades (`scripts/build-kit-facades.mjs`).
- New modules: `combat/health` (hit points, invulnerability, damage formula), `audio/voices` (voice limiter with priority stealing) and `camera/shots` (first-person, third-person, chase, orbit and top-down poses, frame-rate independent smoothing, occlusion pull-in).
- Fixed: a fixed-step tick could be dropped when a time was an exact multiple of the step, because of floating-point drift in repeated subtraction. The fixture `fixed-steps-at-60-hz` now pins 50 ms at 60 Hz as three ticks.
- Language-neutral fixtures for all 32 modules, a TypeScript fixture runner, Python ports with 108 passing and 9 skipped fixture cases, and C# ports with 24 passing fixture cases.
- Generated capability catalog (`docs/CATALOG.md`), compatibility matrix (`docs/COMPATIBILITY.md`), documentation link checker, activation dataset with checker, context-size estimator, and read-only host detection (`scripts/install.mjs --detect`).
- The open-world genre profile, a portable contract schema, and contributor templates in `templates/`.
- Library validation (`scripts/validate-library.mjs`): root budget, role shape, host neutrality, dependency cycles, relative paths and engine evidence.
- Host adapters under `integrations/` with a shared installer core: manifests, hashes, conflict handling, safe paths and symbolic-link refusal.
- Generated distributions (`scripts/build-distributions.mjs`): the portable skill folder, the Kiro Power, and host agent files for Kiro, Codex and Claude Code.
- Engine records for Phaser, three.js, Unity, Godot, Unreal Engine and the generic profile.
- Orchestration procedures for routing, delegation, decomposition, context, dependencies, engine detection, integration, verification and recovery.
- Protocols for activation and context efficiency; live host experiments remain unrun. Recorded portability fixture runs are available.
- Query tool `library/gamedna/scripts/query-registry.mjs`, a deterministic keyword lookup.

### Release cleanup

- Added an agent-first installation prompt, executable setup instructions, and website copy-prompt experience with manual commands as a fallback.

- Unified release version metadata, preserved independently versioned modules, corrected the library schema path, and added complete MIT notices to standalone skill and Kit distributions.
- Updated the Kiroween submission text and distinguished 2.0 historical evidence from 3.0 checks.
- Enabled Kiro global specialist profiles using the current documented scope and root skill name; the Director exposes named native subagent selectors. Added routing regressions for camera, vehicle, enemy AI, audio and performance.

### Not done

- Live activation in Kiro, Codex and Claude Code has not been run.
- Unity, Godot and Unreal Engine have no code or tests.

### Migration

See [docs/MIGRATION.md](docs/MIGRATION.md).
