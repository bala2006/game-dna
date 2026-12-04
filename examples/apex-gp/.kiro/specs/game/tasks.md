# Tasks: Apex GP

These tasks record what the shipped game does. Each one points to the test that checks it.

- [x] Fixed 60 Hz race loop with a countdown (`tests/race/race.test.ts`, `tests/integration/race.test.ts`)
- [x] Car physics, grip and contacts (`tests/sim/physics.test.ts`, `tests/sim/boundary.test.ts`)
- [x] Eight cars, three laps, lap and checkpoint timing (`tests/race/race.test.ts`)
- [x] AI racing line and skill levels (`tests/race/ai.test.ts`)
- [x] Chase, cockpit and third-person cameras with barrier occlusion (`tests/camera/cameraRig.test.ts`)
- [x] Keyboard, gamepad and touch input (`tests/input/input.test.ts`)
- [ ] Steering AI built on the GameDNA steering module (the game uses its own AI in `src/race/ai.ts`; `kit/ai/steering` is copied but not imported)
- [x] Standings, lap banners, minimap and formatting (`tests/hud/*.test.ts`)
- [x] Generated car models, track and trackside world (`tests/car/carModel.test.ts`, `tests/world/world.test.ts`)
- [x] Generated audio and effects (`tests/audio/audio.test.ts`, `tests/render/effects.test.ts`)
- [x] GameDNA kit copies match the library byte for byte (`tests/kit/library-sync.test.ts`)
- [ ] Live GameDNA 3.0 activation in a host, recorded in `docs/EVALUATION.md` (not part of this game)
