# Context management: load knowledge in levels

Every token in an agent's context competes with the code and the task. Load knowledge in the smallest level that answers the current decision.

## Levels

| Level | What loads | When |
|---|---|---|
| 0 | Discovery metadata: the name and description of the root skill | Always, by the host |
| 1 | `SKILL.md` at the library root | When GameDNA activates |
| 2 | Registry entries for one category, or a query result | When choosing skills or roles |
| 3 | One skill guide, `skills/<category>/<skill>/SKILL.md` | When a decision in that area arises |
| 4 | A module's guide and metadata in `modules/` or a reusable implementation's README | When reusing or porting that module |
| 5 | Module source, tests, fixtures, the engine profile and the engine references | When writing or porting code |
| 6 | Anything else: a new dependency, an error, an unfamiliar API, a cross-system problem | Only when the current level cannot answer |

## Rules

- Load a skill when its decision arises, not in advance.
- Do not read every file in a category. Read the registry entry first, then the one guide you need.
- Load one engine profile: the target engine. Do not read the other engines' profiles.
- Load one genre profile, and only when the user's game matches that genre.
- Keep a list of resources already loaded in this task. Do not reread them unless their content may have changed.
- Load module source only to reuse or port it. Do not paste a whole implementation into a planning context.
- Keep task-specific knowledge in the task and project-specific facts in the project's own files, such as `.gamedna/contract.md`.
- Re-evaluate which skills apply when the task scope changes.

## Compaction and resumption

When the host compacts context:

1. Re-read this root skill's index and `orchestration/recovery.md`.
2. Re-read the packet and the contract files for the active work.
3. Re-load only the skills that the next decision needs.

Do not assume an earlier skill read is still in context. Check the host's loaded-resource state when the host exposes it.

## Budgets

The root skill and the registry entries are small by design. Keep each skill guide focused on one area, with its own reference files for detail. Do not add a token limit that drops information the agent needs for correctness. Measure context use with the evaluation in `evaluations/context-efficiency/` before tightening any budget.
