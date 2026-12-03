# Activation evaluation

Measures whether a host activates GameDNA for game requests and stays inactive for other software.

Status: dataset written and checked (`check-dataset.mjs`). No host has been run. No activation result exists yet.

## Procedure, per case

1. Install with `node scripts/install.mjs --host <host> --project <dir>` (or `--global`) and confirm with `--verify`.
2. Open a fresh session in the host. Recreate the `context` of the case in the project folder or the conversation.
3. Send the `prompt` and let the host respond.
4. Record whether the root skill loaded, using the host's own activity or skill view. Do not infer it from the answer text.
5. Record the host name, version, model, date and the result, in `results/<host>-<date>.jsonl`.

## Measures

Precision and recall of activation, false activations, and missed activations, per host and per category. Report a host as verified only for runs made in that host.
