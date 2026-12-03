# Module: kit/fsm

## What it does
A finite state machine with one fixed transition table: `transitions[from][event] = to`. An event the current state does not list is ignored. `send` returns false and `rejected` counts it. Nothing throws, so stray input cannot crash a tick. Time in a state counts simulation ticks, advanced only by `tick()`, so the machine has no clock.

## When to use
- Game flow (title, playing, paused, game over) and simple AI modes (patrol, chase, flee).

## When not to use
- Many interacting states that need shared memory. Use a behavior tree (`kit/behavior`).

## Public interface
`createStateMachine({ initial, transitions, onEnter, onExit })` returns `send(event)`, `tick()`, `state`, `timeInState`, `rejected` and `reset`.

## Algorithm and invariants
- `onExit` runs on the old state, then `onEnter` on the new one, synchronously inside `send`.
- A hook that calls `send` queues the event. It is applied after the current transition finishes.
- More than 1024 chained sends from hooks in one outer `send` throw a RangeError, because the hooks never stop sending.
- The table is the only source of transitions.

## Reuse and customization
Name states and events in one place. Keep hooks short: they change data, not the table.

## Porting notes
The table is data and ports directly. Keep the queued-event rule, or re-entrant sends will break the order.

## Failure cases
- An event missing from a state's table is silently dropped. Count `rejected` in tests to see unexpected input.
- A hook that calls `send` recursively without the queue rule leads to lost transitions.

## Acceptance criteria
- A seeded sequence of events ends in the same state and tick count on every run.

## Related
Skills: `enemy-ai`, `game-architecture`. Module: `kit/behavior`.
