# Activation evaluation (protocol, not yet run)

Measures whether a host activates GameDNA for game requests and stays inactive for other software. Status: not run.

## Cases

Each case is a prompt, a label (`game` or `not-game`) and the context it runs in. Cover: clear game requests, ambiguous requests, existing game modifications, empty workspaces, non-game requests, requests that become game-related mid-conversation, and requests that move away from game work. Include prompts with the words camera, physics, agent, world or rendering in non-game contexts.

## Measures

Precision, recall, false activations and missed activations, per host. Record the host, its version, the date and whether the user mentioned GameDNA. Report a host as verified only when the runs were made in that host.

## Procedure

1. Install with `node scripts/install.mjs --host <host> --project <dir>` and check with `--verify`.
2. Start a fresh session for each run.
3. Record whether the root skill loaded, from the host's own activity view. Do not infer it from the answer.
