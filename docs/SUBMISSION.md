# <span style="color:#B84D73">🧬 GameDNA 3.0 — Kiroween 2026 submission</span>

This is the current entry draft. It describes GameDNA 3.0.0, distinguishes historical evidence from new capabilities, and leaves entrant-only requirements open. Official rules: <https://kiroween.devpost.com/rules>. The recorded deadline is 4 December 2026, 2:00 PM Pacific time (5 December, 3:30 AM IST).

Reading key:

| Symbol | Meaning |
|---|---|
| 💡 | Project description |
| 🎃 | Submission fields |
| 📊 | Evidence |
| 🤖 | Kiro use |
| 📋 | Release checklist |

## <span style="color:#B84D73">💡 1. Project description</span>

**Inspiration.** A coding agent can write a game that compiles and still miss frame-rate independence, collision behavior or camera comfort. GameDNA gives the agent reusable game-development knowledge and behavior-tested building blocks without requiring a new model or server.

**What it does.** GameDNA 3.0 is a portable game-development library for Kiro and other coding agents. A single discoverable root skill directs the host to a generated registry of 22 domain skills, 32 TypeScript reference modules, 12 roles (Director, Producer and ten specialists), and six engine profiles. Detailed knowledge is read as needed. For compatible projects the agent can reuse the source; for other languages it can port behavior using the colocated guidance and fixtures. Host-native subagents can receive scoped tasks when supported. The library itself never runs a model.

**How to use it.** Clone the repository and run `node scripts/install.mjs --host kiro --project ./my-game` against an existing folder. Open that folder in Kiro and request game work. Global installation for IDE and CLI is also available, with specialist profiles by default. See the installation guide for the optional Kiro Power and alternative hosts. The current Kiro recording demonstrates one-prompt global IDE installation and planning-only CLI examples; controlled activation and implementation delegation verification remain open.

**Two or more applications.** Six games share the GameDNA foundation and are published on the project website: Gravity Shift, Neon Survivor, Ridgeline Racer, Trail Walk, Apex GP and Gravity Flip. They were originally developed with GameDNA 2.0 during the Kiroween 2026 competition window and build against the current 3.0 Kit. They are valid historical development evidence, not new 3.0 host-activation experiments. Apex GP and Gravity Flip were added to this repository in GameDNA 3.0 from the author's project folders. The folders had no commit history, so their development record is not in this repository, and the entrant must record the Kiro usage for both games in section 4.

The current [demo](https://youtu.be/ir2jNC5PtHk) showcases Apex GP (three.js) and Gravity Flip (Phaser), two additional games developed with GameDNA 3.0 according to the team. The [games page](https://bala2006.github.io/game-dna/games.html) includes gameplay footage and implementation summaries. Their source is in this repository under examples/apex-gp and examples/gravity-flip, and both play on the website; the four older playable applications remain the historical examples. Do not substitute historical benchmark builds for the new games.

**Challenges and learning.** The project separates deterministic behavior from engine integration, uses language-independent fixtures, and distinguishes measured results from estimates. The prior comparison exposed a frame-rate-dependent jump and camera obstruction problems; the strict camera check failed both builds. The current project preserves that evidence rather than relabeling it as a 3.0 result.

## <span style="color:#B84D73">🎃 2. Devpost fields</span>

| Field | Value |
|---|---|
| Project title | GameDNA: A Game Studio's Instincts for AI Agents |
| Team | Two developers; confirm both names and membership on Devpost |
| Tagline | Give your coding agent the instincts of a game studio. |
| Category | Skeleton Crew |
| Source | <https://github.com/bala2006/game-dna> (MIT) |
| Website | <https://bala2006.github.io/game-dna/> |
| Test lab | <https://bala2006.github.io/game-dna/lab.html> |
| Applications | <https://bala2006.github.io/game-dna/play/gravity-shift/>, <https://bala2006.github.io/game-dna/play/neon-survivor/>, <https://bala2006.github.io/game-dna/play/ridgeline-racer/>, <https://bala2006.github.io/game-dna/play/trail-walk/>, <https://bala2006.github.io/game-dna/play/apex-gp/>, <https://bala2006.github.io/game-dna/play/gravity-flip/> |
| Demo video | <https://youtu.be/ir2jNC5PtHk> (2:58 displayed on YouTube; under three minutes), also embedded on the website's home and demo pages |
| Built with | Kiro (documented historical development), TypeScript, Phaser, three.js, Vitest, Playwright, Vite, GitHub Actions and Pages |
| Project description | Section 1 |
| Kiro usage | Section 4; recorded demo examples and historical evidence; complete development contribution record remains open |

## <span style="color:#B84D73">📊 3. Evidence and limitations</span>

| Evidence | Result |
|---|---|
| Registry | 22 domain skills, 32 modules, 12 roles, six engine profiles |
| Python language fixtures | 108 passed, 0 failed, 9 skipped |
| C# language fixtures | 24 passed, 0 failed in the five ported modules |
| TypeScript and browser checks | See current GitHub Actions runs; six example games and browser suite |
| Apex GP and Gravity Flip, local run | `npm test -w apex-gp`: 16 test files, 148 tests passed. `npm test -w gravity-flip`: 7 tests passed, with all five levels verified by the solver. Both builds, the Apex GP browser test and the Phaser browser suite (three games) passed before the pull request. |
| Live 3.0 Kiro examples | Global IDE install; Kiro CLI 3.8.2 positive guide-loading example and planning-only Director delegation to six specialists, documented on the website. Raw logs and controlled suite remain open. |
| Native Unity, Godot and Unreal integration | Guidance only; not tested |
| Context efficiency | Knowledge-text estimates only; no host token telemetry |

The in-competition historical 2.0 benchmark in `evaluations/real-world/` compared two games built with Kiro alone and Kiro with GameDNA. The combined result was 10/12 versus 11/12 player checks. It is not a 3.0 benchmark.

## <span style="color:#B84D73">🤖 4. How Kiro was used</span>

The repository preserves the original Kiro-driven MVP and 2.0 specs, steering rules, regression hooks, demo specifications and benchmark records. Kiro Web sessions and native subagents are described in the historical submission and provenance records. In 3.0 the Kiro adapter generates global and project-scoped custom agents, and the skill distribution exposes one root entry point. The optional generated Power is an alternative to native skill installation.

The current Kiro documentation was rechecked on 4 December 2026: global and project custom agents are supported in IDE/CLI, and the generated Director declares the named subagent selectors. The current demonstration is now public. The [recorded Kiro demonstration](https://bala2006.github.io/game-dna/how-it-works.html) shows a global IDE install of 3.0.0, selective guide loading for a Gravity Flip camera question in Kiro CLI 3.8.2, and a Director-led planning-only delegation to six specialists on a temporary Apex GP copy. The two CLI examples did not edit game files. The website quotes shortened session outputs; complete raw logs and a controlled activation suite are not archived here. The entrant must still document the actual tools and contributions used in the 3.0 migration and the game development itself. Do not imply that a non-Kiro contribution was made with Kiro. Historical proof is preserved in the archive and Git history.

**Development funding (entrant declaration, 4 December 2026).** The entrant confirms that the Kiro Startup Grant was not used to develop GameDNA and that the Kiro credits used for GameDNA were the credits provided through Kiroween. The entrant also confirms that GameDNA 2.0 was developed during the Kiroween competition window. This is an entrant statement, not an organizer eligibility determination.

## <span style="color:#B84D73">📋 5. Submission checklist</span>

| Item | Status |
|---|---|
| Public repository, MIT license, tracked root Kiro folder | Present |
| Shared foundation and separate applications | Six examples present; historical development labeled |
| Current description and install instructions | Drafted for 3.0 |
| Public deployment | Main Pages deployment succeeded; homepage loaded and four playable example entry points are present in the deployed branch; verify all links in a clean browser |
| Live Kiro activation and delegation | Recorded positive guide-loading and planning-only delegation examples; controlled positive/negative activation, raw logs and implementation delegation remain open |
| New 3.0 demo games | Source, tests, licences and builds are in this repository under examples/apex-gp and examples/gravity-flip. The entrant still has to record the Kiro usage for them. |
| Public video URL and length | On YouTube: <https://youtu.be/ir2jNC5PtHk>, 2:58 displayed on YouTube; confirmed Public in YouTube Studio |
| Development credits | Entrant confirmed Kiroween credits only; Kiro Startup Grant not used |
| Other originality, third-party and personal eligibility requirements | Pending final entrant review; see originality record and official rules |
| Accurate 3.0 Kiro usage write-up | Demo examples documented; complete entrant contribution record pending |
| Social Blitz | [LinkedIn post](https://www.linkedin.com/posts/bala-chandra-sekhar-reddy-moole_kiroweenhackathon26-gamedna-kiro-share-7534669969201209344-cU_l/) exists; confirm Anyone visibility and saved Devpost URL |
| Devpost category, required fields, student eligibility if applicable | Entrant step |
| Final submission status | Entrant step before deadline |

Do not mark a pending item complete without evidence. Historical documents are preserved under the archive; only this current draft should be used for submission.
