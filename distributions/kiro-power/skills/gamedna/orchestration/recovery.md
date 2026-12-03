# Recovery: when the plan meets reality

Plans change. Use these steps to recover without restarting the whole task or losing correct work.

## Context was compacted

1. Re-read `SKILL.md` at the library root and this file.
2. Re-read the packet, the contract and the project's `.gamedna/` files for the active work.
3. Check which work items finished. Read the changed files, not your memory of them.
4. Re-load only the skills the next decision needs.

## Requirements changed

1. Name the change in one sentence.
2. Re-route the task with `routing.md`. The mode may go up or down.
3. Re-check which skills and roles apply.
4. Update the contract if the change crosses a boundary. Tell every role whose packet names that contract.
5. Restart only the work items that read the changed contract or owned path. Keep the rest.

## A specialist reports a missing dependency

1. Read `dependencyRequests` in its result.
2. Add the edge to the plan and reorder the waves.
3. If the dependency is a file outside the owned scope, the Director decides who writes it. A specialist does not write it.

## Verification failed

1. Find the failing check and the smallest input that reproduces it.
2. Decide whether the cause is in the code, the contract, or the test.
3. Load only the skill or the reference that explains the failing behavior. Load a new level only when the current one cannot explain it.
4. Fix the cause. Do not weaken the test to match the code unless the test itself is wrong, and say so.
5. Re-run the failing check, then the checks that touch the same system.

## Engine or API unknown

1. Check the installed version and typings in the project.
2. Read the engine's documentation for that version.
3. If the status in `registry/engines.json` is `unknown`, say the claim is unverified.

## Giving up

Stop when a blocker needs a person: a credential, a design decision, a hardware check, or an engine version change. Report what is done, what is blocked, and what the person must do next.
