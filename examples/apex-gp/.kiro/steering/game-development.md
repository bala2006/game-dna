---
inclusion: always
---

# Working on Apex GP

- Race physics lives in `src/sim/physics.ts`. Keep it pure: no three.js, no DOM, no clocks, no `Math.random()`. `tests/sim/boundary.test.ts` enforces this.
- Shared facts (60 Hz step, eight cars, three laps, camera modes, liveries) live in `src/contracts.ts`. Change them there and nowhere else.
- Do not edit files under `src/kit/` in this game. They are GameDNA library modules copied byte for byte. Change the library, then copy the file again. `tests/kit/library-sync.test.ts` fails when a copy drifts.
- Driver names, team names and numbers are invented. Do not add real drivers, teams, sponsors or championship names.
- Run `npm test -w apex-gp` after changing rules, physics or the AI.
