# Module: kit/budget

## What it does
Frame budgets, in milliseconds. `createFrameSampler(capacity)` keeps a rolling window of samples and reports `stats()` (count, mean, p50, p95, p99, min, max). Quantiles use the nearest-rank method, so each one is a real sample. `createQualityGovernor` steps quality levels down after a run of over-budget windows and back up after a run of under-budget ones. `measure(fn, now)` times a function with an injected clock. `frameBudgetMs(perf)` derives the budget from the contract's `targetFps`.

## When to use
- A game that must hold a frame time on a target device and needs measured evidence before it lowers quality.

## When not to use
- A one-off benchmark. Use a profiler for that.

## Public interface
`createFrameSampler(capacity)` with `push(ms)`, `quantile(q)`, `mean()` and `stats()`. `createQualityGovernor({ levels, ... })`. Its options include `hysteresis` (default 0.2: a window is under budget only below `target * (1 - hysteresis)`), the run lengths before a step down (default 3 windows) and up (default 6), and the window size in frames (default 30).

## Algorithm and invariants
- Sampling allocates nothing once the window is full.
- Non-finite samples are ignored.
- Windows between the two thresholds change nothing. This is what stops quality from flickering.

## Reuse and customization
Take the target from the contract's performance section. Report the final quality level with each result.

## Porting notes
Replace the clock with the engine's timer. Keep the rule that reports quantiles of real samples, not averages alone.

## Failure cases
- A governor with no hysteresis band oscillates between two levels.
- An empty sampler reports zeros. Do not read zeros as a fast frame.

## Acceptance criteria
- With a steady over-budget input, the governor reaches the lowest level and stays there.

## Related
Skills: `performance-budgets`, `game-verification`. Module: `kit/loop`.
