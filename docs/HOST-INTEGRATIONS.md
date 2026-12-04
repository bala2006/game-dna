# <span style="color:#B84D73">🧬 Host integrations</span>

A host is a coding agent that GameDNA installs into. Each host has one adapter in `integrations/<host>/adapter.mjs`. The adapter states where files go, what format agents use, what the host discovers on its own, and what is not verified. The canonical library does not depend on any host. Only `integrations/`, the installer and the distribution script refer to hosts.

Reading key:

| Symbol | Meaning |
|---|---|
| 🧱 | Adapters and layout |
| 📦 | Install commands |
| 🚧 | What is not verified |

## <span style="color:#B84D73">🧱 1. Adapters</span>

| Host | Skill location | Agent location and format | Native discovery |
|---|---|---|---|
| Kiro | `.kiro/skills/gamedna/` (project); `~/.kiro/skills/gamedna/` (user) | `.kiro/agents/*.json` (project); `~/.kiro/agents/*.json` (user) | Documented: skills load when the request matches the description |
| Codex | `.agents/skills/gamedna/` (repository); `~/.agents/skills/gamedna/` (user) | `.codex/agents/*.toml` (project), `~/.codex/agents/*.toml` (user) | Documented: scans `.agents/skills` up to the repository root |
| Claude Code | `.claude/skills/gamedna/` (project); `~/.claude/skills/gamedna/` (user) | `.claude/agents/*.md` (project), `~/.claude/agents/*.md` (user) | Documented: loads personal and project skills |
| Generic | Any folder you choose | None | Unknown. Load `SKILL.md` by hand when needed. |

The locations come from each host's documentation, checked when the adapters were written. Hosts change, so check the adapter before a release.

## <span style="color:#B84D73">📦 2. Adding a host</span>

Create `integrations/<host>/adapter.mjs` with the same shape as the existing adapters. Add it to `integrations/index.mjs`. Add a case to the installer test. Nothing in `library/gamedna/` changes.

## <span style="color:#B84D73">🚧 3. Not verified</span>

- The installer tests only check files on disk. The public [Kiro demonstration](https://bala2006.github.io/game-dna/how-it-works.html) separately documents global IDE installation, positive CLI guide loading and planning-only Director delegation. Controlled host evaluation and live Codex/Claude Code runs remain open.
- The Kiro Power is an alternative to the skill install. Installing both lists GameDNA twice. Kiro's documentation says a workspace skill overrides a global one with the same name, which avoids the double listing only inside one scope.
- Kiro IDE and CLI document global and project custom agents; Web uses project agents. Both installer scopes register roles unless `--no-agents` is used. See <https://kiro.dev/docs/custom-agents/> and <https://kiro.dev/docs/custom-agents/configuration-reference/>. Controlled live tests remain pending; the recorded Kiro examples are linked above.
