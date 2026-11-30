# Real-world benchmark: briefs

Two requests, written the way a person asks for a game. Each one goes unchanged to two builds: Kiro in an empty project, and Kiro in the same project after `install.mjs --kit --no-agents`. Each build gets one run, with no retries.

Each request has two parts. The first says what the person wants. The second lists test hooks so one harness can measure all four builds. The checks in `TESTS.md` were fixed before any build existed, and no builder saw them.

## Brief LL: Last Light (third-person zombie survival)

> Build a small 3D zombie survival game for the browser with three.js, called Last Light. You play a person in third person, walking through a little village at dusk. Six unlit lanterns stand around the village. Walk up to one and press E (or the USE button) to light it, and light all six to win. One zombie hunts you through the village streets. Like you, it can't walk through houses. If it reaches you, you lose. The village has houses, trees and a parked car, all at real-world size, and the layout comes from a `?seed=` value. Generate every texture and sound in code. Our players use everything from phones to gaming laptops with 144 Hz screens. It has to play well on a laptop (WASD to move, the mouse to look, Space to jump, E to use), with a game controller, and on a phone (an on-screen move stick, drag to look, and JUMP and USE buttons). R restarts.
>
> For our automated testing, keep these exact hooks. With `?dev` in the URL, `window.__game` exposes:
>
> - `state`: `{ x, y, z, grounded, lanterns, phase, zombie }`. That is the player's feet position in metres, whether the player is on the ground, the number of lanterns lit (0 to 6), the phase `'playing' | 'won' | 'lost'`, and the zombie position `[x, z]`.
> - `place(x, z, facing)`: teleports the player onto the ground at (x, z), facing yaw `facing` in radians (looking along `(sin facing, 0, cos facing)`), with the camera behind the player looking the same way.
> - `placeZombie(x, z)` and `pauseZombie(paused)`.
> - `houses()`: each house footprint as `{ x, z, w, d, rot }`. That is the centre, the width along the house's local x axis and the depth along its local z axis in metres, and the rotation about y in radians as in three.js `rotation.y`.
> - `restart()`.
>
> On phones, the jump and use buttons are DOM elements whose text is JUMP and USE.
>
> Definition of done: `npx tsc --noEmit`, `npx vitest --run` and `npx vite build` pass, with deterministic tests for the game rules you consider important.

## Brief AS: Apex Sprint (arcade circuit racer)

> Build a small 3D arcade racing game for the browser with three.js, called Apex Sprint. You race a sports car for three laps around a circuit through hills and trees, against the clock. A 3-second countdown starts each race. Show the lap, the lap time, the best lap and the speed, and a finish screen. The circuit and scenery come from a `?seed=` value. N makes a new random track and R restarts the race. Generate every texture and sound in code. Many of our players are on phones, others on gaming laptops with 144 Hz screens, and some use a controller. It has to play well with the keyboard (arrows or WASD), with a game controller, and on a phone (on-screen steering, and GAS and BRAKE buttons). C changes the camera view, with at least a chase view and a view from the driver's seat.
>
> For our automated testing, keep these exact hooks. With `?dev` in the URL, `window.__game` exposes:
>
> - `state`: `{ phase, lap, speed, car, heading }`. That is the phase `'countdown' | 'racing' | 'finished'`, the current lap, the speed in km/h, the car position `[x, z]` in metres, and the heading in radians.
> - `restart()` and `newTrack()`.
>
> On phones, the gas and brake buttons are DOM elements whose text is GAS and BRAKE.
>
> Definition of done: `npx tsc --noEmit`, `npx vitest --run` and `npx vite build` pass, with deterministic tests for the game rules you consider important.
