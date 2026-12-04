# Design: Gravity Flip

## Architecture

The game has two layers.

- **Rules (`src/game/sim.ts`).** A pure fixed-step simulation at 60 Hz. It holds the player, the tiles, the hazards, the candy and the spirit orbs. It takes one input per tick (left, right, flip) and returns the new state. It imports only the level type, so the solver in `tests/solver.ts` can run it in Node.
- **Presentation (`src/scenes/`, `src/game/textures.ts`, `src/game/audio.ts`).** Phaser scenes draw the rules' state and turn key presses into inputs. Textures and audio are generated at boot.

## Levels

`src/game/levels.ts` stores each level as rows of text with a legend. `tests/levels.test.ts` parses every level, runs the solver for the exit and for each candy, and writes the winning inputs to `tests/solutions.json`. `tests/smoke.ts` replays those inputs in a browser through the real scenes.

## Decisions

- **No Phaser in the rules.** Tests can check the rules as plain TypeScript, and a rule change cannot silently depend on the renderer.
- **Solver as the level check.** A level that a human cannot finish is caught before release, because the solver must find a route.
- **Own save key.** `gravity-flip-save-v1` keeps this game's progress apart from the other demo games on the same site origin.
