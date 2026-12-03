# Module: kit/dispose

## What it does
Frees three.js GPU resources. `disposeObject3D` frees what a subtree uses. `createResourceTracker` frees everything registered with it at once. Each geometry, material and texture is disposed exactly once, even when several objects share it. Render-target textures are counted as skipped, because the renderer owns them.

## When to use
- Scene changes, level unloads and hot-reload teardown in a three.js game.

## When not to use
- A non-three.js engine. The disposal rules are three.js specific.

## Public interface
`disposeObject3D(object)` returns counts of disposed and skipped resources. `createResourceTracker()` returns `track(resource)` and `disposeAll()`.

## Algorithm and invariants
- A shared resource is disposed once.
- Render-target textures are never disposed here. Only the renderer should release them.
- The module assumes three.js 0.170 (it checks `is*` flags such as `isTexture`).

## Reuse and customization
Track every resource at creation, and dispose the tracker when the scene ends. Do not dispose objects that another scene still uses.

## Porting notes
Port the ownership rule, not the flags. Each engine has its own resource lifetime model; check its documentation.

## Failure cases
- Disposing a texture that another material still reads. The render then uses freed memory.
- Forgetting a resource created outside the tracker. It leaks.

## Acceptance criteria
- Disposing a scene twice gives the same counts as disposing it once, with no errors.

## Related
Skills: `performance-budgets`, `rendering-and-lighting`. Module: `kit/stage`.
