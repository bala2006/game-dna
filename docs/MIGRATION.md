# <span style="color:#B84D73">🧬 Migrating from GameDNA 2.0 to 3.0</span>

GameDNA 3.0 changes where files live and how hosts load them. This page lists every change that affects existing users and existing repository work. The 2.0 documents are in `docs/archive/`. The resource-by-resource map is in `docs/MIGRATION_INVENTORY.md`.

Reading key:

| Symbol | Meaning |
|---|---|
| 🔀 | What moved or changed |
| 📅 | Dates and history |
| 🚧 | What changed behavior and what is still open |

## <span style="color:#B84D73">🔀 1. What moved</span>

| 2.0 location | 3.0 location |
|---|---|
| `power/skills/<name>/` | `library/gamedna/skills/<category>/<name>/` (22 guides) |
| `power/skills/phaser-starter`, `power/skills/threejs-kit` | `library/gamedna/engines/phaser/`, `library/gamedna/engines/threejs/` |
| `power/skills/gamedna-director/` | `library/gamedna/agents/director.md`, `library/gamedna/orchestration/`, `library/gamedna/genres/`, `library/gamedna/contracts/` |
| `power/plugin.json` | `integrations/kiro/power.json`, generated to `distributions/kiro-power/plugin.json` |
| `packages/kit/src/*.ts` (module code) | `library/gamedna/modules/<category>/<name>/implementation.ts`. `packages/kit/src/` holds generated facades. |
| `power/kit/` (copy) | Generated to `distributions/kiro-power/kit/src/` (flattened) |
| `integration/kiro/agents/*.md` (10 agents) | `library/gamedna/agents/*.md` (12 roles), generated to `distributions/kiro/agents/*.json` |
| `integration/kiro/steering/gamedna.md` | Removed. Nothing is installed as always-on steering. |
| `integration/kiro/installation/install.mjs` | `scripts/install.mjs`. The old path forwards to it. |
| `scripts/validate-knowledge.mjs` (agent checks) | `scripts/validate-library.mjs` |
| `scripts/build-power.mjs` | `scripts/build-distributions.mjs` |
| `apps/` | `examples/` |
| `docs/ARCHITECTURE.md`, `docs/INSTALL.md`, `docs/MIGRATION.md` (2.0) | `docs/archive/` |

Outdated Kiro artifacts in the repository, such as the 2.0 specs under `.kiro/specs/` and the app specs under `examples/*/.kiro/`, are kept as history.

## <span style="color:#B84D73">🔀 2. Renamed roles and skills</span>

| 2.0 name | 3.0 name |
|---|---|
| `gamedna-director` | `director` |
| `gamedna-gameplay` | `gameplay-engineer` |
| `gamedna-simulation` | `simulation-engineer` |
| `gamedna-world` | `world-designer` |
| `gamedna-visual` | `graphics-engineer` |
| `gamedna-motion` | `animation-engineer` |
| `gamedna-interaction` | `interaction-engineer` |
| `gamedna-experience` | `experience-designer` |
| `gamedna-performance` | `performance-engineer` |
| `gamedna-quality` | `quality-engineer` |
| (none) | `producer` (new) |
| (none) | `audio-engineer` (new; takes the audio skill from the experience role) |

The skill names in 2.0 did not change. The two engine skills became engine profiles, so `phaser-starter` and `threejs-kit` are no longer skill names.

The evaluation scorer still accepts the 2.0 names as aliases. The 2.0 dataset and its results are unchanged, so the historical scores still apply to the 2.0 labels.

## <span style="color:#B84D73">🔀 3. Kiro behavior changes</span>

- Kiro custom agents are now JSON files in `.kiro/agents/`, as the Kiro custom agents documentation describes. The 2.0 installer wrote Markdown agents with YAML frontmatter.
- Each Kiro agent lists one resource, the root skill. The 2.0 agents listed each domain skill they needed.
- The always-on steering file is gone. Kiro now loads GameDNA only when a request matches the root skill description.
- The 2.0 manifest at `.kiro/gamedna-install.json` is read once and then retired. The new manifest is `.gamedna/install-kiro.json`. Files from the 2.0 install are removed when they are unchanged, and kept when edited.

## <span style="color:#B84D73">📅 4. Repository migration steps</span>

If you have a fork or a local clone of 2.0:

1. Pull the `feat/gamedna-portable-architecture` branch, or `main` after the pull request is merged.
2. Run `npm ci`.
3. Remove the 2.0 Kiro installation from your game: delete `.kiro/skills/gamedna-*/`, `.kiro/agents/gamedna-*.md` and `.kiro/steering/gamedna.md` where they came from GameDNA. The installer does this automatically when you run it, but only for files it can prove it installed.
4. Install 3.0: `node scripts/install.mjs --host kiro --project ./my-game`.
5. Run `node scripts/install.mjs --host kiro --project ./my-game --verify`.

## <span style="color:#B84D73">🚧 5. What is not done</span>

- Engine and browser parts of `character`, `input` and `loop` are adapter files beside the pure implementations.
- New in this release: `combat/health`, `audio/voices` and `camera/shots`. Camera shake stays in `feedback`. Mixing, music layers and combat beyond health and damage are not built.
- Unity, Godot and Unreal Engine have profiles with status `unknown`. No code or tests exist for them.
- Live activation in Kiro, Codex and Claude Code has not been run in this repository.
- The 2.0 evaluation results remain valid for the 2.0 layout only. Activation, context-efficiency and portability evaluations are defined in `docs/EVALUATION.md` and have not been run.
