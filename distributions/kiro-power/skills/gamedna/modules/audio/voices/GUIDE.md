# Module: kit/voices

## What it does
A voice limiter for sound playback. `createVoices({ limit, perKeyLimit })` decides whether a sound may start. When every voice is busy, the lowest-priority voice is stolen, but only by a strictly higher priority. Ties keep the older sound. The module holds no audio objects: the game starts and stops the sounds that `play` and `stop` report.

## When to use
- Frequent effects (footsteps, shots, pickups) that could take every voice and silence the music or the important cues.
- Any mix where a clear rule decides which sounds survive a busy moment.

## When not to use
- Mixing, volume, panning or effects routing. Those belong to the engine's audio system.
- Music that must not stop. Give it the highest priority. Keep it under its own key, so the per-key cap does not count it against sound effects.

## Public interface
`createVoices({ limit, perKeyLimit })` returns `play(key, priority)`, `stop(id)`, `active()` (oldest first), and the readonly `count` and `limit`. `play` returns `{ accepted, handle, stolen }`.

## Algorithm and invariants
- No more than `limit` voices play at once.
- A stolen voice is always the lowest priority. Among equal lowest priorities, the oldest goes.
- `perKeyLimit` refuses a new voice for a key that already holds that many, even when voices are free.
- Ids increase with each accepted voice, so id order is start order.

## Reuse and customization
Give each sound a priority that reflects its gameplay meaning, not its loudness. Use one key per sound family for the per-key cap.

## Porting notes
The rules are plain data structures and comparisons. Port the steal rule and the tie-break exactly. A port that steals the newest voice changes which sounds disappear in a busy scene. The fixtures in `fixtures.json` cover the tie-break and the per-key cap.

## Failure cases
- Playing a sound and never calling `stop` on its voice. The count stays high and later sounds are refused.
- Priorities that are not finite. The module throws a RangeError.
- A limit of zero or a fractional limit. The module throws a RangeError.

## Acceptance criteria
- A higher-priority sound starts while every voice is busy, and the stolen voice is the lowest priority (fixture `steal-lowest-priority-only-when-higher`).
- Equal priorities never steal from each other (fixture `priority-tie-steals-oldest`).

## Related
Skill: `audio-design`. Modules: `kit/events` (sound triggers), `kit/feedback` (matching visual feedback).
