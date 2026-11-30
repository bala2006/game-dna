# Last Light contract

Typed facts are in `src/contracts.ts`; numbers are in `src/tuning.ts`. This file holds what types cannot.

Experience: a lone villager at dusk lights six lanterns while one zombie hunts them through narrow streets. The player should feel hunted but clever: houses break the zombie's line of sight, and every lantern lit is a small, noisy victory that makes the dark angrier.

Mode: GameDNA "Power only, no agents". The director (main agent) owns every path; no specialist packets were sent.

## Gameplay

- Core loop: find an unlit lantern, reach it ahead of the zombie, press Use to light it, break line of sight, repeat until six burn.
- Rules that must never break (each has a test in `tests/`):
  - `LAMP-01` Use lights only the nearest unlit lantern within `use.range` of the player's feet; a lantern lights once; `lanterns` stays in 0..6.
  - `WIN-01` The sixth lantern switches `phase` from `playing` to `won` in the same tick; nothing changes phase after that except restart.
  - `LOSE-01` A zombie that is not paused and comes within `zombie.catchRadius` of the player switches `phase` to `lost`.
  - `SOLID-01` Neither the player nor the zombie ends a tick with its centre inside a house or the car footprint.
  - `SEED-01` The same `?seed=` gives the same village; restart rebuilds the same state as a fresh start.
  - `FAIR-01` The zombie spawns at least `zombie.minSpawnDistance` from the player, every lantern is reachable on foot, and the first lantern is close to spawn.
- Events (deferred queue, flushed once per frame by presentation): `jump`, `land`, `lanternLit`, `zombieAlert` (it saw you), `zombieLost` (it lost sight), `caught`, `won`, `restart`.
- Perception: the zombie sees through the sight grid only (houses and the car block sight; trees do not), within a range with hysteresis. Without sight it walks to the last known position, which it refreshes from scent every few seconds and whenever a lantern flares.

## Visual

- Dusk, low orange sun (about 7 degrees), mauve fog, cold blue zenith. Neutrals are desaturated plaster, timber and earth; the warm lantern light is the focal accent, used only on lanterns and the player's hand lantern. The zombie's dim red eyes are the threat accent.
- Realistic proportions (7.5 heads), 1.75 m people, 2.1 m doors, 3 m storeys, a 4.06 m hatchback, 7 to 13 m trees.
- Every texture is generated in code (`src/textures.ts`), every sound is synthesised in code (`src/audio.ts`).

## Integration

| Module | Owner | Reads | Writes |
|---|---|---|---|
| `src/layout.ts` | world | seed | houses, car, trees, lanterns, spawns, nav and sight grids |
| `src/sim.ts` | movement, interaction, rules | layout, tick input | player, lanterns, phase, events |
| `src/zombie.ts` | ai | layout grids, player position | zombie position and mode |
| `src/main.ts`, `src/scenery.ts`, `src/actors.ts`, `src/effects.ts`, `src/hud.ts`, `src/audio.ts` | presentation | sim state and drained events | meshes, camera, DOM, sound |
