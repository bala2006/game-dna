# Module: kit/contracts

## What it does
Game Contracts in typed source: the facts that more than one subsystem depends on. `defineContracts` validates the values and deep-freezes the object, throwing a `ContractError` that lists every problem. `validateContracts` returns the problems without throwing. `stepSeconds` gives the timestep, and `ticksFor(contract, ms)` converts milliseconds to ticks. `checkBudget(performance, sample)` compares a measured sample with the declared budgets. `assertEvent(contract, name)` checks that an emitted event name is declared.

## When to use
- Any project where two or more systems share units, the timestep, the update order, event names or budgets.

## When not to use
- A value used by one module only. That is tuning, not a contract.

## Public interface
`defineContracts(spec)`, `validateContracts(spec)`, `stepSeconds(contract)`, `ticksFor(contract, ms)`, `checkBudget(performance, sample)`, `assertEvent(contract, name)`, and the `ContractError` class.

## Algorithm and invariants
- A wrong unit, rate or owner fails at startup and in tests, not at run time.
- `defineContracts` deep-freezes the result, so a system cannot change a contract while the game runs.
- Keep only boundary facts here. Palette, tone and other creative constraints belong in the prose contract (`contracts/game-contracts.md`).

## Reuse and customization
Write one contract per game. Add a section only when a second subsystem needs it.

## Porting notes
The contract is a data format. Port the validation rules, and keep the same field names in the target language's types. The JSON form is the language-neutral record.

## Failure cases
- A timestep that does not match the simulation loop. Tests should compare `stepSeconds` with the loop's real step.
- An event emitted but not declared. `assertEvent` catches it in tests.

## Acceptance criteria
- An invalid unit or rate makes `defineContracts` throw with a message that names the field.

## Related
Skills: `game-architecture`, `fixed-step-simulation`, `performance-budgets`. Module: `kit/events`.
