# Portability evaluation (protocol, not yet run)

Checks that equivalent behavior holds across languages and engines. Status: not run.

## Systems

Third-person camera, fixed-step simulation, character controller, vehicle movement, enemy decision-making, inventory and state machines.

## Procedure

1. Run the shared fixtures in `packages/kit` (and each module's fixtures in the target layout) against each implementation.
2. Run each target's own build or test environment where it is available. Record a target as not run when it is not available here.
3. Compare results within the stated tolerance. A port is verified only for the engine version it ran on.

The engines this repository can test are Phaser 3.90.0 and three.js 0.170.0. Unity, Godot and Unreal Engine have no runs yet.
