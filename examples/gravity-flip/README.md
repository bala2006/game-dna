# Gravity Flip

Gravity Flip is a Halloween puzzle-platformer built with Phaser 3.90 and TypeScript, as one of the two GameDNA 3.0 example games. Jack, a pumpkin-headed kid, can't jump. He reverses gravity instead, so he can walk ceilings, cross spikes and ride haunted elevators. The game has five levels, three candy per level, a level select, pause, restart, a save in the browser and on-screen touch buttons.

The game ships no image, audio or font files. Its sprites, tiles, sound effects and music are generated in code when the page loads.

## Run

From the GameDNA repository root, after `npm ci`:

```bash
npm run dev -w gravity-flip       # http://127.0.0.1:5180/
npm run build -w gravity-flip     # typecheck, production build to examples/gravity-flip/dist/
npm run preview -w gravity-flip   # http://127.0.0.1:4180/ serves the production build
npm test -w gravity-flip          # verifies all five levels with the solver, plus the boundary checks
npm run smoke -w gravity-flip     # boots the game in a browser and replays each solution (see below)
```

`npm run smoke` drives Microsoft Edge by default. Set `CHANNEL=chrome` to use Google Chrome instead. Run `npm test` first, because the smoke test reads `tests/solutions.json` that the test writes. The end-to-end suite in `tests/e2e/phaser-games.e2e.test.ts` also boots this game with Chromium from `npx playwright install chromium`.

## Controls

| Action | Keyboard | Gamepad | Touch |
|---|---|---|---|
| Move | Left / Right or A / D | Stick or d-pad | On-screen buttons |
| Flip gravity | Space, Up, W, Down or S | A or B | On-screen button |
| Restart the level | R | | |
| Pause | Esc or P | | |
| Mute | M | | |

## Layout

- `src/game/sim.ts`: the fixed-step 60 Hz rules (movement, gravity flip with coyote time and an input buffer, collision, platforms and hazards). It imports nothing from Phaser.
- `src/game/levels.ts`: the five levels, written as text rows with a legend.
- `src/game/textures.ts`, `src/game/audio.ts`: generated sprites, tiles and synthesized sound and music.
- `src/game/save.ts`: the progress save, kept in the browser under `gravity-flip-save-v1`.
- `src/scenes/`: boot, menu, level select, game and ending scenes.
- `tests/levels.test.ts`: the best-first solver proves each level has a winning route that avoids death, and that every candy can be reached.
- `tests/sim-boundary.test.ts`: checks that the rules import nothing from Phaser and read no clock or random source.
- `tests/smoke.ts`: the browser replay of the solutions.

## Levels

| Level | Name | Solution length |
|---|---|---|
| 1 | Graveyard Gate | 4.4 s |
| 2 | Crypt Corridors | 7.5 s |
| 3 | Haunted Elevators | 12.4 s |
| 4 | Belfry of Bats | 9.3 s |
| 5 | The Witching Hour | 13.2 s |

The solution lengths come from the solver run on the committed levels (`npm test` prints them).

## Licence

Gravity Flip is MIT licensed. See [LICENSE](LICENSE). The repository root [LICENSE](../../LICENSE) carries the same terms. The build writes `dist/THIRD_PARTY_LICENSES.txt`, which holds the licences of the bundled Phaser and eventemitter3 packages and the notices for the libraries inside Phaser's bundle. The game contains no third-party asset files.
