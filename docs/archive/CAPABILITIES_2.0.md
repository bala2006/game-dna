# <span style="color:#B84D73">🧬 GameDNA 2.0 capability catalog</span>

> [!NOTE]
> Verification status for the 3.0 branch is in `CHANGELOG.md` and `README.md`. Rows that name 2.0 facts (such as the 25 skills) describe the 2.0 release.

This catalog lists what GameDNA 2.0 does, what is verified, what is not, and what is planned. Counts come from `npx vitest --run` on 28 November 2026: 409 tests in 45 files, all passing.

Reading key for this document:

| Symbol | Meaning |
|---|---|
| 🗂 🧪 🧠 📊 🚧 🚀 | Section icons, defined in `docs/rules.md` section 2 |
| Flowchart | How a capability is placed in one group, read top to bottom |

## <span style="color:#B84D73">🗂 1. Status groups</span>

Each capability belongs to exactly one group. The flowchart below applies these rules in order:

- **Planned:** not in the repository yet.
- **Experimental:** in the repository, but no test or check runs it, or its result is simulated.
- **Implemented, not fully verified:** in the repository and checked by a test or command, but one surface or device it targets has not been run.
- **Implemented and verified:** in the repository, and every surface it targets is run by a test or command named in section 2.

```mermaid
flowchart TD
  A["Capability"] --> B{"In the repository?"}
  B -->|"No"| C["Planned"]
  B -->|"Yes"| D{"Does a test or check run it?"}
  D -->|"No"| E["Experimental"]
  D -->|"Yes"| F{"Has every target surface run?"}
  F -->|"No"| G["Implemented, not fully verified"]
  F -->|"Yes"| H["Implemented and verified"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A,B,D,F gd
  class C,E,G,H game
```

## <span style="color:#B84D73">🧪 2. Implemented and verified</span>

| Capability | Evidence | Tests |
|---|---|---|
| Project fingerprint | `tests/fingerprint.test.ts` | 8 |
| Knowledge validation of 25 skills, 10 agents and 24 compiled samples | `tests/knowledge.test.ts`, `npm run check:knowledge` in CI | 11 |
| Installer: copy, keep user edits, uninstall, dry run, CLI exit codes | `tests/install.test.ts` | 7 |
| Evaluation dataset (495 cases) and scorer | `tests/evaluation.test.ts`, `npm run check:eval` in CI | 6 |
| Scope check for files written by a delegated agent | `tests/scope-check.test.ts` | 6 |
| Game Contracts in typed source | `library/gamedna/modules/core/contracts/implementation.test.ts`, the Ridgeline Racer and Trail Walk contract tests | 9 |
| Kit modules: 24 modules in `packages/kit/src` | `packages/kit/tests/*.test.ts` | 241 |
| Demo games: scenarios, property tests, the Gravity Shift squash, Ridgeline audio and reduced motion, Trail Walk and Ridgeline simulation | `examples/*/tests/*.test.ts` | 63 |
| Deterministic scenario runner, assertions and tuning-parameter checks | `packages/core/tests/*.test.ts` | 22 |
| Starter fixed-step base and Phaser configuration | `packages/starter/tests/*.test.ts` | 12 |
| Procedural asset generators and manifests | `packages/assets/tests/assets.test.ts` | 25 |
| Single-file build that inlines literal relative URLs | `tests/single-file.test.ts` | 5 |
| Repository scripts | `tests/scripts.test.ts` | 3 |
| Browser end-to-end tests of the four games in Chromium | `npm run test:e2e` in CI | 8 |
| Documentation rules (`docs/rules.md`) | `npm run check:docs` in CI | 10 files |

## <span style="color:#B84D73">🧠 3. Implemented, not fully verified</span>

| Capability | What has not been run | Reason |
|---|---|---|
| Per-specialist `skill://` scoping | Not enforced on Kiro Web, and not checked on Kiro IDE or CLI | In the observed Kiro Web runs, a specialist still listed all 25 skills (`evaluations/delegation/README.md`) |
| Director as the main custom agent | Not run on Kiro IDE or CLI | Needs a Kiro IDE or CLI session |
| Importing `distributions/kiro-power/` through the Powers panel | Not run for GameDNA 2.0 | Needs the Kiro Powers panel with the 2.0 folder |
| `stage.dispose` | Checked once in Chromium with a throwaway harness | Not added to the test suite |
| Phone input and audio: gamepad, multi-touch, audio unlock on `touchend` | Unit tests with fake objects only | Needs a phone and a gamepad |
| Ridgeline Racer reduced motion and Kit shadow snapping | Unit tests only; no browser check of the picture | Needs a visual check |
| Gravity Shift landing squash | Scene test with fake sprites; no browser check | Needs a visual check |
| Terrain seams and octaves in `heightfieldGeometry` | Normals and positions agree in the Kit tests | Not rendered in a browser |
| `single-file.mjs` for the Phaser games | Runtime-built loader paths are not inlined, so the packed Phaser games do not load from `file://` | Documented in `library/gamedna/engines/threejs/references/three.md` |

## <span style="color:#B84D73">📊 4. Experimental</span>

| Capability | Limit |
|---|---|
| Quality governor and frame sampler in `packages/kit/src/budget.ts` | No demo game uses them |
| Skill-selection results (`evaluations/skill-selection/`) | Simulated selection from discovery metadata. Each batch was judged once by a Kiro sub-agent on 27 November 2026. Scoped discovery reached precision 0.985 and recall 0.964; combined selection reached 0.833 against a 0.90 target. |

> [!CAUTION]
> The routing results are simulated selections, not observed skill activation. The judges, the authors and the skills all come from the same Kiro environment, which can inflate agreement. Treat them as regression baselines.

## <span style="color:#B84D73">🚧 5. Known limitations and deferred items</span>

| Item | Status | Reason |
|---|---|---|
| Parallel behavior-tree node that reruns settled children | Deferred | Rerunning a settled one-shot child restarts it. The `all` and `any` policies need different rules, so a guard node needs a design decision. |
| HUD shake in the Phaser games | Deferred | The shake moves the camera matrix that every draw uses. Fixing it needs a separate HUD camera in each scene. |
| HUD minimum font size on narrow phones | Deferred | The games use 15 and 16 px text. A correct minimum needs the live display scale and a resize handler, plus a check on a phone. |
| Runtime-built URLs in `single-file.mjs` | Not inlined | The Phaser loader builds these paths at runtime. |
| `cell` option of `createPathIndex` | Accepted and ignored | Two app callers still pass it. Removing it is a follow-up that edits those callers. |
| Terrain streaming and level of detail | Not built | Not in GameDNA 2.0 Requirement 4.1. |
| Perception, attack tokens, wave budgets, suspension, an audio mixer with a voice limit, a texture-memory estimator and a 2D camera helper | Not built | Not in GameDNA 2.0 Requirement 4.1, and no demo game needs them. |
| Power outside this repository | Ships only `distributions/kiro-power/kit` | No `@gamedna/starter` or `@gamedna/core` is installed there, so no scene helpers or runScenario. |
| Phaser demo games | No development hook | Their browser test checks only that they boot. |
| `npm run check:distributions` on Windows | Fails | The script uses the POSIX `test -z` command. CI on Linux runs the same freshness check and passes. |
| Entrant originality review and organizer rules | Pending | `docs/ORIGINALITY.md`, section 4. |

## <span style="color:#B84D73">🚀 6. Planned</span>

- Engines beyond Phaser 3.90.0 and three.js 0.170.0. Each needs its own tested demo before it counts as supported.
- The follow-ups in section 5: the parallel guard node, removing the `cell` option, the HUD fixes, and terrain streaming.
- Benchmark configuration 2 and the blind game-quality review. Both need owner decisions, listed in `PENDING.md`.
