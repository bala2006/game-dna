# Module: kit/inventory

## What it does
A slot inventory: a fixed number of slots, each holding one stack of a defined item. Items are declared with a stack limit (default 1) and an optional weight in any unit. Capacity is the slot count plus an optional total weight limit.

## When to use
- Carried items, equipment slots and storage where the number of slots and the weight both matter.

## When not to use
- Unlimited counters, such as a coin total. A plain number is simpler.

## Public interface
`createInventory({ items, slots, maxWeight })` returns `add(item, count)`, `remove(item, count)`, `count(item)` and `weight()`.

## Algorithm and invariants
- `add` fills existing stacks of the item from the first slot, then empty slots from the first.
- `remove` takes from the last matching slot backwards.
- Counts are whole numbers. Weight is recomputed from the slots each time, with a 1e-9 tolerance, so float drift does not accumulate.

## Reuse and customization
Declare each item once. Keep item ids in the contract when more than one system reads them.

## Porting notes
Keep the fill order. Two implementations that fill slots differently produce different saves from the same actions.

## Failure cases
- Adding past the weight limit. The add must be refused in full or the weight check breaks.
- A save that stores slots out of order. Store the order as written.

## Acceptance criteria
- The same sequence of adds and removes gives the same slot contents on every run, and total weight never exceeds `maxWeight`.

## Related
Skills: `game-mechanics`. Modules: `kit/save`, `kit/events`.
