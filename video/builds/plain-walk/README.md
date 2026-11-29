# Trail Walk

A small three.js walk-and-collect game. You walk a trail through a meadow valley with a small
village and collect eight glowing markers. Everything (terrain, trail, trees, buildings, the parked
car, marker places and all textures) is generated at runtime from the `?seed=` URL value.

```
npm run dev            # http://localhost:5173/?seed=meadow
npx tsc --noEmit
npx vitest --run
npx vite build
```

## Controls

| Action  | Keyboard / mouse      | Gamepad (standard)   | Touch               |
| ------- | --------------------- | -------------------- | ------------------- |
| Move    | WASD / arrows         | Left stick / d-pad   | Left-side stick     |
| Look    | Mouse (click to lock) | Right stick          | Drag on right side  |
| Run     | Shift                 | LB / RB / LT / RT / L3 | RUN (toggle)      |
| Jump    | Space                 | A                    | JUMP                |
| Collect | E                     | X                    | USE                 |
| View    | V                     | Y                    | VIEW                |
| Pause   | P / Esc               | Start                | ❚❚ button           |
| Reset   | R                     | Back                 | Pause card → Reset  |

A marker is collected only when interact is pressed with the player's body centre within 1.2 m of
the marker centre. The timer starts on the first move or action, freezes while paused, and stops
when the eighth marker is collected (the finish card appears once).

## Scale

Player 1.75 m tall (eye height 1.62 m), radius 0.3 m, walk 1.6 m/s, run 4.5 m/s, jump ≈0.6 m.
The house with the doorway has 0.2 m walls, a 0.9 m × 2.05 m doorway and one marker inside.

## `?dev`

`?dev` exposes `window.__game`:

- `state` → `{ x, y, z, speed, view: 'third' | 'first', count, total, time, yaw, pitch, onGround, paused, finished, nearMarker, seed }`
- `standAtMarker(i)` puts the player 0.8 m from marker `i`, facing it, and returns the state
- `press(action)` queues `'jump' | 'interact' | 'view' | 'pause' | 'reset'` as if pressed
- `markers()` and `doorway` for inspection

## Layout

- `src/sim/` pure game logic (no three.js): seeded RNG/noise, world generation, 2D collisions,
  player movement, game rules. Tested in `tests/`.
- `src/render/` three.js scene, character and canvas-generated textures.
- `src/input/devices.ts` keyboard/mouse, gamepad and touch merged into one input frame.
- `src/main.ts` loop, HUD, camera, `?dev` hook.
