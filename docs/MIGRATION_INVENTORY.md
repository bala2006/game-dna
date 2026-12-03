# <span style="color:#B84D73">🧬 GameDNA 3.0 migration inventory</span>

This file records the Phase 1 audit of GameDNA 2.0 on `main` at commit `d63bc4b`. It maps every significant resource to its planned 3.0 location and gives each one a migration class. It changes no code. The target design is the 3.0 architecture in the migration request. The 2.0 strategy stays in `docs/MIGRATION.md`.

Reading key:

| Symbol | Meaning |
|---|---|
| 🔎 | Audit and baseline |
| 🔀 | Resource mapping |
| 🧱 | Target layout |
| 🚧 | Conflicts and decisions |
| 📅 | Remaining phases |

Migration classes: **Preserve** (no change), **Move** (new path, same content), **Refactor** (content split or rewritten, behavior kept and tested), **Generalize** (made host or engine neutral), **Generate** (produced by a build script), **Deprecate** (kept with a compatibility path), **Remove** (only when proven obsolete; nothing is removed in Phase 1).

## <span style="color:#B84D73">🔎 1. Audit baseline</span>

Measured on the `feat/gamedna-portable-architecture` branch, created from `origin/main` at `d63bc4b`. The working tree was clean before the audit. Node.js 22.23.4 was used.

| Check | Result |
|---|---|
| `npm ci` | 119 packages installed from `package-lock.json` |
| `npm test` (`vitest --run`) | 45 files, 409 tests passed |
| `npm run typecheck` | Passed |
| `npm run check:docs` | 12 files, 0 problems |
| `npm run check:knowledge` | 25 skills, 10 agents, 24 compiled samples, 0 problems |
| `npm run check:eval` | 495 cases, 0 problems |
| `npm run build:power` | Reproduced `power/kit/` byte for byte. `git status` stayed clean, so the committed kit copy is current. |
| `npm run build`, `npm run test:e2e` | Not run in Phase 1. Both are required before Phase 9. |

Repository inventory at this commit: 625 tracked files. The counts below come from the tree, not from the README.

| Resource | Count |
|---|---|
| Skills (`power/skills/*/SKILL.md`) | 25 |
| Skill reference files (`references/`) | 74 |
| Skill scripts (`scripts/`, all in `gamedna-director`) | 2 |
| Specialist and Director agents (`integration/kiro/agents/`) | 10 (Director plus 9 specialists) |
| Kit source modules (`packages/kit/src/`) | 24 |
| Kit test files (`packages/kit/tests/`) | 20 |
| Repository test files (`tests/`, package and app tests) | 45 test files in total |
| Skill-selection dataset | 495 cases |
| Recorded evaluation result files | 10 under `evaluations/skill-selection/results/`, 133 under `evaluations/real-world/builds/` |

```mermaid
flowchart TD
  A["main at d63bc4b"] --> B["npm ci and baseline checks"]
  B --> C["Resource mapping"]
  C --> D["Migration classes"]
  D --> E["Phase 2 to 11 plan"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A game
  class B,C,D gd
  class E kiro
```

The baseline shows the 2.0 state is green. Any Phase 3 to 9 change must keep this state or document the difference.

## <span style="color:#B84D73">🔀 2. Resource mapping</span>

Each table row gives the current path, the target path, and the migration class. The diagram under each heading shows how that group moves.

### <span style="color:#9A7B5F">2.1 Skills</span>

All 25 skills already use the Agent Skills frontmatter fields (`name`, `description`, `license`, `metadata`). The move is mostly a folder change, plus category assignment and removal of the Kiro-only parts.

| Current skill | Current owner | Target path under `library/gamedna/skills/` | Class | Notes |
|---|---|---|---|---|
| `art-direction` | visual | `graphics/art-direction` | Move | 4 references |
| `audio-design` | experience | `audio/audio-design` | Move | The only audio skill. No audio specialist and no audio module exist. |
| `camera-systems` | interaction | `interaction/camera-systems` | Move | Backed by Kit `camera.ts`. No first-person, chase, top-down or shake module yet. |
| `character-animation` | motion | `animation/character-animation` | Move | Backed by Kit `character.ts` (gait and pose). |
| `character-movement` | simulation | `simulation/character-movement` | Move | Backed by Kit `controller.ts`. |
| `collision-and-response` | simulation | `simulation/collision-and-response` | Move | Backed by Kit `collision.ts`. |
| `enemy-ai` | gameplay | `gameplay/enemy-ai` | Move | Backed by Kit `behavior.ts`, `steering.ts`, `nav.ts`, `fsm.ts`. |
| `fixed-step-simulation` | simulation | `simulation/fixed-step-simulation` | Move | Backed by Kit `loop.ts`, `random.ts`, `contracts.ts`. |
| `game-architecture` | gameplay | `architecture/game-architecture` | Move | Owner moves to `architecture`. Backed by Kit `fsm`, `events`, `save`, `pool`. |
| `gamedna-director` | director | `orchestration/` and `agents/director.md` | Refactor | Routing and delegation rules go to `orchestration/`. Role text goes to `agents/director.md`. Its 2 scripts are reviewed in Phase 3. |
| `game-feel` | experience | `user-experience/game-feel` | Move | Backed by Kit `feedback.ts`. |
| `game-mechanics` | gameplay | `gameplay/game-mechanics` | Move | Portable. Backed by Kit `inventory.ts`, `events.ts`. |
| `game-verification` | quality | `verification/game-verification` | Move | Backed by `packages/core` and the starter loop. |
| `hud-and-menus` | experience | `user-experience/hud-and-menus` | Move | Phaser guidance is in its references. |
| `input-and-controls` | interaction | `interaction/input-and-controls` | Move | Backed by Kit `input.ts`. |
| `level-design` | world | `world-design/level-design` | Move | Backed by Kit `rooms.ts`, `nav.ts`. |
| `pacing-and-onboarding` | experience | `game-design/pacing-and-onboarding` | Move | Portable. |
| `performance-budgets` | performance | `optimization/performance-budgets` | Move | Backed by Kit `budget.ts`, `pool.ts`, `dispose.ts`. |
| `phaser-starter` | engine | `engines/phaser/` | Refactor | Engine-specific guidance becomes an engine profile. |
| `procedural-assets` | visual | `graphics/procedural-assets` | Move | Backed by `packages/assets`. |
| `rendering-and-lighting` | visual | `graphics/rendering-and-lighting` | Move | Backed by Kit `stage.ts`. |
| `threejs-kit` | engine | `engines/threejs/` | Refactor | Engine-specific guidance becomes an engine profile. |
| `vehicle-design` | motion | `animation/vehicle-design` | Move | Owner is `motion`. Classified as animation here. Confirm in Phase 3. |
| `vehicle-dynamics` | simulation | `simulation/vehicle-dynamics` | Move | Backed by Kit `handling.ts`. |
| `world-generation` | world | `world-design/world-generation` | Move | Backed by Kit `world.ts`, `rooms.ts`, `nav.ts`. |

Category totals after the move: graphics 3, simulation 4, gameplay 2, animation 2, interaction 2, user-experience 2, world-design 2, architecture 1, audio 1, game-design 1, optimization 1, verification 1. Engine profiles take 2 skills, and orchestration takes 1. Every target category has at least one skill.

```mermaid
flowchart TD
  A["power/skills (25)"] --> B["library/gamedna/skills by category (22)"]
  A --> C["engines/threejs and engines/phaser (2)"]
  A --> D["orchestration and agents/director (1)"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A game
  class B,C,D gd
```

The diagram splits the 25 skills into 22 category skills, 2 engine profiles and 1 orchestration role. The counts come from the table above.

### <span style="color:#9A7B5F">2.2 Specialist agents</span>

The agents live in `integration/kiro/agents/` as Kiro-format Markdown. The target roles are host-neutral. Host files will be generated from them.

| Current agent | Target role | Class | Notes |
|---|---|---|---|
| `gamedna-director` | `director` | Refactor | Role text becomes host-neutral. Kiro fields go to `integrations/kiro`. |
| `gamedna-world` | `world-designer` | Refactor | Rename. Kiro installs keep the old name as an alias. |
| `gamedna-visual` | `graphics-engineer` | Refactor | Rename. |
| `gamedna-motion` | `animation-engineer` | Refactor | Rename. |
| `gamedna-interaction` | `interaction-engineer` | Refactor | Rename. |
| `gamedna-experience` | `experience-designer` | Refactor | Rename. Audio work moves out to the new audio role. |
| `gamedna-gameplay` | `gameplay-engineer` | Refactor | Rename. |
| `gamedna-simulation` | `simulation-engineer` | Refactor | Rename. |
| `gamedna-performance` | `performance-engineer` | Refactor | Rename. |
| `gamedna-quality` | `quality-engineer` | Refactor | Rename. |
| (none) | `producer` | Create | No current equivalent. |
| (none) | `audio-engineer` | Create | Takes `audio-design` from the experience role. |

The target has 12 roles. The current repo has 10 agents, so 2 roles are new. The `audio-design` skill is currently owned by `experience`, so the audio role needs a reassignment decision (section 4).

```mermaid
flowchart TD
  A["integration/kiro/agents (10)"] --> B["agents/*.md (12 host-neutral roles)"]
  B --> C["integrations/kiro (generated)"]
  B --> D["integrations/codex (generated)"]
  B --> E["integrations/claude-code (generated)"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A game
  class B gd
  class C,D,E kiro
```

Each current agent is rewritten once into a canonical role file. Kiro, Codex and Claude Code formats are then generated, which removes the need to keep separate copies.

### <span style="color:#9A7B5F">2.3 Kit modules</span>

The Kit is the only reusable TypeScript code. Engine dependency was checked by grep: six modules import `three` directly. Browser-API words appear in `input.ts`, `loop.ts`, `budget.ts`, `stage.ts`, and `save.ts`. The DOM counts are a rough signal, and Phase 4 must confirm each one by reading the code.

| Kit file | Exports (examples) | Target module | Class | Engine dependency (grep) |
|---|---|---|---|---|
| `random.ts` | `createRng`, `createNoise`, `lerp`, `smoothstep` | `math` | Move | None |
| `loop.ts` | `FixedStepLoop`, `runFixedStep` | `core` | Generalize | Browser words (8). Hooks move to the adapter. |
| `events.ts` | `createEventQueue` | `core` | Move | None |
| `contracts.ts` | `defineContracts`, `validateContracts` | `core` (and `contracts/`) | Generalize | None. Becomes the language-neutral contract format. |
| `pool.ts` | `createPool`, `RingBuffer` | `core` | Move | None |
| `dispose.ts` | `createResourceTracker`, `disposeObject3D` | `core` | Refactor | `three` (1 import). Split the tracker from the three.js part. |
| `budget.ts` | `createFrameSampler`, `createQualityGovernor` | `core` | Refactor | Browser words (12). Confirm in Phase 4. |
| `fsm.ts` | `createStateMachine` | `ai` | Move | None |
| `behavior.ts` | behavior tree and utility AI | `ai` | Move | None |
| `steering.ts` | `seek`, `arrive`, `pursue`, `separation` | `ai` | Move | None |
| `nav.ts` | `createGrid`, `findPath`, `FlowField` | `navigation` | Move | None |
| `collision.ts` | AABB, circle, tile and spatial hash | `physics` | Move | None. 2D and tile based. Its 3D scope must be stated. |
| `handling.ts` | `createVehicleState`, `stepVehicle` | `vehicle` | Move | None |
| `vehicle.ts` | `buildCar`, `animateCar`, `carLayout` | `vehicle` (view layer) | Refactor | `three` (1 import). Split the car mesh from motion. |
| `controller.ts` | `createPlatformerBody`, `stepGround` | `character` | Move | None |
| `character.ts` | `humanoidLayout`, `gaitPose`, `buildHumanoid` | `animation` (logic) and `character` (rig) | Refactor | `three` (1 import). Gait logic is portable and the rig is three.js. |
| `camera.ts` | `createCameraRig`, `FollowView`, `OrbitView` | `camera` | Refactor | `three` (1 import). Must add third-person, first-person and chase behavior. |
| `feedback.ts` | `createShake`, `HitStop`, `Flash`, `Tween` | `feedback` and `camera.shake` | Move | None |
| `input.ts` | `createInput`, `resolveFrame`, `BINDINGS` | `input` | Refactor | Browser words (21). Split the pure resolver from the DOM device adapter. |
| `inventory.ts` | `createInventory` | `inventory` | Move | None |
| `save.ts` | `createSaveSystem`, `memoryStorage` | `persistence` | Move | Takes a `StorageLike` interface, so the storage layer is already injected. |
| `world.ts` | `createPathIndex`, `createHeightField`, `scatter` | `world` | Refactor | `three` (1 import). Geometry builders are three.js. |
| `rooms.ts` | `generateDungeon`, `floodDistances` | `world` | Move | None |
| `stage.ts` | `createStage`, `proceduralSurface` | `rendering` | Refactor | `three` (1 import) and browser words (3). |

Target modules with no Kit source today: `combat`, `audio`, `animation` (logic), `persistence` (partly, as `save.ts`), `engines/*` and `genres/*`. The Kit has no first-person, chase, top-down or shake camera preset. Each missing module needs real code and tests, not a placeholder. The Phase 4 plan is in section 5.

```mermaid
flowchart TD
  A["packages/kit/src (24 files)"] --> B["core (loop, events, contracts, pool, dispose, budget)"]
  A --> C["ai (fsm, behavior, steering)"]
  A --> D["world, camera, vehicle, character, input, rendering"]
  A --> E["math, physics, navigation, feedback, inventory, persistence"]
  D --> F["Split engine adapters from pure logic"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A game
  class B,C,E gd
  class D kiro
  class F gd
```

Modules with three.js or browser ties (camera, vehicle, character, world, stage, input, loop, budget) are the ones that need the logic and adapter split. Pure modules move with little change.

### <span style="color:#9A7B5F">2.4 Packages, apps and integrations</span>

| Current resource | Target | Class | Notes |
|---|---|---|---|
| `packages/kit` | Facade over `library/gamedna/modules` | Generalize | Keep the 24 export paths. Remove duplicate source once modules are canonical. |
| `packages/core` | Keep, consumed by the library | Preserve | Scenario runner, assertions, traces, schemas. |
| `packages/starter` | `engines/phaser` support code | Refactor | Fixed-step base moves to `core`. Scene glue stays with Phaser. |
| `packages/assets` | `library/gamedna/modules/assets` (generators) | Move | Keep the seeded generators and the three sample packs. |
| `power/kit/` | Generated distribution | Generate | Regenerated by `build-power`. Keep the freshness check in CI until the new generator replaces it. |
| `power/plugin.json` | `distributions/kiro-power/` manifest | Generate | Kiro Power stays an optional generated distribution. |
| `integration/kiro/agents/` | Canonical `agents/` plus `integrations/kiro` | Refactor | See 2.2. |
| `integration/kiro/steering/gamedna.md` | Optional Kiro steering file | Deprecate | It is always on. The 3.0 requirement says no always-on steering may inject GameDNA into unrelated conversations. Make it opt-in. |
| `integration/kiro/installation/install.mjs` | `scripts/install.mjs` and `integrations/kiro` | Refactor | Keep `npm run install:kiro` working as a wrapper. Keep the `.kiro/gamedna-install.json` manifest format readable. |
| `apps/gravity-shift`, `apps/neon-survivor` (Phaser) | `examples/` | Move | Decision pending (section 4). Keep their `.gamedna/` scenarios and assets. |
| `apps/ridgeline-racer`, `apps/trail-walk` (three.js) | `examples/` | Move | Decision pending. They depend on the Kit, so their imports must still resolve. |
| `.kiro/specs/gamedna-mvp`, `.kiro/specs/gamedna-2` | Keep as history | Preserve | Mark superseded in the 3.0 docs. |
| `.kiro/steering/*.md` (repo rules) | Keep | Preserve | `structure.md` and `product.md` describe the 2.0 layout. Update them after the move. |
| `.kiro/hooks/*.json` | Keep | Preserve | Repository maintenance hooks, not product files. |

```mermaid
flowchart TD
  A["power/ (Kiro Power)"] --> B["library/gamedna (canonical)"]
  A --> C["distributions/kiro-power (generated)"]
  D["integration/kiro"] --> E["integrations/kiro (generated)"]
  F["packages/kit"] --> G["library modules and facade"]
  H["apps/*"] --> I["examples/"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A,D,F,H game
  class B,G,I gd
  class C,E kiro
```

The diagram shows where each package and app goes. The Kiro-specific paths on the left become generated outputs on the right.

### <span style="color:#9A7B5F">2.5 Evaluations, docs, CI and site</span>

| Current resource | Target | Class | Notes |
|---|---|---|---|
| `evaluations/skill-selection/` (dataset, scorer, results) | `evaluations/skill-selection/` | Preserve | Keep the 495 cases and all 10 result files. Use only the development split for tuning. |
| `evaluations/delegation/` | `evaluations/delegation/` | Preserve | Extend with the new roles. |
| `evaluations/development-quality/` | `evaluations/development-quality/` | Preserve | Blind review is still open (PENDING.md). |
| `evaluations/real-world/` (builds, results, screenshots) | `evaluations/real-world/` | Preserve | Keep the 4 builds and their `.kiro/gamedna-install.json` records as evidence. |
| (none) | `evaluations/activation`, `context-efficiency`, `portability` | Create | No existing data. Create only when real runs exist. |
| `docs/` (13 files) | `docs/` | Preserve (update in place) | Keep existing names (`docs/rules.md`). Rewrite content in Phase 10. |
| `docs/GameDNA_PRD_v1.1_Kiroween.md` | Same | Preserve | Superseded. Keep. |
| `scripts/` (6 files) | `scripts/` | Refactor | Add `install.mjs`, `build-registry.mjs`, `validate-library.mjs`, `build-distributions.mjs`. Keep existing checks working. |
| `tests/` (7 files) | `tests/` | Refactor | Paths inside `knowledge.test.ts` and `install.test.ts` change. |
| `.github/workflows/ci.yml`, `pages.yml` | Same | Refactor | Add jobs for the new validators. Keep the Power freshness job. |
| `site/` | `site/` | Refactor | `index.html` links `power/` paths. Update after the move. |

```mermaid
flowchart TD
  A["evaluations (preserved evidence)"] --> B["evaluations/* (same paths, new suites added)"]
  C["tests and scripts"] --> D["Updated paths and new validators"]
  E["site and CI"] --> F["Updated links and jobs"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A,C,E game
  class B,D,F gd
```

Evaluation records are evidence. Phase 1 changes none of them.

## <span style="color:#B84D73">🧱 3. Target layout</span>

The 3.0 layout from the migration request is adopted as the goal. The mapping above says where each current resource lands. The diagram shows the target areas that each current source feeds.

```mermaid
flowchart TD
  A["power/ and integration/kiro (2.0 sources)"] --> B["library/gamedna (canonical)"]
  C["packages/kit, core, starter, assets"] --> B
  B --> D["integrations and distributions (generated)"]
  B --> E["scripts (install, registry, validate)"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A,C game
  class B gd
  class D,E kiro
```

| Target area | Current source | Status after Phase 1 |
|---|---|---|
| `library/gamedna/SKILL.md` (single root) | None. `gamedna-director` is the closest. | Not created |
| `library/gamedna/skills/<category>/` | `power/skills/` (25) | Mapped, not moved |
| `library/gamedna/modules/` | `packages/kit/src` (24) plus `packages/assets` and `packages/core` | Mapped, not moved |
| `library/gamedna/agents/` | `integration/kiro/agents/` (10) | Mapped, 2 roles to create |
| `library/gamedna/engines/` | `phaser-starter`, `threejs-kit`, `packages/starter` | Mapped. Unity, Godot, Unreal, generic not started. |
| `library/gamedna/genres/` | None | Not started |
| `library/gamedna/registry/` | None | Not started |
| `integrations/` and `distributions/` | `integration/kiro`, `power/` | Mapped |
| `scripts/install.mjs` and build scripts | `integration/kiro/installation/install.mjs` | Mapped |

Two points about the target layout need care:

- The request asks for Unity, Godot, Unreal, and generic engine profiles. The repo has evidence only for Phaser and three.js. The other profiles must be marked `Unknown` or `Unsupported` until someone runs them.
- The request asks for `genres/` and `contracts/`. Both are new. No current content covers genres.

## <span style="color:#B84D73">🚧 4. Conflicts and decisions</span>

These items block or shape the next phases. Each one needs an owner decision before the work it affects.

1. **Name clash on `docs/MIGRATION.md`.** The 3.0 layout names this file for the 3.0 migration, but it already holds the 2.0 strategy. Options: keep the 2.0 text in `docs/MIGRATION.md` and add the 3.0 plan as `docs/MIGRATION_3.0.md`, or move the 2.0 text to an archive name. The first option keeps history intact. This inventory uses that approach.
2. **`apps/` or `examples/`.** The 3.0 layout puts example games in `examples/`. Moving the apps breaks the workspace paths, the Pages build, and the e2e tests. Moving them also changes the Kiroween submission URLs. Decide whether to move them in Phase 2 or keep `apps/` and document `examples/` as an alias.
3. **Kiroween deadline.** `.kiro/steering/product.md` gives the build window end as December 4, 2026, 2:00 PM PST. Today is December 3, 2026. The migration is a large change. The submitted state on `gh-pages` and `main` should stay stable until the submission is complete. Confirm whether this branch should merge after the deadline.
4. **Audio role.** The `audio-design` skill is owned by `experience` today, and no specialist covers audio. Confirm the new `audio-engineer` role and the reassignment.
5. **Vehicle skill category.** `vehicle-design` is owned by `motion`, but the request's example for "vehicle appearance only" is a negative case. Confirm whether it belongs under `animation` or `graphics`. This inventory uses `animation`.
6. **Always-on Kiro steering.** `integration/kiro/steering/gamedna.md` is installed with `inclusion: always`. The 3.0 rules forbid that for unrelated work. The plan makes it opt-in. This changes current Kiro behavior and needs a note in the changelog.
7. **Specialist renames.** Renaming `gamedna-*` to role names breaks existing installs. The plan keeps the old names as aliases in the Kiro output for one release.
8. **Recorded evidence.** `evaluations/real-world/builds/*/.kiro/gamedna-install.json` records file hashes for installed skills. Changing the skill files does not change these records, but a later re-run would. Keep the records as they are, and say so in the evaluation docs.
9. **Live host checks.** The request requires real Kiro, Codex and Claude Code activation tests. This sandbox has no Codex or Claude Code host, and only a Kiro web environment. Those checks stay unverified until run on the real hosts.
10. **Skill-selection targets are unmet.** `PENDING.md` records recall at 0.964 (target 0.97) and combined selection at 0.833 (target 0.90). Module recall is 0.845 with scoped discovery, against 0.940 with global discovery. The 3.0 registry work must not make these numbers worse.
11. **Phase 4 engineering risk.** Splitting logic from three.js in `camera`, `vehicle`, `character`, `world`, and `stage` must keep the four games' tests green. The Kit has 20 test files and the games have their own tests, so there is a safety net. The split still needs careful review.
12. **Git and PR.** The request asks for a push and a pull request. Both are visible to others, so they wait until the earlier phases are done and the user confirms.

## <span style="color:#B84D73">📅 5. Remaining phases</span>

The request defines 11 phases. This table records what each one needs next, based on the audit above.

| Phase | Next work | Depends on |
|---|---|---|
| 2. Canonical library | Create `library/gamedna/` with the root `SKILL.md`, `library.json`, and JSON schemas for skills, modules, agents, and engines. | Decision 1 |
| 3. Skill system | Move the 25 skills into categories. Remove Kiro-only fields. Build `build-registry.mjs` and `validate-library.mjs`. Migrate the 2 director scripts. | Phase 2 |
| 4. Reusable modules | Move Kit logic into `library/gamedna/modules/`. Split three.js adapters from pure logic. Add `SKILL.md`, `metadata.json`, tests, and fixtures to each module. Build the missing camera presets and the audio module. | Phase 3, decisions 4 and 5 |
| 5. Engine portability | Write engine profiles. Only `phaser` and `threejs` get a `reference-tested` status, based on the existing games. Others stay `unknown` or `unsupported`. | Phase 4 |
| 6. Specialist agents | Write 12 canonical roles. Add the producer and audio roles. Define task packets. | Phases 3 and 4, decision 4 |
| 7. Host integrations | Generate Kiro, Codex, Claude Code, and generic outputs. Verify each host's current docs before writing its adapter. | Phase 6 |
| 8. Installer | Build `scripts/install.mjs` with manifest, dry run, update, and uninstall. Keep `npm run install:kiro` working. | Phase 7 |
| 9. Verification | Run all existing checks and the new validators. Run `npm run build` and `npm run test:e2e`. Record live host and engine checks as verified, failed, or not run. | Phases 2 to 8 |
| 10. Documentation | Rewrite the README and technical docs. Update the site and changelog. | Phase 9 |
| 11. Final review | Independent review of architecture, correctness, and docs. Fix significant defects. | Phase 10 |

```mermaid
flowchart TD
  A["Phase 1: inventory (this file)"] --> B["Phase 2: canonical library"]
  B --> C["Phase 3: skill system"]
  C --> D["Phase 4: reusable modules"]
  D --> E["Phase 5: engine portability"]
  E --> F["Phase 6: specialist agents"]
  F --> G["Phase 7: host integrations"]
  G --> H["Phase 8: installer"]
  H --> I["Phase 9: verification"]
  I --> J["Phase 10: documentation"]
  J --> K["Phase 11: review and pull request"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A game
  class B,C,D,E,F gd
  class G,H kiro
  class I,J,K gd
```

Phases 2 to 11 each need their own commits and tests. Phase 2 can start after decisions 1 and 2 are settled. The other decisions can wait until the phase that depends on them.
