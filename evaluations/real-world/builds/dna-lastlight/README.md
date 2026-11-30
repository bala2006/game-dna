# Last Light

A small third-person zombie survival game for the browser, built with three.js 0.170 on the GameDNA Kit.
You walk through a village at dusk. Six lanterns stand unlit around the streets; light all six to win.
One zombie hunts you. Neither of you can walk through houses. If it reaches you, you lose.

```sh
npm run dev          # play at http://localhost:5173/?seed=42
npx tsc --noEmit     # typecheck
npx vitest --run     # rule, layout, controls and playthrough tests (Node, no browser)
npx vite build       # production build in dist/
```

## Controls

| Device | Move | Look | Jump | Light a lantern | Restart | Pause |
|---|---|---|---|---|---|---|
| Keyboard and mouse | WASD or arrows | Mouse (click to lock) | Space | E | R | P (M mutes) |
| Gamepad | Left stick | Right stick | A | X | View | Menu |
| Phone | Floating stick, left side | Drag the right side | JUMP | USE | Play again button | II |

## URL options

- `?seed=<int or text>`: the village layout (houses, car, trees, lanterns, zombie start). Default 7.
- `?quality=low|high`: low drops post-processing and uses a smaller shadow map; phones default to low.
- `?dev`: skips the title card, never auto-pauses on blur, and exposes `window.__game`:
  `state` (`{ x, y, z, grounded, lanterns, phase, zombie }`), `place(x, z, facing)`, `placeZombie(x, z)`,
  `pauseZombie(paused)`, `houses()` (`{ x, z, w, d, rot }`), `restart()`, plus `lanterns()`, `car()`, `trees()`,
  `zombieMode()`, `camera()`, `perf()`, `audioState()`, `seed`, `quality` and `input`.

## How it is built

- `src/contracts.ts`, `.gamedna/contract.md`: units, rates, update order, actions, budgets, events and rules.
- `src/layout.ts`: the seeded village as data (no three.js), plus the nav and sight grids.
- `src/sim.ts`, `src/zombie.ts`, `src/collide.ts`: 60 Hz deterministic rules, zombie perception and pathing.
- `src/scenery.ts`, `src/actors.ts`, `src/effects.ts`, `src/textures.ts`, `src/audio.ts`, `src/hud.ts`: presentation.
  Every texture and sound is generated in code.
- `src/main.ts`: stage, input, camera, fixed-step loop and the dev hook.
- `src/kit/`: the GameDNA Kit, unedited.
