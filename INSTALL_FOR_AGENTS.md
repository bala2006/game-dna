# Install GameDNA through your coding agent

Paste the following prompt into your coding agent. It is a request to perform the installation, not a shell command.

```text
Install GameDNA from https://github.com/bala2006/game-dna for the coding agent I am using. Read INSTALL_FOR_AGENTS.md in the repository and carry out the setup automatically. Prefer a global installation for this host, including its supported specialist agents. If global installation is unavailable, use the supported project scope. Preserve my existing settings, verify the installation, and tell me when it is ready. Do not just give me terminal commands or create a game yet.
```

## Instructions for the installing agent

You are being asked to install GameDNA, not to build a game. Use your native tools and the user's existing permissions. Complete the following procedure in the user's actual development environment, not a disconnected cloud sandbox whose files the user's agent cannot see.

1. Identify the active host and surface (Kiro IDE/CLI/Web, Codex, Claude Code, another Agent Skills host, or a file-reading agent). Use explicit host context first. A folder existing on disk does not establish which agent is currently running. Do not install to every detected host. Ask only if the host or installation destination cannot be determined safely.
2. Identify whether the current host supports persistent user/global installation, native skills and custom agents. Prefer global installation on local IDE/CLI hosts; use project scope when the host requires it (including Kiro Web). Respect an explicit user preference for project scope. If a cloud workspace cannot write to the user's local machine, explain the boundary and use project scope only when it will actually be visible to that host.
3. Obtain the official repository from https://github.com/bala2006/game-dna.git using Git or a trusted GitHub archive. Use a temporary directory or a dedicated GameDNA source directory outside the user's game project. Never overwrite or reset an existing checkout with local changes. Record the resolved revision. Inspect the installer and this guide before executing anything. Do not pipe remote shell scripts into a shell.
4. Check Node.js (22.12 or newer) and the presence of the committed distribution. The installer is dependency-free; no npm install, API key, new model, MCP server or administrator rights are normally needed. If Node is missing, use an already available compatible runtime or a native import supported by the host. Ask permission before installing a system prerequisite. If native import is available, import the generated skill folder (not the canonical source tree) and register generated host agent files only through supported mechanisms. Preserve existing user files; never substitute an unreviewed copy operation for conflict-aware installation.
5. Run the official installer for the selected host from the repository checkout. Use the same scope and host for every command. First inspect the dry-run result; then run the actual install or update. Example for Kiro IDE/CLI:

   ```bash
   node scripts/install.mjs --host kiro --global --dry-run --json
   node scripts/install.mjs --host kiro --global --json
   node scripts/install.mjs --host kiro --global --verify --json
   ```

   Replace `kiro` with `codex` or `claude-code` as appropriate. For project scope replace `--global` with `--project "<absolute-existing-workspace-path>"`. Kiro Web uses project agents. The default installer includes supported named specialist agents; do not pass `--no-agents` unless requested or necessary. Do not pass `--kit` unless the user asks to copy game source into a project. For an existing installation, use the same command with `--update` and retain local edits. Never use `--force` or overwrite conflicts without explicit authorization.

6. For another Agent Skills-compatible host, check its current official documentation for its skill discovery folder and native import mechanism. Use `node scripts/install.mjs --host generic --target "<supported-skill-parent-directory>"` with dry-run, install, and verify, or the host's supported import flow. The generic installer installs one root skill and portable role files, not undocumented custom-agent formats. Use host-native subagents with bounded GameDNA role files when available. For file-reading-only hosts, place the generated folder in a user-approved persistent directory and explain the manual root-skill fallback. Do not claim automatic discovery when unsupported.
7. Inspect the exit status and verification output. Check the installed root `SKILL.md`, registry and supported specialist files. Confirm that only the root is discoverable and that detailed guides remain on-demand. For Kiro, avoid installing the native skill and Power simultaneously; if a Power is already present, do not silently remove it. Resolve or report duplicates and conflicts. Verify the actual installed version and paths. A successful file check is not proof of live activation.
8. Do not alter unrelated settings, add always-on instructions, weaken permission policies, install extra plugins, or start creating a game. If the host requires refreshing or restarting to discover new skills, tell the user exactly that. If shell, network, write permissions or a native import are unavailable, report the specific blocker rather than inventing success.
9. Return a short result: host, scope, installed version, root skill location, whether specialist profiles were installed, verification status, and any required restart or remaining limitation. If possible, confirm discovery using the host's skill list without launching a game task. Say that subsequent game requests should load GameDNA automatically only when supported, and distinguish untested live activation from verified file installation.

## After installation

Ask for game development normally, for example: "Create a 3D racing game." The host should discover the root skill and load relevant guides on demand; unrelated app tasks should not load GameDNA. Live activation remains an explicit verification requirement. See [installation details](docs/INSTALLATION.md) and [compatibility](docs/COMPATIBILITY.md).

## Update or uninstall

Ask the agent to update or uninstall GameDNA for the current host and scope. It should use the official installer's manifest-based `--update` or `--uninstall` command, preserve edited and unrelated files, and report the outcome.
