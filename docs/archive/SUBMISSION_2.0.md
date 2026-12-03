# <span style="color:#B84D73">🧬 GameDNA Kiroween 2026 submission</span>

> [!NOTE]
> This is the record of the 2.0 Kiroween 2026 submission. It describes the 2.0 layout (`power/`, `apps/`) on purpose. For the current layout, see `docs/ARCHITECTURE.md` and `docs/MIGRATION.md`.

This file holds the Devpost texts for GameDNA's Kiroween 2026 entry in the Skeleton Crew category, the benchmark evidence they cite, and the submission checklist. Historical record only. Do not copy this text into a current submission. Every number names its source in the repository.

Reading key:

| Symbol | Meaning |
|---|---|
| 💡 | Project description for Devpost |
| 🎃 | Devpost fields |
| 📊 | Benchmark results |
| 🤖 | How Kiro was used |
| 📋 | Submission checklist |

## <span style="color:#B84D73">💡 1. Executive summary</span>

The text in this section is the Devpost project description.

### <span style="color:#9A7B5F">1.1 Inspiration</span>

Kiro can write a whole browser game from one request, and the game's own tests pass. Players still find the problems a game studio learns to avoid, such as a jump that is higher on a fast laptop than on a phone, or a camera that slides into the wall behind you. Those problems come from experience, not from code a model cannot write. We wanted to give Kiro that experience.

### <span style="color:#9A7B5F">1.2 What it does</span>

GameDNA is a Kiro Power for building games with three.js and Phaser. It adds three things to Kiro, and Kiro still writes every line of the game:

- **Know-how:** 25 skills. Each skill owns one area, such as fixed-step simulation, camera systems or vehicle dynamics, and Kiro reads it only when a decision in that area comes up.
- **Tested building blocks:** the GameDNA Kit, 24 modules for input, camera, vehicles, characters, terrain, collision, pathfinding, saves, pooling and more. A skill points at the Kit module that already solves its problem.
- **A director:** an agent that plans the work and hands parts of it to nine specialist agents.

The repository is also a skeleton for games. Four demo games are built on it: Gravity Shift and Neon Survivor (Phaser), and Ridgeline Racer and Trail Walk (three.js). All four import the Kit.

### <span style="color:#9A7B5F">1.3 How we tested it</span>

We wrote two requests the way a person asks for a game: Last Light, a third-person zombie survival game, and Apex Sprint, a racer that must work on phones, gaming laptops and controllers. Kiro built each one twice, once in an empty project and once with GameDNA installed, one run each with no retries. Twelve player checks, written before either build existed, then ran on all four builds in headless Chromium.

GameDNA's build passed the check Kiro alone failed: the jump was 0.52 m on a 30 Hz phone, a 60 Hz screen and a 144 Hz laptop, where Kiro alone jumped 0.86, 0.91 and 0.94 m. When the player backs up against a house, Kiro alone put the camera 4.59 m inside it. The GameDNA camera stopped at the wall and dipped at most 0.1 m in, which still fails our strict 10 cm check. The other ten checks passed for both builds. The GameDNA racer needed 38% fewer lines of its own game code (2,341 against 3,774) because 17 Kit modules did that work, and the GameDNA zombie game shipped 95 tests against 45.

The website's test lab runs the same checks on both builds in your browser.

### <span style="color:#9A7B5F">1.4 How we built it</span>

We built GameDNA with Kiro: two specs with 46 tasks checked off, five steering files, two hooks, ten custom agents and Kiro sub-agents for the benchmark builds. Section 4 has the details. The code is TypeScript, tested with Vitest and Playwright, and checked by GitHub Actions on every pull request.

### <span style="color:#9A7B5F">1.5 Challenges</span>

- Measuring games fairly. Our first harness counted a flat shadow plane as part of a car, and its memory rule flagged normal warm-up. We fixed both after the first run, ran every check again on all four builds, and recorded the changes in `evaluations/real-world/TESTS.md`.
- Filming 3D games in a cloud sandbox with a software renderer that draws about one frame per second. The harness runs the game on a virtual clock, so the footage is frame-exact at real game speed.
- Reporting what did not work. Both builds fail the camera check, and we say so.

### <span style="color:#9A7B5F">1.6 What we learned</span>

Kiro alone is good: it passed ten of the twelve player checks. The value of GameDNA is the studio knowledge that a passing test suite does not show, such as fixed-step physics and camera collision, and tested code that saves the model from writing it again.

### <span style="color:#9A7B5F">1.7 What's next</span>

Make the GameDNA camera pass the strict wall check, cut the draw calls of the GameDNA zombie build (2,168 per frame on the laptop profile, against 26 for Kiro alone), and support more engines.

The diagram below shows how the parts described in section 1.2 fit together.

```mermaid
flowchart TD
  DEV["Developer request"] --> KIRO["Kiro"]
  KIRO --> DIR["Director agent"]
  DIR --> SPEC["Nine specialist agents"]
  KIRO --> SK["25 skills, read when a decision comes up"]
  SK --> KIT["GameDNA Kit: 24 tested modules"]
  KIRO --> GAME["The game: code written by Kiro"]
  KIT --> GAME
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class KIRO kiro
  class DIR,SPEC,SK,KIT gd
  class DEV,GAME game
```

## <span style="color:#B84D73">🎃 2. Devpost fields</span>

| Field | Value |
|---|---|
| Project title | GameDNA |
| Tagline | Kiro writes the code. GameDNA gives it the instincts of a game studio. |
| Category | Skeleton Crew |
| Repository | <https://github.com/bala2006/game-dna> (MIT) |
| Website | <https://bala2006.github.io/game-dna/> |
| Test lab | <https://bala2006.github.io/game-dna/lab.html> |
| Demo games | <https://bala2006.github.io/game-dna/play/gravity-shift/>, <https://bala2006.github.io/game-dna/play/neon-survivor/>, <https://bala2006.github.io/game-dna/play/ridgeline-racer/>, <https://bala2006.github.io/game-dna/play/trail-walk/> |
| Demo video | The YouTube link for the GameDNA 3.0 demo, once it is recorded and uploaded. The 2.0 demo video was removed from the repository on 3 December 2026 |
| Built with | Kiro, TypeScript, three.js 0.170.0, Phaser 3.90.0, Vite 7.3.8, Vitest 4.1.12, Playwright 1.65.1, GitHub Actions, GitHub Pages |
| Project description | Section 1 of this file |
| How Kiro was used | Section 4 of this file |

> [!NOTE]
> The demo video's narration says "Keero" and "Game DNA" so the voice pronounces them; the voice softens DNA in a few lines. On-screen text always reads Kiro and GameDNA.

## <span style="color:#B84D73">📊 3. Evaluation results</span>

The real-world benchmark is in `evaluations/real-world/`. Its README has every result and how to rerun the checks.

| Build | Setup | Checks passed | Tests | Game code lines | Kit modules |
|---|---|---|---|---|---|
| `kiro-lastlight` | Kiro alone | 5 of 7 | 45 | 2,490 | 0 |
| `dna-lastlight` | Kiro + GameDNA | 6 of 7 | 95 | 2,598 | 18 |
| `kiro-apex` | Kiro alone | 5 of 5 | 115 | 3,774 | 0 |
| `dna-apex` | Kiro + GameDNA | 5 of 5 | 105 | 2,341 | 17 |

The `dna-*` builds were made with GameDNA 2.0 (`install.mjs --kit --no-agents`) on 30 November 2026. They have not been rebuilt for GameDNA 3.0, which needs a live Kiro session.

The bar chart below shows the checks passed per build, from the table above.

```mermaid
xychart-beta
  title "Player checks passed per build"
  x-axis ["kiro-lastlight", "dna-lastlight", "kiro-apex", "dna-apex"]
  y-axis "Checks passed" 0 --> 7
  bar [5, 6, 5, 5]
```

| Check | Kiro alone | Kiro + GameDNA |
|---|---|---|
| LL-1 Same jump on every screen | Fail: 0.86, 0.91 and 0.94 m at 30, 60 and 144 Hz | Pass: 0.52 m at all three |
| LL-2 The camera stays out of walls | Fail: up to 4.59 m past the wall surface | Fail: up to 0.1 m past the wall surface |
| The other ten checks | Pass | Pass |

## <span style="color:#B84D73">🤖 4. Kiro usage</span>

The text in this section is the Devpost write-up on how Kiro was used. All of it can be checked in the repository.

### <span style="color:#9A7B5F">4.1 Spec-driven development</span>

Two specs in `.kiro/specs/` planned the project. `gamedna-mvp` has requirements, a design and tasks for the first version; 30 of its 34 tasks are checked off, and the four open ones are later experiments and release steps. `gamedna-2` planned GameDNA 2.0, with all 16 tasks checked off. Each of the four demo games has its own spec in `apps/<game>/.kiro/specs/`.

### <span style="color:#9A7B5F">4.2 Steering</span>

Five steering files in `.kiro/steering/` hold the rules every session follows: `product.md`, `structure.md`, `tech.md`, `docs-style.md` and `clean-slate.md`, which forbids copied or template code. GameDNA also installs an always-on steering file into the user's project.

### <span style="color:#9A7B5F">4.3 Agent hooks</span>

`.kiro/hooks/regression.json` runs `scripts/regression-hook.mjs` after every spec task (`PostTaskExec`) and when the agent stops (`Stop`), so the regression suite reruns without being asked. `.kiro/hooks/docs-rules.json` fires when a file in `docs/` is saved and asks the agent to check it against the `docs/rules.md` checklist.

### <span style="color:#9A7B5F">4.4 Powers and custom agents</span>

GameDNA is itself a Kiro Power (`power/`): 25 skills with descriptions short enough that all 25 fit in about 2,100 tokens, so Kiro sees every skill and opens only the one a decision needs. `integration/kiro/agents/` holds ten custom agents: the Director and nine specialists, each with its own skills and owned paths. A scope check reports writes outside a packet's owned paths.

### <span style="color:#9A7B5F">4.5 Sub-agents and vibe sessions</span>

Kiro Web sessions wrote the code, the tests and the documents. Kiro sub-agents built the four benchmark games in isolated projects, one run each, and other sub-agents audited the licenses and built the website. The skill-selection evaluation (495 cases in `evaluations/skill-selection/`) and the delegation records (`evaluations/delegation/`) came from the same sessions.

### <span style="color:#9A7B5F">4.6 MCP</span>

The first version shipped an MCP server and a workbench. GameDNA 2.0 replaced them with the Power's skills and the Kit, which need no server. The demo video was rendered with Vox-Style-Motion-mcp, the entrant's MCP video server, which Kiro drove through its command line.

The diagram below shows how the Kiro features in this section fed the project.

```mermaid
flowchart TD
  SPECS["Specs: gamedna-mvp and gamedna-2"] --> SESS["Kiro sessions"]
  STEER["Five steering files"] --> SESS
  SESS --> CODE["Power, Kit, agents and four demo games"]
  HOOKS["Hooks: regression suite and docs rules"] --> CODE
  SESS --> SUB["Kiro sub-agents"]
  SUB --> BENCH["Four benchmark builds"]
  BENCH --> LAB["Website and test lab"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class SPECS,STEER,SESS,HOOKS,SUB kiro
  class CODE gd
  class BENCH,LAB game
```

## <span style="color:#B84D73">📋 5. Submission checklist</span>

Submissions close on 4 December 2026 at 2:00 PM PT.

| Item | Status | Evidence or next step |
|---|---|---|
| Public repository | Done | <https://github.com/bala2006/game-dna> |
| MIT license | Done | `LICENSE` |
| Root `.kiro` folder | Done | `.kiro/specs`, `.kiro/steering`, `.kiro/hooks` |
| Two or more applications | Done | Four games in `apps/` |
| Install documentation | Done | `docs/INSTALL.md` |
| Originality and third-party license audit | Done, with entrant confirmations open | `docs/ORIGINALITY.md` section 4. The entrant confirms the skill sources, reviews the first-party code, confirms Remotion eligibility and rechecks the rules |
| Working public game demo URLs | Done | Section 2. Live since 30 November 2026 from the `gh-pages` branch; all six pages loaded in Chromium with no errors. `.github/workflows/pages.yml` republishes the site on every push to `main` |
| Public YouTube video under 3 minutes | Entrant step | Upload the GameDNA 3.0 demo as public, then set `youtubeId` in `site/data/config.json` |
| Devpost project title and tagline | Done | Section 2 |
| Detailed project description | Done | Section 1 |
| Write-up explaining Kiro usage | Done | Section 4 |
| Select the Skeleton Crew category | Entrant step | On Devpost |
| Complete all required Devpost fields | Entrant step | Paste sections 1, 2 and 4 |
| Submit and verify the submission status | Entrant step | On Devpost, before the deadline |

The pie chart below shows the item statuses from the table above.

```mermaid
pie showData
  title Submission checklist items by status
  "Done" : 9
  "Done, with entrant confirmations open" : 1
  "Entrant step" : 4
```
