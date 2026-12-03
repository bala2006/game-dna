# Verification: prove the work, and report what stayed unproven

A build that compiles is not evidence that a mechanic works. Verify each claim with the strongest check the environment allows, and report every check you could not run.

## Evidence ladder

From weakest to strongest:

1. Static checks: typecheck, lint, the engine's compile step.
2. Unit tests of pure logic, such as a formula or a state transition.
3. Property tests and scenario tests, such as a seeded run that must reach a goal or must not drop below zero health.
4. Fixture tests shared across languages, for ports.
5. Browser or engine runtime checks: the game starts, the input responds, the frame time meets the budget.
6. Playtest or player-facing checks: feel, legibility and comfort. These need a person. Mark them unverified unless a person did them.

Report the highest rung each claim reached.

## Procedure

1. Turn each acceptance criterion into a check. A criterion without a check is unverified.
2. Run the checks through the project's own commands. Read the project's scripts before you guess a command.
3. Record the exact command and the result. A failing check stays failing in the report until you fix it.
4. For determinism, run the same seed twice and compare the state.
5. For performance, measure the frame time or the budget on the target device, or state that you did not measure it.

## Independence

The agent that wrote the code should not be the only check on it when the change touches rules, collision, saves, determinism or several systems. Use the Quality Engineer role or a separate review pass, and say which one you used.

## Reporting

Report in this order: what was verified and how, what failed, what was not run and why, and what the user must check by hand. Never report a check as passed unless it ran and passed.
