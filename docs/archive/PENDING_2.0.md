# GameDNA 2.0: open work

This file lists the work that is still open after branch `chore/gamedna-2-finish`. Delete it when the owner accepts or completes every item below.

The branch completes the documentation and the Part 2 follow-ups that could be checked in this environment. Each follow-up was reproduced before it was fixed. Items that could not be reproduced, or that need a design choice, are listed under "Deferred".

## Open: blocks the ready-for-review mark

### 1.2 Benchmark configuration 2

Not run. The plan needs a new Kiro session. It also copies 80 third-party skills into the workspace `.kiro/skills/`, which conflicts with `.kiro/steering/clean-slate.md`. That rule forbids copying existing skills into this repository.

Owner decision: run the benchmark in a separate workspace outside this repository, or drop configuration 2.

### 1.3 Blind game-quality review

Not run. The four builds were in sandbox paths that this session cannot reach. Rebuilding them needs the protocol in `evaluations/development-quality/README.md` and a reviewer who did not build any of them.

Owner decision: schedule the review, or accept the current model-judged scores as the only quality evidence.

### Open decision: trial game source

The PDF asks for evidence that GameDNA supports a new game. The Lantern Keeper trial is outside this repository.

Owner decision: keep only the summary in `evaluations/delegation/README.md`, or archive the trial source as evidence. A fifth demo app would conflict with the PDF's instruction to improve the existing demos.

## Deferred: Part 2 follow-ups

- Behavior-tree `parallel`: rerunning a settled child restarts one-shot children, and the `all` and `any` policies need different rules. A guard node needs a design decision.
- HUD shake in the Phaser games: needs a separate HUD camera in each scene.
- HUD minimum font size in the Phaser games: needs live display-scale handling and a check on a phone. A helper was written and removed because no game used it.
- `packages/kit/tools/single-file.mjs`: the Phaser loader builds asset paths at runtime, so those files are not inlined.
- `createPathIndex` `cell` option: accepted and ignored. Remove it together with its two callers in `apps/ridgeline-racer` and `apps/trail-walk`.
- Helpers not built: perception, attack tokens, wave budgets, suspension, an audio mixer with a voice limit, a texture-memory estimator and a 2D camera helper. GameDNA 2.0 Requirement 4.1 does not list them, and no game needs them yet.
- Terrain streaming and level of detail: not built.

## Not run: Part 3 evaluation follow-ups

- Judge each held-out batch at least three times and report the spread. The pstack model policy allows Claude models only, so use a second Claude model.
- On Kiro IDE and CLI, check whether `skill://` resources narrow discovery, as they did not on Kiro Web.
- Measure token consumption per agent where a Kiro surface exposes it.
- Analyze the scoped-discovery misses. Recall is 0.964 and combined selection is 0.833, against targets of 0.97 and 0.90. Module recall is 0.845, against 0.940 with global discovery. Improve descriptions only against the development split.
- Record more observed native runs, where the skills actually opened during real tasks.

## Completed in this branch

- Documentation: README, install guide, capability catalog, originality record, dependency inventory, third-party notices, superseded notes on the 1.x PRD and specs.
- Steering, app steering and app task lists, the PR template and the Power reference for the single-file tool.
- Part 2 follow-ups: controller options, path index, height field, scatter shortfall, ground-aware gait, time-based cooldown, shadow snapping, tick rate, interpolation alpha, pointer and gamepad input, touch audio unlock, Ridgeline audio resume and reduced motion, Gravity Shift squash, and the single-file packer for literal URLs.
