# Module: kit/input

## What it does
Maps keyboard, mouse, gamepad and touch to semantic actions. `BINDINGS` define the default actions, `resolveFrame` turns raw device state into action values, and `resolveLook` turns mouse or stick input into look deltas. `radialDeadzone` removes stick drift. `promptLabel` and `keyLabel` produce the text a HUD shows. `auditTouchLayout` checks touch targets: a minimum size of 48 px and a minimum gap of 10 px by default. `createInput` attaches the browser listeners.

## When to use
- Any game that must support more than one device and let players rebind actions.

## When not to use
- A non-browser game with its own input API. Map that API to the same action names.

## Public interface
`BINDINGS`, `TOUCH_LAYOUTS`, `createRawState`, `resolveFrame(bindings, raw)`, `resolveLook(bindings, raw, dt)`, `radialDeadzone(x, y, deadzone)`, `keyLabel`, `promptLabel`, `touchLayoutRects`, `auditTouchLayout`, `measureTouchLayout`, `createInput`.

## Algorithm and invariants
- Rules read action names, never raw keys.
- An analog action is -1 to 1, or 0 to 1 when only the positive side is bound.
- Look deltas are scaled by `dt`, so turning speed does not depend on frame rate.

## Reuse and customization
Add actions in one table. Make every prompt use `promptLabel`, so a rebound key shows the right label.

## Porting notes
Keep the action names and the dead-zone shape. Map each engine's device API to the raw state, then reuse `resolveFrame` unchanged.

## Failure cases
- A HUD that shows the default key after a rebind. Build prompts from the active bindings.
- A touch layout whose buttons overlap the HUD. Run `auditTouchLayout` against the HUD rectangles.

## Acceptance criteria
- Every action has a binding on each supported device, and every touch control passes the layout audit.

## Related
Skills: `input-and-controls`, `hud-and-menus`. Modules: `kit/camera`, `kit/controller`, `kit/random`.
