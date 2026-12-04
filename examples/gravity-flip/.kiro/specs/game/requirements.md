# Requirements: Gravity Flip

Gravity Flip is the GameDNA 3.0 platformer example. It is built with Phaser 3.90 on top of a pure fixed-step rules module, and every level is proven solvable by a solver. Protected constraints in `.gamedna/project.json` link to the IDs below.

## REQ-1: Core loop and scope

**User story:** As a player, I want short levels where I flip gravity, collect candy and reach the exit.

1. The game SHALL have a title screen, a level select, five levels with three candy each, pause, restart, a win state and on-screen touch buttons.
2. The player SHALL move with the keyboard or a gamepad, and the game SHALL remember progress in the browser.

## REQ-2: Gravity flip

**User story:** As a player, I want to reverse gravity so I can walk on ceilings.

1. A press of Space, Up, W, Down or S, or the gamepad flip button, SHALL reverse gravity.
2. The flip SHALL allow coyote time after the player leaves a surface and SHALL keep a press that comes just before a landing.
3. A spirit orb SHALL grant one extra flip in mid-air.

## REQ-3: Hazards and restart

**User story:** As a player, I want a fair retry after a mistake.

1. Hazards SHALL end the attempt, and R SHALL restart the level.

## REQ-4: Level verification (LVL-01)

**User story:** As a maintainer, I want proof that each level can be finished.

1. Every level SHALL have a winning route that avoids death, and every candy SHALL be reachable. `tests/levels.test.ts` checks both with a solver.

## REQ-5: Simulation boundary (SIM-01)

**User story:** As a maintainer, I want the rules to run without a browser.

1. The rules SHALL run at a fixed 60 Hz and SHALL import nothing from Phaser. `tests/sim-boundary.test.ts` checks this.

## REQ-6: Generated media

**User story:** As a maintainer, I want the game to ship without asset files that need licences.

1. Sprites, tiles, sound effects and music SHALL be generated in code. The game SHALL ship no image, audio or font files.
