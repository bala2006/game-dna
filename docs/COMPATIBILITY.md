# <span style="color:#B84D73">🧬 Compatibility matrix</span>

This matrix states, for each host, engine and platform, what has been checked and how. Every status names its evidence. A status is "verified" only when a run in this repository produced it. Anything else is marked unverified, and the cell says why.

Reading key:

| Symbol | Meaning |
|---|---|
| 📦 | Install and file placement |
| 🧪 | Automated tests run in this repository |
| 🧱 | Engine evidence |
| 🚧 | Not verified, with the reason |

## <span style="color:#B84D73">📦 1. Hosts</span>

| Host | Locations | Installer tests | Native discovery | Custom agents | Live activation |
|---|---|---|---|---|---|
| Kiro (IDE and CLI) | Skill: `.kiro/skills/gamedna/` or `~/.kiro/skills/gamedna/`. Agents: `.kiro/agents/*.json` (project only) | Passed: files, updates, edits, uninstall, legacy manifest (temporary folders) | Documented in kiro.dev/docs/skills | JSON, documented in kiro.dev/docs/custom-agents | 🚧 Not run. No Kiro session was driven from this repository. |
| OpenAI Codex | Skill: `.agents/skills/gamedna/` or `~/.agents/skills/gamedna/`. Agents: `.codex/agents/*.toml` | Passed: placement and TOML content | Documented in developers.openai.com/codex/skills | TOML, documented in the Codex subagents page | 🚧 Not run. Codex is not available in this sandbox. |
| Claude Code | Skill: `.claude/skills/gamedna/` or `~/.claude/skills/gamedna/`. Agents: `.claude/agents/*.md` | Passed: placement and frontmatter | Documented in code.claude.com/docs/en/skills | Markdown, documented in code.claude.com/docs/en/sub-agents | 🚧 Not run. Claude Code is not available in this sandbox. |
| Generic Agent Skills folder | Any folder passed with `--target` | Passed: placement and no agent files | Not known. Load `gamedna/SKILL.md` by hand. | None | 🚧 Not applicable without a host. |
| Kiro Power | `distributions/kiro-power/` (alternative to the skill install) | Generated and checked for freshness | Powers panel | None | 🚧 Not run. Installing both the Power and the skill lists GameDNA twice. |

## <span style="color:#B84D73">🧪 2. Platforms</span>

| Platform | Node | Installer and unit tests | Browser tests | Status |
|---|---|---|---|---|
| Linux | 22.23.4 in this repository | Passed (477 unit tests in total; 26 of them in the installer file) | Passed (8 tests, Chromium) | Verified here |
| Linux | 24 | Configured in `.github/workflows/ci.yml` | Not run here | 🚧 Runs in CI on the pull request |
| Windows | Not run | Not run | Not run | 🚧 The installer uses platform-independent path handling and has a test for backslash paths, but no Windows run exists |
| macOS | Not run | Not run | Not run | 🚧 No macOS run exists |

## <span style="color:#B84D73">🧱 3. Engines</span>

| Engine | Status | Evidence | Limits |
|---|---|---|---|
| Phaser 3.90.0 | `reference-tested` | Starter tests and two example games with browser tests | 2D only; tested at 3.90.0 |
| three.js 0.170.0 | `reference-tested` | Kit tests and two example games with browser tests | Tested at 0.170.0 |
| Unity | `unknown` | None | Profile is guidance; no code or test |
| Godot | `unknown` | None | Profile is guidance; no code or test |
| Unreal Engine | `unknown` | None | Profile is guidance; no code or test |
| Generic | `portable-reference` | Fixtures run in TypeScript and Python | No engine integration |

## <span style="color:#B84D73">🧪 4. Languages for reference behavior</span>

| Language | Modules covered | Evidence |
|---|---|---|
| TypeScript | All 27 modules | Colocated and integration tests. Eleven modules also have shared fixtures, run by the TypeScript fixture runner. |
| Python 3.11 | `kit/health`, `kit/voices`, `kit/shots` | `evaluations/portability/results/python-fixtures.json`: 22 of 22 fixture cases pass |
| C#, GDScript, C++ | None | 🚧 No port exists. `dotnet` is installed here, but no C# port has been written or run. |

## <span style="color:#B84D73">🚧 5. What this matrix does not establish</span>

No claim in this matrix is a release claim for a host, an engine or a platform that is marked unverified. Before a release, the unverified rows need runs in those environments, recorded under `evaluations/`.
