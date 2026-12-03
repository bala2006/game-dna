# Module: kit/character

## What it does
A humanoid body built from proportions and gait. `BODY_RATIOS` and `PROPORTION_STYLES` give landmark heights and widths as shares of standing height, from published anthropometric tables. `humanoidLayout` sizes a body. `gaitStride`, `advanceGait` and `gaitPose` turn speed into a walk cycle, with the foot placement optionally following the ground. `buildHumanoid` builds the three.js rig, `applyPose` sets it, and `animateHumanoid` ties them together each frame. `setFirstPersonView` hides the head for a first-person camera.

## When to use
- Walking characters in a three.js game built on the Kit, with proportions that must match a stated height.

## When not to use
- Animation clips authored in a tool. Use the engine's animation system and keep the proportions.

## Public interface
`humanoidLayout({ height, style, heads, build })`, `gaitStride(layout, speed)`, `advanceGait(phase, layout, speed, dt)`, `gaitPose(layout, phase, speed, time, ground)`, `buildHumanoid(layout, colors)`, `applyPose(rig, pose)`, `animateHumanoid(rig, phase, speed, dt, time, ground)`, `setFirstPersonView(rig, on)`.

## Algorithm and invariants
- The default height is 1.75 m. Proportions scale from it.
- Gait phase advances with speed, so stride and cadence stay consistent.
- The ground function returns a height at a forward offset. Foot placement uses it, so feet do not sink into slopes.

## Reuse and customization
Set `style` and `heads` for stylized bodies. Keep the height in the contract when a doorway or a collision shape depends on it.

## Porting notes
Port the layout numbers and the gait equations. Check the units and the up axis before you port the pose transforms.

## Failure cases
- A body taller than the collision shape or the doorways it must pass. Check the layout height against the contract.
- Feet that slide at low speed because the stride is computed from raw speed, not from the ground.

## Acceptance criteria
- At a stated speed the feet stay on the ground within a stated tolerance across a slope.

## Related
Skills: `character-animation`. Modules: `kit/controller`, `kit/camera`, `kit/random`.
