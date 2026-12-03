# Module: kit/pool

## What it does
A capped object pool for objects that are created and destroyed often (bullets, enemies, pickups). It creates objects up front, never creates more than `max`, and reuses released objects. A busy frame allocates nothing once the pool is warm.

## When to use
- Hot paths with many short-lived objects, where allocation causes frame spikes.

## When not to use
- Rare objects, or objects whose state a `reset` cannot restore completely.

## Public interface
`createPool({ create, reset, initial, max, whenFull })` returns `acquire()`, `release(item)`, `releaseAll()`, and the active and free counts. `whenFull` is `'null'` (the default: `acquire` returns null when every item is in use) or the reuse option, which resets and returns the oldest active item. `RingBuffer` holds a fixed number of slots and overwrites the oldest.

## Algorithm and invariants
- `reset` runs on release, and again before a recycled item is handed out.
- `release` returns false for an item that is not active, such as a double release or a foreign item.
- `max` must be an integer of at least 1. The constructor throws otherwise.

## Reuse and customization
Give each pooled type its own pool. Make `reset` set every field the game reads.

## Porting notes
The pool is plain arrays. In a garbage-collected language it still avoids spikes. Choose `whenFull` deliberately: returning null drops new work, reuse drops old work.

## Failure cases
- A `reset` that misses a field leaks state from the item's previous life.
- Keeping a reference to a released item. The pool may hand it to another user.

## Acceptance criteria
- Acquiring and releasing in a loop keeps the number of created items at or below `max`.

## Related
Skills: `performance-budgets`, `game-architecture`. Module: `kit/dispose`.
