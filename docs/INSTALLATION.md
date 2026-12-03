# <span style="color:#B84D73">🧬 Installing GameDNA</span>

GameDNA installs as files. It needs no account, no API key, no server and no background process. The installer is one Node.js script that works on Windows, macOS and Linux, and needs no administrator rights.

**Recommended: install through your agent.** Copy the [one-prompt setup instructions](../INSTALL_FOR_AGENTS.md) into your coding agent. It should identify the host, choose the supported scope, download the official library, run the installer and verify the result. No manual terminal steps are needed when its permissions allow. The commands below are the manual alternative.

Reading key:

| Symbol | Meaning |
|---|---|
| 🧰 | Prerequisites |
| 📦 | Install and update commands |
| 🛠 | Troubleshooting |
| 🧪 | What was verified |

## <span style="color:#B84D73">🧰 1. Prerequisites</span>

- Node.js 22.12 or later. Run `node --version` to check.
- A clone of this repository, or a released distribution folder.
- Your coding agent: Kiro, OpenAI Codex, Claude Code, or any tool that reads local files.

## <span style="color:#B84D73">📦 2. Install commands</span>

Run these from the repository root. The examples use `./my-game` as a project folder.

| Goal | PowerShell and macOS/Linux command |
|---|---|
| Kiro, global skill and agents | `node scripts/install.mjs --host kiro --global` |
| Kiro, in one project | `node scripts/install.mjs --host kiro --project ./my-game` |
| Codex, for the user | `node scripts/install.mjs --host codex --global` |
| Claude Code, for the user | `node scripts/install.mjs --host claude-code --global` |
| All user-level hosts | `node scripts/install.mjs --host all --global` |
| Any host with local files | `node scripts/install.mjs --host generic --target ./skills` |
| Codex, in one project | `node scripts/install.mjs --host codex --project ./my-game` |
| Preview without writing | add `--dry-run` to any command |

The commands are the same on every system. Only the path separators in your shell differ, and the installer accepts both.

The 2.0 command still works: `npm run install:kiro -- --target ../my-game`. It runs the Kiro install.

## <span style="color:#B84D73">📦 3. Where files go</span>

| Host | Skill folder | Agent files | Scope |
|---|---|---|---|
| Kiro | `.kiro/skills/gamedna/` | `.kiro/agents/*.json` | Project or user (IDE/CLI; Web uses project files) |
| Codex | `.agents/skills/gamedna/` | `.codex/agents/*.toml` | Project or user |
| Claude Code | `.claude/skills/gamedna/` | `.claude/agents/*.md` | Project or user |
| Generic | `<target>/gamedna/` | None | Any folder |

Kiro IDE and CLI support global custom agents in `~/.kiro/agents/` as well as global skills. The installer registers all 12 roles in either scope by default; use `--no-agents` to install the skill alone. Kiro Web uses project agents. The Director exposes only the named GameDNA subagent selectors, and the generated roles reference the root skill by name. Live activation and delegation remain unverified. Do not install both the Power and the skill.

For user-level installs the base folder is your home folder. Use `--home <dir>` to choose another base.

Each install also writes `.gamedna/install-<host>.json` in its base. That manifest lists every file GameDNA owns, with its hash. The installer uses it to update, check and remove files safely.

## <span style="color:#B84D73">📦 4. Update, check and remove</span>

```bash
node scripts/install.mjs --host kiro --project ./my-game --update
node scripts/install.mjs --host kiro --project ./my-game --status
node scripts/install.mjs --host kiro --project ./my-game --verify
node scripts/install.mjs --host kiro --project ./my-game --uninstall
```

`--update` is the same as installing again. It is safe to repeat. `--verify` exits with 1 when an owned file is missing or was edited. `--uninstall` removes files that are unchanged and keeps the ones you edited.

Add `--json` to any command for machine-readable output.

## <span style="color:#B84D73">📦 5. Safety rules</span>

- The installer never overwrites a file that GameDNA did not install. It reports a conflict and exits with 1.
- A file GameDNA installed and you edited is kept on update. `--force` replaces it.
- Paths must stay inside the install folder. Absolute paths and `..` segments are refused.
- It never writes through a symbolic link.
- It changes no other host setting, and it does not disable any host safety control.

## <span style="color:#B84D73">🛠️ 6. Troubleshooting</span>

| Symptom | Cause and fix |
|---|---|
| `choose a host with --host` | Name the host. The installer does not guess. |
| `choose exactly one of --global or --project` | Pick one scope. |
| `distributions/agent-skill/gamedna is missing` | Run `npm run build:distributions` from the repository. |
| `not overwritten (exists and GameDNA did not install it)` | A file with that name already exists. Move or rename it, then install again. |
| `refusing to write through a symbolic link` | A folder in the install path is a link. Replace it with a real folder. |
| Kiro does not activate GameDNA | Check the folder with `--verify`. Then ask in a game request, or read `.kiro/skills/gamedna/SKILL.md` yourself. |
| Kiro lists GameDNA twice | You installed both the skill and the Kiro Power. Remove one. |

## <span style="color:#B84D73">🧪 7. What was verified</span>

Verified in this repository by automated tests: the installer's file placement, conflict handling, edits, removal, legacy manifest migration, path safety, symbolic link refusal, and every host layout, each in a temporary folder.

Not verified: a live Kiro, Codex or Claude Code session that activates the installed skill. Run `--verify`, then ask a game question in each host and record the result. The verification steps are in `docs/EVALUATION.md`.
