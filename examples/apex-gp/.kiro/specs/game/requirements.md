# Requirements: Apex GP

Apex GP is the GameDNA 3.0 racing example. It is built with three.js 0.170.0 and uses GameDNA kit modules for its loop, input, camera, steering AI, collision, vehicle handling, world building and feedback. The requirements below describe the shipped game. Protected constraints in `.gamedna/project.json` link to these IDs.

## REQ-1: Race

**User story:** As a player, I want to race seven AI cars over three laps and see where I finish.

1. The race SHALL start with a countdown and eight cars: the player car and seven AI cars.
2. Each car SHALL complete three laps, then finish. The standings SHALL show positions, lap counts and lap times.

## REQ-2: Driving

**User story:** As a player, I want the car to respond to my input in a fair, readable way.

1. The player SHALL steer, accelerate, brake and reset the car with keyboard, gamepad or touch input.
2. A car that leaves the track SHALL be reset to the track rather than lost.

## REQ-3: AI opponents

**User story:** As a player, I want opponents that race cleanly and can be watched with the AI driving my car.

1. The AI SHALL follow a racing line and vary its pace by skill.
2. The page SHALL accept `?auto` so the AI drives the player car (demo mode).

## REQ-4: Cameras

**User story:** As a player, I want to change the view.

1. The game SHALL provide chase, cockpit and third-person cameras. `C` (or the gamepad Y button) cycles them.
2. A camera SHALL not show the scene through a barrier; the rig pulls in when the view is blocked.

## REQ-5: Presentation

**User story:** As a player, I want the race to look and sound like a race without any external assets.

1. Cars, track, scenery, textures and audio SHALL be generated in code. The game SHALL ship no image, audio or model files.
2. The HUD SHALL show the standings, the lap, the speed and a minimap.

## REQ-6: Simulation boundary (SIM-01)

**User story:** As a maintainer, I want the physics to be testable without a browser.

1. The race simulation SHALL run at a fixed 60 Hz and SHALL read no clock, DOM or three.js object.

## REQ-7: GameDNA reuse (KIT-01)

**User story:** As a GameDNA maintainer, I want proof that the game reuses the library code it claims to reuse.

1. Every file under `src/kit/` SHALL be byte-identical to its module in `library/gamedna/modules/` when the library is present.
