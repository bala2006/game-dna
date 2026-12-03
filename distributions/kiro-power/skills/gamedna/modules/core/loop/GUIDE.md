# Module: kit/loop

## What it does
`FixedStepClock` turns elapsed milliseconds into a whole number of fixed simulation ticks. `advance(deltaMs)` returns the ticks to run, and `alpha` gives the fraction of the next tick for interpolation. `runFixedStep({ hz, maxStepsPerFrame, tick, render })` drives a frame: it runs `tick` for each due step and calls `render(alpha, dt)`. Browser helpers report page visibility (`onPageHidden`), wait for the first user gesture (`onFirstGesture`) for audio unlock, and expose a development hook (`exposeDevHook`).

## When to use
- Any game whose rules must not depend on frame rate. Use it with `fixed-step-simulation`.

## When not to use
- A game with no simulation state, such as a static viewer.

## Public interface
`new FixedStepClock(hz)`, `advance(deltaMs)`, `alpha`. `runFixedStep({ hz = 60, maxStepsPerFrame = 5, tick, render })`. The browser helpers are separate and optional.

## Algorithm and invariants
- At most `maxStepsPerFrame` ticks run per frame. The time beyond that cap is dropped, so a slow frame does not start an endless catch-up.
- `render` receives `alpha` in [0, 1) and the frame time, capped at 0.1 s.
- Rules receive the tick, not the wall-clock time.

## Reuse and customization
Keep the step function pure. Set `hz` from the contract's simulation section.

## Porting notes
The browser hooks are the only DOM-dependent part. In another engine, use its frame callback and keep the accumulator rule.

## Failure cases
- A frame longer than `maxStepsPerFrame` ticks skips simulated time. Show the cap in the performance budget and test a slow frame.
- Rendering from the raw frame time instead of `alpha` produces visible stutter at rates that do not divide the tick rate.

## Acceptance criteria
- A jump reaches the same height at 30, 60 and 144 frames per second when measured in ticks (verify in the game's scenario test).

## Related
Skills: `fixed-step-simulation`, `performance-budgets`. Module: `kit/budget`.
