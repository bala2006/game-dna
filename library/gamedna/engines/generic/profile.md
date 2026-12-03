# Generic profile

Status: portable-reference. These are algorithms and conventions that hold in any engine. Each algorithm's fixtures are its test. No engine integration exists in GameDNA for this profile.

## When to use

- The user builds a custom engine or a framework.
- The project's engine has no profile yet, and the user accepts guidance without an integration.

## Conventions to choose and record

Write these in the project's contract before any system code:

- Coordinate system, handedness and up axis.
- Units and scale. Use meters for 3D and pixels or tiles for 2D, and say which.
- Fixed timestep and the update order of systems within a frame.
- The seeded random source and its state format.
- Ownership of each state field.
- Event names and payloads.

## Portable algorithms

The shared reference behaviors are in `skills/`. Read the skill that matches the decision. Port a module by checking its fixtures, not by copying its syntax.

## Test

A port passes when its outputs match the module's fixtures within the stated tolerance, and when its behavioral checks pass in the target language.

## Limits

GameDNA does not provide an engine, a renderer or an input system for this profile. Engine-specific claims are the host's responsibility to verify.
