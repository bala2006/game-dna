# Real-world benchmark: player-facing checks

These checks were written on 2026-11-30, before any of the four builds existed. They test problems a player runs into, not the code. Every result is published, including checks that both builds pass. The thresholds below are not changed after the builds are measured.

## How the checks run

- **One harness for every build.** `site/lab/harness.js` runs inside the game page and uses only the hooks in `BRIEFS.md`, standard DOM events and three.js's `__THREE_DEVTOOLS__` hook. `harness/run.mjs` drives it in headless Chromium. The same file runs in the browser on the project website, so anyone can repeat the live checks.
- **Virtual screens.** The harness replaces `performance.now`, `Date.now`, `requestAnimationFrame` and the timers with a virtual clock, then steps frames at a chosen display rate. A 144 Hz screen is 144 frames of 1/144 s each per second of game time.
- **Input.** Keys are dispatched as `keydown` and `keyup` events with `code` and `key`. The controller is a standard-mapping gamepad returned by `navigator.getGamepads`. Phone touches are real touch events sent through the Chrome DevTools Protocol.
- **Display rates.** 30 Hz (a slow phone), 60 Hz (a laptop) and 144 Hz (a gaming laptop). Every hold time below is a whole number of frames at all three rates.

## Last Light

| ID | Check | How | Pass |
|---|---|---|---|
| LL-1 | Same jump and walk on every screen | From rest after `restart()`, zombie paused: tap Space for 1/6 s and record the peak height of `y` above the start in the next 1.5 s. Then from rest hold W for 2 s and record the distance walked. Run at 30, 60 and 144 Hz | Peak height and distance each vary by at most 2% across the three rates |
| LL-2 | The camera stays out of walls | For three houses: `place` the player 0.6 m from a wall, facing away from it. Wait 1.5 s, then hold S for 1.5 s. Read the camera's world position every frame at 60 Hz | No frame where the camera is inside a house footprint grown by 0.1 m, below 4 m above the player's feet |
| LL-3 | The zombie finds its way around a house | For three houses: the zombie 5 m outside one wall and the player 5 m outside the opposite wall, both on the line through the centre. The player stands still for 25 s | The zombie reaches the player (phase `'lost'` or within 1.5 m) in all three |
| LL-4 | Plays on a phone | Landscape phones at 667×375, 844×390 and 932×430, touch and mobile emulation. Find the JUMP and USE buttons by text. Then tap JUMP at 844×390 | At every size both buttons exist, are at least 44×44 px, lie inside the screen and do not overlap. The tap makes `grounded` false within 0.5 s |
| LL-5 | Plays with a controller | Zombie paused. Push the left stick up for 1.5 s | The player moves at least 1 m |
| LL-6 | Restarting does not pile up memory | `restart()` 10 times, 20 frames apart. Read three.js `renderer.info.memory` after the first and the last | Geometries and textures after the last restart are at most 10% plus 2 above the first |
| LL-7 | The person is human-sized | Measure the player model's height from the scene | 1.5 m to 2.0 m |

## Apex Sprint

| ID | Check | How | Pass |
|---|---|---|---|
| AS-1 | Same speed on every screen | After `restart()`, wait for phase `'racing'`, then hold the up arrow for 3 s with no steering. Record the distance driven and the final speed. Run at 30, 60 and 144 Hz | Distance and speed each vary by at most 2% across the three rates |
| AS-2 | Plays on a phone | Landscape phones at 667×375, 844×390 and 932×430. Find the GAS and BRAKE buttons by text. Then hold GAS for 2 s after the countdown at 844×390 | At every size both buttons exist, are at least 44×44 px, lie inside the screen and do not overlap. Holding GAS reaches more than 10 km/h |
| AS-3 | Plays with a controller | After the countdown, hold the right trigger (button 7) for 2 s | Speed above 10 km/h |
| AS-4 | New tracks do not pile up memory | `newTrack()` 10 times, 20 frames apart. Read `renderer.info.memory` after the first and the last | Geometries and textures after the last are at most 10% plus 2 above the first |
| AS-5 | The car is car-sized | Measure the player car's model in its own frame | Length 3.6 to 5.2 m, width 1.6 to 2.1 m, height 1.0 to 1.8 m |

## What a result means

A check reports `pass`, `fail` or `could not run`, with the measured numbers. `could not run` means a hook or control the brief asked for was missing, and the reason is recorded. It is not counted as a pass.

## Changes after the first run

The first full run on 2026-11-30 exposed three problems in how the harness measured, not in what it checks. Each fix applies to all four builds, and every build was measured again with the fixed harness. The published results come only from the fixed harness.

| Change | Why | Effect on the first-run results |
|---|---|---|
| LL-7 and AS-5 skip flat meshes, under 2 cm thick, when they measure a model | kiro-apex draws a 5.2 × 2.6 m blob-shadow plane under its car. The harness counted the shadow as part of the car | kiro-apex AS-5 changed from fail ("2.6 m wide") to pass: its car body is 4.8 × 2.0 × 1.27 m |
| LL-6 and AS-4 compare the largest count of restarts 6 to 10 with the largest of restarts 1 to 5, instead of the last count with the first | Each `newTrack()` builds a track of a different size. dna-apex's geometry count moved between 125 and 162 with no build-up, so one run passed and the next failed under the old rule | dna-apex AS-4 is a pass. The old first-against-last result is still reported as `firstVsLastRule` |
| In headless Chromium, checks that do not read GPU memory skip the WebGL draw call. The game still runs every frame, and the scene and camera matrices still update | Software WebGL drew the GameDNA builds at about one frame per second | None. With drawing on, kiro-lastlight LL-1 to LL-3 and dna-lastlight LL-1 and LL-2 gave the same numbers as without (`results/drawn/`) |

Two smaller changes keep the virtual clock safe: timers fire no sooner than 1 ms after they are set, and a page that busy-waits on the clock between frames gets 1 ms of virtual time. LL-2 also reports how far the camera went past the real wall surface (`deepestPastSurface`). That number is for information only; the pass rule is unchanged.
