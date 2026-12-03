# Module: kit/behavior

## What it does
Behavior trees and utility scoring for agents. Build a tree once from the node factories (`sequence`, `selector`, `parallel`, `inverter`, `succeeder`, `repeat`, `cooldown`, `condition`, `action`) and share it. Each agent keeps its own run (`createBtRun`) with a blackboard, a tick counter and node memory. `chooseByUtility` picks the best option from scored considerations with response curves.

## When to use
- Enemy decisions with several goals, where priorities and cooldowns matter.

## When not to use
- A flow with three or four states. Use `kit/fsm`.

## Public interface
`createBtRun(blackboard)` and `tickTree(tree, run)` return a status (`success`, `failure` or `running`). Utility: `scoreOption`, `chooseByUtility`, and the `curves` helpers.

## Algorithm and invariants
- A sequence or selector resumes at the child that returned `running` last tick.
- Cooldowns count the agent's own ticks, not the clock.
- Nothing reads the clock or `Math.random`. The same blackboard and tick sequence give the same statuses.

## Reuse and customization
Keep leaves small and pure in the blackboard. Put randomness in the blackboard as a seeded value.

## Porting notes
Port the status rules exactly. `parallel` needs an explicit policy for `all` and `any`; the 2.0 notes record this as an open design choice.

## Failure cases
- A `parallel` node that restarts one-shot children when a settled child runs again.
- A utility curve outside [0, 1] makes scores incomparable. Clamp at the curve.

## Acceptance criteria
- The same blackboard and tick sequence gives the same statuses over a seeded run.

## Related
Skills: `enemy-ai`, `game-mechanics`. Modules: `kit/fsm`, `kit/steering`, `kit/nav`, `kit/random`.
