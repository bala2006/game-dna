# Module: kit/save

## What it does
Versioned saves with migrations and corruption checks. A save is one string, `gds:<version>:<checksum>:<json>`. The checksum is 32-bit FNV-1a over the version and the JSON, so a truncated or edited save is detected. Older saves run through migrations, one version step at a time, until they reach the current version. A save from a newer build is refused, not guessed at. Storage is injected: any object with `getItem`, `setItem` and `removeItem`, such as `localStorage` in a browser, or `memoryStorage()` for tests.

## When to use
- Progress that must survive a reload, with a clear path for future format changes.

## When not to use
- Large binary data. Store references to it instead.

## Public interface
`createSaveSystem({ key, version, migrations, storage, validate })` returns `save(data)`, `load()` (the data and the version it migrated from), `read()` (the data or a problem), and `clear()`. `fnv1a(text)` and `memoryStorage()` are helpers.

## Algorithm and invariants
- A save that fails the checksum is reported as a problem. It is not loaded.
- `migrations[v]` takes version v to v + 1.
- A newer version than the build knows is refused.

## Reuse and customization
Bump the version when the shape changes and add one migration. Keep the state plain data, with no functions.

## Porting notes
Keep the checksum rule and the string format. Saves from one port must load in the other.

## Failure cases
- Writing a save while a migration is half done. Write only after the migration finishes.
- A storage quota error that fails silently. Report it to the player.

## Acceptance criteria
- A save written by the current version reads back unchanged, a hand-edited save is refused, and a save from an older version migrates.

## Related
Skills: `game-architecture`, `pacing-and-onboarding`. Modules: `kit/inventory`, `kit/contracts`.
