# Activation dataset

`cases.jsonl` holds prompts with the expected activation decision. Each line has `id`, `category`, `prompt`, `expect` (`activate` or `stay-inactive`), and an optional `context` describing the workspace or the prior conversation.

The dataset checks the labels are well formed. It does not run any host. Running a case means opening a fresh session in a host with GameDNA installed, sending the prompt, and recording whether the root skill loaded. See `evaluations/activation/README.md` for the procedure.
