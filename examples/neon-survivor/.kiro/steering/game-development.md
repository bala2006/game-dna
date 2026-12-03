---
inclusion: always
---

# Working on this game

- Game rules live in `src/game/sim.ts`. Keep them deterministic: use `this.rng`, never `Math.random()` or wall-clock time.
- Tuning values live in `src/game/tuning.json`; every tunable value must also be in `.gamedna/project.json` "parameters" with a unit and range.
- Every protected constraint in `.gamedna/project.json` needs a scenario in `.gamedna/scenarios/`. `tests/scenarios.test.ts` runs every file there.
- Run `npm test` in this folder after changing rules. It runs the scenarios, the property tests and the parameter checks.
