# GameDNA 3.0

Current version: `3.0.0`. Built by a two-person team for Kiroween 2026, Skeleton Crew. [Watch the public demo](https://youtu.be/ir2jNC5PtHk) (2:58 on YouTube) · [Explore the website](https://bala2006.github.io/game-dna/) · [Submission readiness](docs/SUBMISSION.md).

GameDNA gives your coding agent game development knowledge, reusable game code and specialist roles. Install it once. Keep using your agent as usual. When you ask for game work, the agent finds GameDNA and uses it.

GameDNA is a library of files. It has no server, no model, no API key, no external database and no background process. Your agent does all the reasoning, editing, testing and delivery with its own model and tools.

## What problem it solves

Coding agents know a lot of general programming and very little about game-specific decisions: fixed timesteps, camera behavior, vehicle handling, enemy decisions, game feel, performance budgets. GameDNA supplies those decisions as short guides, tested code and checklists, loaded only when a task needs them.

## Principles

- **Agent independent.** The library names no host. Each host gets generated files from one canonical source.
- **Engine independent.** Engine support is a status with evidence: `reference-tested`, `unknown` or another status. Nothing is claimed beyond the evidence.
- **Language independent.** The reference code is TypeScript. Target games can use another language. The guides explain how to port behavior and check it with shared fixtures.
- **Progressive loading.** The host sees one root skill. The root points to a registry. Guides load one decision at a time.
- **Dynamic delegation.** A one-line change runs without specialists. Several systems run under a director with a dependency plan.

## Supported hosts

| Host | Install | Automatic activation |
|---|---|---|
| Kiro | `--host kiro --global` or `--project` | Documented skill discovery, plus JSON custom agents |
| OpenAI Codex | `--host codex --global` or `--project` | Documented skill discovery, plus TOML custom agents |
| Claude Code | `--host claude-code --global` or `--project` | Documented skill discovery, plus Markdown subagents |
| Any tool that reads files | `--host generic --target` | Not known. Load `gamedna/SKILL.md` by hand. |

The [recorded Kiro demonstration](https://bala2006.github.io/game-dna/how-it-works.html) shows a global IDE install of 3.0.0, selective guide loading for a Gravity Flip camera question in Kiro CLI 3.8.2, and a Director-led planning-only delegation to six specialists on a temporary Apex GP copy. The two CLI examples did not edit game files. The website quotes shortened session outputs; complete raw logs and a controlled activation suite are not archived here. Automatic activation in other hosts is not live-tested. See [Verified and unverified](#verified-and-unverified).

## Supported engines

| Engine | Status | Evidence in this repository |
|---|---|---|
| Phaser 3.90.0 | `reference-tested` | Gravity Shift, Neon Survivor and Gravity Flip, with tests |
| three.js 0.170.0 | `reference-tested` | Ridgeline Racer, Trail Walk and Apex GP, with tests |
| Unity | `unknown` | Guidance only |
| Godot | `unknown` | Guidance only |
| Unreal Engine | `unknown` | Guidance only |
| Custom or no engine | `portable-reference` | Algorithm fixtures |

## Install with one prompt (recommended)

Copy this prompt into Kiro, Codex, Claude Code or your preferred coding agent. The agent identifies the host, obtains the official library, installs the root skill and supported specialist profiles, and verifies the installation using its native tools. No manual terminal commands are required when the agent has access and permissions.

```text
Install GameDNA from https://github.com/bala2006/game-dna for the coding agent I am using. Read INSTALL_FOR_AGENTS.md in the repository and carry out the setup automatically. Prefer a global installation for this host, including its supported specialist agents. If global installation is unavailable, use the supported project scope. Preserve my existing settings, verify the installation, and tell me when it is ready. Do not just give me terminal commands or create a game yet.
```

See the [agent installation instructions](INSTALL_FOR_AGENTS.md). A host may need a restart or permission approval. Global installation is preferred where supported; cloud-only or unsupported hosts may require project installation or manual skill loading.

## Manual installation (alternative)

Requires Node.js 22.12 or later. Works on Windows, macOS and Linux, without administrator rights.

```bash
node scripts/install.mjs --host kiro --global
node scripts/install.mjs --host kiro --project ./my-game
node scripts/install.mjs --host codex --global
node scripts/install.mjs --host claude-code --global
node scripts/install.mjs --host all --global
node scripts/install.mjs --host generic --target ./skills
```

Update, check and remove with the same command, using `--update`, `--verify` or `--uninstall`. The installer never overwrites a file it did not install. Full guide: [docs/INSTALLATION.md](docs/INSTALLATION.md).

## Demo games

Six playable demo games use the GameDNA foundation. Each folder has its own run steps and licence. The website plays each one in the browser.

| Game | Engine | Folder | Play on the site |
|---|---|---|---|
| Gravity Shift | Phaser 3.90.0 | `examples/gravity-shift` | `play/gravity-shift/` |
| Neon Survivor | Phaser 3.90.0 | `examples/neon-survivor` | `play/neon-survivor/` |
| Gravity Flip | Phaser 3.90.0 | `examples/gravity-flip` | `play/gravity-flip/` |
| Ridgeline Racer | three.js 0.170.0 | `examples/ridgeline-racer` | `play/ridgeline-racer/` |
| Trail Walk | three.js 0.170.0 | `examples/trail-walk` | `play/trail-walk/` |
| Apex GP | three.js 0.170.0 | `examples/apex-gp` | `play/apex-gp/` |

The play links sit under https://bala2006.github.io/game-dna/, for example https://bala2006.github.io/game-dna/play/apex-gp/.

## Architecture

```mermaid
flowchart TD
  A["library/gamedna (canonical)"] --> B["registry (generated)"]
  A --> C["distributions (generated)"]
  C --> D["Agent Skills folder"]
  C --> E["Kiro Power"]
  C --> F["Host agent files"]
  G["integrations (host adapters)"] --> F
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A,B,C gd
  class D,E,F,G game
```

The canonical library holds the root skill, the procedures, the role definitions, the skill guides, the engine records and the genre profiles. Everything else is generated from it. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Activation

```mermaid
flowchart TD
  A["Your request"] --> B["Host matches the root skill description"]
  B -->|"not game work"| C["Normal host workflow"]
  B -->|"game work"| D["Read SKILL.md"]
  D --> E["Find the engine"]
  E --> F["Query the registry"]
  F --> G["Load one guide per decision"]
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A game
  class B,C,D,E,F,G gd
```

The root skill's description states the intended triggers. Its positive examples include "Create a racing game" and "Implement enemy AI". Its negative examples include "Build an expense tracker" and "Optimize a database query". A positive camera-planning example is documented for Kiro CLI; systematic positive and negative trigger coverage in fresh sessions is not established.

## Progressive loading

```mermaid
flowchart TD
  A["Level 0: root name and description"] --> B["Level 1: SKILL.md"]
  B --> C["Level 2: registry for one category"]
  C --> D["Level 3: one skill guide"]
  D --> E["Level 4 to 6: module, source, references, only when needed"]
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  class A,B,C,D,E gd
```

The registry is generated, so the agent never reads every file to find one.

## Specialist delegation

```mermaid
flowchart TD
  A["Director plan and contracts"] --> B["Dependency order"]
  B --> C["Specialist A"]
  B --> D["Specialist B"]
  C --> E["Result: changed files, checks, risks"]
  D --> E
  E --> F["Director integrates and verifies"]
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A,B,F gd
  class C,D,E game
```

Twelve roles exist: Director, Producer and ten specialists. Each specialist has a file ownership list, so two agents do not write the same file. The Quality Engineer reviews rule, collision, save and multi-system changes.

## Reusable TypeScript code

The 32 reference modules in `library/gamedna/modules/` cover math, the core loop and events, AI, navigation, collision, vehicles, characters, cameras and shots, feedback, input, inventory, saves, world generation, rendering, combat health and audio voice limits. Each module folder has a guide, metadata and the implementation. Engine and browser code sits in adapter files beside the pure implementation. Fourteen modules also have a colocated test. The `@gamedna/kit/<name>` package paths stay the same. The starter and the scenario runner support the 2D games. The reference code is the source for ports.

## Cross-language adaptation

```mermaid
flowchart TD
  A["Reference behavior (TypeScript)"] --> B["Port checklist: axes, units, timestep, lifecycle"]
  B --> C["Target engine code"]
  C --> D["Shared fixtures"]
  D --> E["Behavior matches within tolerance"]
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A game
  class B,C,D,E gd
```

Port behavior, not syntax. The checklist is in [orchestration/integration.md](library/gamedna/orchestration/integration.md), and each engine's conventions are in its profile.

## Repository structure

| Path | Purpose |
|---|---|
| `library/gamedna/` | The canonical library: root skill, orchestration, roles, skills, engines, genres, contracts, registry |
| `integrations/` | Host adapters and the host registry |
| `distributions/` | Generated outputs for each host |
| `scripts/` | Installer, generators and validators |
| `packages/` | Starter, scenario runner, asset generators, and the Kit package paths (generated facades) |
| `templates/` | Contributor templates for skills, modules, engines, genres, roles, hosts and evaluation cases |
| `examples/` | Six demo games |
| `evaluations/` | Evaluation datasets, results and protocols |
| `docs/` | Architecture, installation, workflow and system documents |
| `site/` | Project website and test lab |

Before 3.0, the Kiro Power lived in `power/`, the Kiro agents in `integration/kiro/`, and the demos in `apps/`. See [docs/MIGRATION.md](docs/MIGRATION.md).

## Usage

After installing into a game project, ask for the work in plain words:

- "Build a 3D exploration game with a walking character and a parked car."
- "Add enemy patrols that chase the player when they see them."
- "The third-person camera clips through walls. Fix it."

GameDNA is designed to activate for requests like these, read the contract, run the work through the right roles and report what was checked. The Kiro demo documents focused guide loading and planning delegation; other host behavior remains unverified.

## Verified and unverified

Verified in this repository:

- The unit and integration suite passes in recorded CI, including the installer in temporary folders for every host layout and the flattened Kit compiled on its own.
- Python: 108 shared fixture cases passed, 0 failed, 9 skipped. C#: 24 cases passed in five ported modules. These are language-level tests, not native engine tests.
- The activation dataset is well formed (33 cases). Its checker runs no host.
- The documentation link check passes, and the catalog is generated from the registry.
- Typecheck passes.
- Skill, role, engine, registry and link validators pass. The registry and the distributions match a fresh build.
- The 495-case skill-selection dataset passes its check.
- The six demo games build. The browser end-to-end suite covers all six (Chromium).
- The documentation format check passes.
- Latest recorded main CI: [11 passing jobs](https://github.com/bala2006/game-dna/actions/runs/47383998366), including Linux Node 22/24, Windows/macOS installer checks and browser tests.

Recorded demonstrations (not a controlled benchmark):

The [recorded Kiro demonstration](https://bala2006.github.io/game-dna/how-it-works.html) shows a global IDE install of 3.0.0, selective guide loading for a Gravity Flip camera question in Kiro CLI 3.8.2, and a Director-led planning-only delegation to six specialists on a temporary Apex GP copy. The two CLI examples did not edit game files. The website quotes shortened session outputs; complete raw logs and a controlled activation suite are not archived here.

The current [demo](https://youtu.be/ir2jNC5PtHk) showcases Apex GP (three.js) and Gravity Flip (Phaser), two additional games developed with GameDNA 3.0 according to the team. The [games page](https://bala2006.github.io/game-dna/games.html) includes gameplay footage and implementation summaries. Their source is in this repository under examples/apex-gp and examples/gravity-flip, and both play on the website; the four older playable applications remain the historical examples. Do not substitute historical benchmark builds for the new games.

Not verified, and not run:

- Controlled Kiro activation/delegation coverage, live Codex or Claude Code runs, and Kiro Power runtime activation.
- New 3.0 comparative game-quality experiments and actual host-token measurements. The portability fixtures above have run; the native-engine ports have not.
- Any engine other than Phaser and three.js.

## Limitations

- Camera shake has its own module as well as feedback helpers. Mixing, music layers and voice limits beyond the voice limiter are not built. Combat covers health and damage only, not hit detection or abilities.
- Live Codex and Claude Code activation, systematic Kiro verification, live context measurements, and native Unity, Godot and Unreal runs are not done. `docs/COMPATIBILITY.md` lists each one.
- The 2.0 skill-selection results measured the 2.0 layout. Recall and combined selection were below their targets in 2.0 (see `docs/archive/PENDING_2.0.md`).
- Engine profiles for Unity, Godot and Unreal Engine are guidance only.
- The Kiro Power and the Kiro skill install both list GameDNA. Install only one.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Add a skill, a role, an engine profile or a host by following the steps in [docs/EXTENDING-GAMEDNA.md](docs/EXTENDING-GAMEDNA.md).

## Documents

[Architecture](docs/ARCHITECTURE.md) · [Installation](docs/INSTALLATION.md) · [Workflow](docs/WORKFLOW.md) · [Skill system](docs/SKILL-SYSTEM.md) · [Agent system](docs/AGENT-SYSTEM.md) · [Module system](docs/MODULE-SYSTEM.md) · [Engine portability](docs/ENGINE-PORTABILITY.md) · [Host integrations](docs/HOST-INTEGRATIONS.md) · [Context efficiency](docs/CONTEXT-EFFICIENCY.md) · [Extending](docs/EXTENDING-GAMEDNA.md) · [Migration](docs/MIGRATION.md) · [Evaluation](docs/EVALUATION.md) · [Changelog](CHANGELOG.md)

## License

MIT. See [LICENSE](LICENSE). Third-party notices are in [docs/THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md).
