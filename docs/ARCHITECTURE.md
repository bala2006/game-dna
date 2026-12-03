# <span style="color:#B84D73">🧬 GameDNA 3.0 architecture</span>

GameDNA 3.0 is a portable library of game development knowledge, roles and reference code. A coding agent loads it. GameDNA never runs a model, a server or a background process. It has one canonical source, and every host distribution is generated from that source.

Reading key:

| Symbol | Meaning |
|---|---|
| 🧱 | Layout and components |
| 🧠 | Discovery and loading |
| 👥 | Specialist roles |
| 🏭 | Reusable code |
| 📐 | Contracts |
| 🚧 | Limits and unverified claims |

## <span style="color:#B84D73">🧱 1. Layers</span>

The canonical library lives in `library/gamedna/`. Everything else either feeds it, reads it, or is generated from it.

```mermaid
flowchart TD
  A["library/gamedna (canonical)"] --> B["registry (generated)"]
  A --> C["distributions (generated)"]
  C --> D["Agent Skills folder"]
  C --> E["Kiro Power"]
  C --> F["Host agent files"]
  G["integrations (host adapters)"] --> F
  H["packages (Kit, starter, core, assets)"] --> A
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A,B,C gd
  class D,E,F kiro
  class G,H game
```

| Path | Role |
|---|---|
| `library/gamedna/SKILL.md` | The single root skill. It is the only discovery entry point. |
| `library/gamedna/library.json` | The manifest: categories, roles, engines, module categories, distribution rules. |
| `library/gamedna/orchestration/` | How to route, delegate, plan, load knowledge, integrate, verify and recover. |
| `library/gamedna/skills/<category>/<skill>/` | Skill guides, grouped in 12 categories, with their reference files. |
| `library/gamedna/agents/` | Twelve host-neutral role definitions. |
| `library/gamedna/engines/<engine>/` | Engine records (`engine.json`) and profiles (`profile.md`). |
| `library/gamedna/genres/` | Genre profiles. |
| `library/gamedna/contracts/` | Game Contracts: the shared facts every system reads. |
| `library/gamedna/registry/` | Generated JSON that lets an agent find skills, roles, modules and engines. |
| `library/gamedna/schemas/` | JSON Schemas for the manifest, engine records, role frontmatter and registry entries. |
| `library/gamedna/scripts/` | Optional tools that ship with the library: fingerprinting, scope checks, registry queries. |
| `integrations/` | One adapter per host, plus the host registry. |
| `distributions/` | Generated output: the portable skill folder, the Kiro Power, and host agent files. |
| `scripts/` | Repository tools: registry and distribution builds, validators, the installer. |
| `packages/` | The reference TypeScript code: the Kit, the starter, the scenario runner and the asset generators. |
| `examples/` | Four demo games that test the reference code. |

## <span style="color:#B84D73">🧠 2. How a request reaches the right knowledge</span>

The host decides whether GameDNA activates, using the description in `SKILL.md`. After activation, the agent follows the library's own procedure. It loads the root skill, reads the registry for one category or one query, then opens only the guides a decision needs.

```mermaid
flowchart TD
  A["User request"] --> B["Host matches the root skill description"]
  B --> C{"Game work?"}
  C -->|"No"| D["Normal host workflow"]
  C -->|"Yes"| E["Read SKILL.md at the library root"]
  E --> F["Find the engine (engine-detection)"]
  F --> G["Query the registry for one category"]
  G --> H["Load one skill guide per decision"]
  H --> I{"Delegate?"}
  I -->|"No"| J["Build and verify directly"]
  I -->|"Yes"| K["Specialist role with a packet"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A game
  class B kiro
  class C,D,E,F,G,H,I,J,K gd
```

Activation depends on the host. Some hosts discover skills natively. Others need the user or the agent to open `SKILL.md`. The root skill's fallbacks are in `library/gamedna/SKILL.md`.

## <span style="color:#B84D73">👥 3. Roles</span>

Twelve roles are defined once, in `library/gamedna/agents/`. The Director plans and integrates. The Producer plans a schedule for large projects. Ten specialists own systems: gameplay, simulation, world, graphics, animation, interaction, experience, audio, performance and quality. Each role file lists the skills it may load and the module categories it uses. Each host gets its own agent file, generated from that role file.

Delegation is adaptive. A one-line change runs without delegation. A single system runs with one specialist. Several systems run under the Director, with a dependency-ordered plan (see `orchestration/routing.md` and `orchestration/dependency-planning.md`).

## <span style="color:#B84D73">🏭 4. Reusable code</span>

The reusable TypeScript code is in `library/gamedna/modules/`. It has 32 modules. Each module folder holds its guide, its metadata, its implementation and, where it has one, its test file. A module may also hold adapter files for the engine or the browser (`character/rig.ts`, `input/device.ts`, `loop/browser.ts`). `packages/kit/src/` contains one generated facade per module, which re-exports the implementation and its adapters, so `@gamedna/kit/<name>` paths keep working.

The registry lists each module with its runtime, its engine, its dependencies, its adapters and its tests. Most modules are pure logic. Six modules build three.js objects. The pure implementation of each module may not import three.js unless its runtime is three.js; the validator enforces this.

## <span style="color:#B84D73">📐 5. Contracts</span>

A game's shared facts live in `.gamedna/contract.md` and, when several roles write code, a typed contract file. The contract covers units, axes, the timestep, the update order, state owners, action names, budgets and event names. Only the Director changes a contract. The format is documented in `library/gamedna/contracts/game-contracts.md`.

## <span style="color:#B84D73">🧱 6. Generation and checks</span>

Four generators and their checks keep the repository consistent.

| Command | What it does | Check |
|---|---|---|
| `npm run build:registry` | Writes `library/gamedna/registry/` from skill, role, engine and Kit metadata | `npm run check:registry` |
| `npm run build:distributions` | Writes `distributions/` from the library and the adapters | `npm run check:distributions` |
| `npm run check:library` | Validates structure, roles, host neutrality, links, cycles and engine records | Part of `npm run check:knowledge` |
| `npm run check:knowledge` | Validates skill content and compiles the code samples | Runs on every pull request |

Host neutrality is enforced. The canonical library may not name a host's paths, tool formats or product names. Only the adapters and the distributions do.

## <span style="color:#B84D73">🚧 7. Limits</span>

- Camera shake has its own module as well as feedback helpers. Mixing, music layers and combat beyond health and damage are not built.
- Unity, Godot and Unreal Engine have profiles only. Their status is `unknown`, because no GameDNA code or tests exist for them.
- Live activation in Kiro, Codex and Claude Code has not been run. The installer tests check the file layout in temporary folders. They do not prove the hosts discover the files.
- The evaluation for activation, context use and portability is defined but not yet run. See `docs/EVALUATION.md`.
