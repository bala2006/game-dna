# Module: kit/stage

## What it does
Renderer setup for a three.js game: `createStage` builds the scene, the renderer and the post-processing chain, `shadowFrame` fits the shadow camera to the area around a focus point, `proceduralSurface` and `canvasTexture` make textures from a sampling function or a canvas, and `hsv` converts a hue to a color.

## When to use
- Starting a three.js scene with consistent lighting, shadows and post-processing.

## When not to use
- A 2D game. Phaser handles rendering there.

## Public interface
`createStage(options)`, which takes the sun direction, sky colors, fog and shadow extent, and returns the stage. `shadowFrame({ focus, ahead, sunDirection, distance, texel })`, `proceduralSurface({ size, sample, normalStrength, anisotropy })`, `canvasTexture(width, height, draw, { srgb, anisotropy })`, `hsv(h, s, v)`.

## Algorithm and invariants
- The shadow frame is snapped to whole texels, so shadows do not shimmer when the camera moves.
- Textures are sRGB by default.
- The post-processing chain uses the three.js addons (EffectComposer, RenderPass, UnrealBloomPass, OutputPass and ShaderPass).

## Reuse and customization
Choose the post-processing passes for the device. Keep the shadow map size in the performance budget.

## Porting notes
Port the texel snapping and the color space rule. Post-processing differs by engine, so port the intent (bloom, output transform) and not the pass list.

## Failure cases
- Shadows that shimmer because the frame is not snapped.
- A renderer that is not disposed when the scene ends. Use `kit/dispose`.

## Acceptance criteria
- Disposing the stage releases its render targets and textures, with no leftover resources in the tracker.

## Related
Skills: `rendering-and-lighting`, `art-direction`, `procedural-assets`, `performance-budgets`. Modules: `kit/camera`, `kit/dispose`.
