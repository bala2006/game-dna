# Module: kit/events

## What it does
A typed event queue for fixed-step simulations. Systems call `emit` during a tick. Nothing runs at that moment. Handlers registered with `on` run only in `flush()`, in emission order. Events emitted by a handler during a flush wait for the next flush. `drain()` hands pending events to a recorder or test without dispatching them.

## When to use
- Rules that must tell the HUD, audio or effects that something happened (a pickup, a hit, a finish).

## When not to use
- Direct function calls between two tightly coupled functions inside one system.

## Public interface
`createEventQueue()` returns `emit`, `on`, `flush` and `drain`. Each event carries the queue's `tick` (set once per simulation step) and a sequence number.

## Algorithm and invariants
- A system never re-enters itself or another system in the middle of its update.
- Handlers run in emission order.
- Events are plain data. Do not put live objects in a payload that outlives the tick.

## Reuse and customization
Declare event names in the Game Contracts (`kit/contracts`). A handler for an undeclared name is a defect.

## Porting notes
The queue is a plain array. Any language with arrays and closures can implement it. Keep the flush order rule.

## Failure cases
- Emitting from a handler and expecting it to run in the same flush. It runs in the next one.
- A payload that holds a reference to a pooled object. The pool may reuse it before a handler runs.

## Acceptance criteria
- Events come out in emission order over a seeded scenario, and handler side effects appear only after `flush`.

## Related
Skills: `game-architecture`, `game-mechanics`, `pacing-and-onboarding`. Module: `kit/contracts`.
