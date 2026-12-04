# Tasks: Gravity Flip

These tasks record what the shipped game does. Each one points to the check that covers it.

- [x] Fixed 60 Hz rules with gravity flip, coyote time and an input buffer (`src/game/sim.ts`)
- [x] Spirit orb grants one extra mid-air flip (`src/game/sim.ts`)
- [x] Five levels with three candy each (`src/game/levels.ts`)
- [x] Every level has a winning route and reachable candy (`tests/levels.test.ts`)
- [x] Rules import nothing from Phaser and read no clock or random source (`tests/sim-boundary.test.ts`)
- [x] Browser replay of every solution through the real scenes (`tests/smoke.ts`, run with `npm run smoke`)
- [x] Generated sprites, tiles, sound and music (`src/game/textures.ts`, `src/game/audio.ts`)
- [x] Gamepad and touch controls (`src/scenes/GameScene.ts`)
- [ ] Live GameDNA 3.0 activation in a host, recorded in `docs/EVALUATION.md` (not part of this game)
