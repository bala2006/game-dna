# <span style="color:#B84D73">🧬 Compatibility matrix</span>

This matrix states, for each host, engine and platform, what has been checked and how. Every status names its evidence. A status is "verified" only when a run in this repository produced it. Recorded external demonstrations are labeled separately. Anything else is marked unverified, and the cell says why.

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
| Kiro (IDE and CLI) | Skill: `.kiro/skills/gamedna/` or `~/.kiro/skills/gamedna/`. Agents: `.kiro/agents/*.json` or `~/.kiro/agents/*.json` (IDE/CLI) | Passed: files, updates, edits, uninstall, legacy manifest (temporary folders) | Documented in kiro.dev/docs/skills | JSON, documented in kiro.dev/docs/custom-agents | Recorded IDE installation and Kiro CLI 3.8.2 guide-loading and planning-only delegation examples: [demo evidence](https://bala2006.github.io/game-dna/how-it-works.html). Controlled suite and raw logs pending. |
| OpenAI Codex | Skill: `.agents/skills/gamedna/` or `~/.agents/skills/gamedna/`. Agents: `.codex/agents/*.toml` | Passed: placement and TOML content | Documented in developers.openai.com/codex/skills | TOML, documented in the Codex subagents page | 🚧 Not run. Codex is not available in this sandbox. |
| Claude Code | Skill: `.claude/skills/gamedna/` or `~/.claude/skills/gamedna/`. Agents: `.claude/agents/*.md` | Passed: placement and frontmatter | Documented in code.claude.com/docs/en/skills | Markdown, documented in code.claude.com/docs/en/sub-agents | 🚧 Not run. Claude Code is not available in this sandbox. |
| Generic Agent Skills folder | Any folder passed with `--target` | Passed: placement and no agent files | Not known. Load `gamedna/SKILL.md` by hand. | None | 🚧 Not applicable without a host. |
| Kiro Power | `distributions/kiro-power/` (alternative to the skill install) | Generated and checked for freshness | Powers panel | None | 🚧 Not run. Installing both the Power and the skill lists GameDNA twice. |

## <span style="color:#B84D73">🧪 2. Platforms</span>

| Platform | Node | Installer and unit tests | Browser tests | Status |
|---|---|---|---|---|
| Linux | 22.23.4 in this repository | Passed (recorded unit suite, including installer tests) | Passed (8 tests, Chromium) | Verified here |
| Linux | 24 | Passed in latest main CI | Browser suite runs separately on Node 22 | Verified unit/installer checks |
| Windows | 22 | Passed installer smoke tests | Not run | Verified installer smoke tests only |
| macOS | 22 | Passed installer smoke tests | Not run | Verified installer smoke tests only |

Recorded run: [main CI, 11 jobs passed](https://github.com/bala2006/game-dna/actions/runs/47383998366).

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
| TypeScript | All 32 modules | Colocated and integration tests. All 32 modules also have shared fixtures, run by the TypeScript fixture runner. |
| Python 3.11 | 28 of 32 modules with fixture coverage | `evaluations/portability/results/python-fixtures.json`: 108 passed, 0 failed, 9 skipped |
| C# (.NET 9) | Five modules: random, steering, events, pool and input helpers | `evaluations/portability/results/csharp-fixtures.json`: 24 passed, 0 failed; other modules not ported |
| GDScript, C++ | None | 🚧 No port or native engine run |

## <span style="color:#B84D73">🚧 5. What this matrix does not establish</span>

No claim in this matrix is a release claim for a host, an engine or a platform that is marked unverified. Before a release, the unverified rows need runs in those environments, recorded under `evaluations/`.
