# <span style="color:#B84D73">🧬 GameDNA installation guide</span>

This guide installs GameDNA into a game project, connects it to Kiro, and runs the four demo games.

Reading key for this document:

| Symbol | Meaning |
|---|---|
| 🧰 📦 ⚡ 🕹️ 🛠️ | Section icons, defined in `docs/rules.md` section 2 |
| Flowchart | Steps and decisions, read top to bottom |

## <span style="color:#B84D73">🧰 1. Prerequisites</span>

| Tool | Version | Check |
|---|---|---|
| Node.js | 22.12 or later (LTS) | `node --version` |
| npm | 10 or later | `npm --version` |
| Git | any recent version | `git --version` |
| Kiro IDE or Kiro CLI | a release with Powers and custom agents | Kiro opens the project and lists the Powers |
| Chromium for Playwright | only for the browser tests | `npx playwright --version` |

GameDNA needs no API key, model account or cloud service beyond your normal Kiro sign-in.

## <span style="color:#B84D73">📦 2. Install into a game project</span>

The installer copies skills and agents into a game project. It writes only files that GameDNA installs, and it never overwrites a file that GameDNA did not install.

The flowchart below shows the decisions the installer makes for each file.

```mermaid
flowchart TD
  A["File to install"] --> B{"Already in the project?"}
  B -->|"No"| C["Create it and record its hash"]
  B -->|"Yes"| D{"Same content as the new version?"}
  D -->|"Yes"| E["Leave it unchanged"]
  D -->|"No"| F{"Recorded as installed by GameDNA?"}
  F -->|"No"| G["Skip it and report a conflict"]
  F -->|"Yes"| H{"Edited since installation?"}
  H -->|"No"| I["Update it"]
  H -->|"Yes"| J["Keep the edit unless --force is given"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A,B,D,F,H gd
  class C,E,G,I,J game
```

Run the installer from the GameDNA repository. Dry run first to see what would change:

```bash
npm run install:kiro -- --target ../my-game --dry-run
npm run install:kiro -- --target ../my-game
```

| Flag | Effect |
|---|---|
| `--target <project>` | Required. The game project folder. |
| `--dry-run` | Prints what would be created or updated. Writes nothing. |
| `--force` | Also updates files that you edited after installation. Files that GameDNA did not install are still never overwritten. |
| `--no-agents` | Installs the skills only. Skips `.kiro/agents/` and the steering file. |
| `--kit` | Also copies the Kit source into `src/kit/`. |
| `--json` | Prints the report as JSON. |
| `--uninstall` | Removes installed files that you did not edit. Edited and foreign files stay. |

The installer writes these files to the target:

- `.kiro/skills/`: the 25 skills, including `gamedna-director/scripts/fingerprint.mjs`.
- `.kiro/agents/`: the Director and the nine specialist agents, unless `--no-agents` is given.
- `.kiro/steering/gamedna.md`: an always-on steering file that points the main agent at the Director.
- `.kiro/gamedna-install.json`: the hash of every installed file. Uninstall and update use it.
- `src/kit/`: only with `--kit`.

If the target already holds a file that GameDNA did not install, the installer skips that file, installs everything else, and exits with code 1. It lists each skipped file. Rename or move your file, then run the installer again.

### <span style="color:#9A7B5F">2.1 Uninstall</span>

```bash
npm run install:kiro -- --target ../my-game --uninstall
```

Uninstall removes only the files that match their recorded hash. Add `--force` to remove edited files as well. Files that GameDNA did not install are never removed.

### <span style="color:#9A7B5F">2.2 Check the fingerprint</span>

After installing, run the project fingerprint from the game folder. It reports the engine, its version and the GameDNA modules it finds:

```bash
node .kiro/skills/gamedna-director/scripts/fingerprint.mjs
```

## <span style="color:#B84D73">⚡ 3. Activate GameDNA in Kiro</span>

Choose the route that matches your Kiro surface. Both routes need the installer in section 2, except the Power route, which carries skills only.

| Surface | Route | Notes |
|---|---|---|
| Kiro IDE or Kiro CLI | Select the `gamedna-director` custom agent from `.kiro/agents/` | Not yet run for GameDNA 2.0. See `docs/CAPABILITIES.md`. |
| Kiro Web | The steering file `.kiro/steering/gamedna.md` tells the main agent to use the Director skill | Kiro Web runs custom agents only as sub-agents. Start a new session after installing, because Kiro Web may not discover skills added during a session. |
| Powers panel | Import `power/` as a custom Power: **Add Custom Power**, then **Import power from a folder**, then select `power/` | The Power carries the 25 skills and the Kit source. It has no agents, so use the installer for agents. Not yet run for GameDNA 2.0. |

After activation, ask Kiro to run the GameDNA fingerprint for the project. The fingerprint script prints the engine and its version, for example `engine: three 0.170.0`.

## <span style="color:#B84D73">🕹️ 4. Run the demo games</span>

Install the root dependencies once with `npm install`, then start one game:

| Game | Dev command | Dev port | Production build |
|---|---|---|---|
| Gravity Shift | `npm run dev -w gravity-shift` | 5173 | `apps/gravity-shift/dist` |
| Neon Survivor | `npm run dev -w neon-survivor` | 5174 | `apps/neon-survivor/dist` |
| Ridgeline Racer | `npm run dev -w ridgeline-racer` | 5175 | `apps/ridgeline-racer/dist` |
| Trail Walk | `npm run dev -w trail-walk` | 5176 | `apps/trail-walk/dist` |

Gravity Shift: arrows or A and D move, Space jumps, Shift or G reverses gravity, R restarts, P pauses, V toggles reduced motion, M mutes.

Neon Survivor: arrows or WASD move, Space or J pulse-attacks, R restarts, P pauses, V toggles reduced motion, M mutes.

Each `dist/` folder is a static site. Serve it with any static file server. The production builds contain no development bridge and do not need Kiro or GameDNA.

## <span style="color:#B84D73">🛠️ 5. Troubleshooting</span>

| Symptom | Cause | Fix |
|---|---|---|
| The installer reports `not overwritten (exists, not installed by GameDNA)` | The target already has a file with that path | Rename or move your file, then run the installer again. |
| The installer exits with code 1 | At least one file was skipped as a conflict | Read the list of skipped files. Everything else was installed. |
| Kiro Web lists no GameDNA skills | Kiro Web may not discover skills added during a session | Start a new session after installing. |
| `npm install` fails with `Cannot read properties of null (reading 'edgesOut')` | An npm peer resolution bug with optional Vitest peers | Keep the repository `.npmrc`, which sets `legacy-peer-deps=true`. |
| Linux Chromium fails to start | Missing system libraries | Run `npx playwright install-deps chromium`. It needs administrator rights. |
