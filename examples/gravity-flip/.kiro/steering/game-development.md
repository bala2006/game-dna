---
inclusion: always
---

# Working on Gravity Flip

- Game rules live in `src/game/sim.ts`. Keep them deterministic and fixed-step: no `Math.random()`, no wall-clock time, and no Phaser import. `tests/sim-boundary.test.ts` enforces the import rule.
- Levels live in `src/game/levels.ts`. Every change to a level must pass `tests/levels.test.ts`, which proves a winning route and reachable candy.
- The save key is `gravity-flip-save-v1`. It shares an origin with the other demo games on the project site, so do not reuse another game's key.
- Run `npm test -w gravity-flip` after changing rules or levels. Run `npm run smoke -w gravity-flip` after changing scenes or input.
