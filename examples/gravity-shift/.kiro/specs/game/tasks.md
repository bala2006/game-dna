# Tasks: Gravity Shift

- [x] 1. Fixed-step simulation with movement, gravity reversal, keys, exit, spikes, death and restart (REQ-1 to REQ-5)
- [x] 2. Three levels and five lab rooms; level well-formedness test
- [x] 3. Scenarios for MOVE-01, DEAD-01, RESET-01 and WIN-01 plus movement metric scenarios `jump-arc` and `run-stop`
- [x] 4. fast-check properties for MOVE-01, DEAD-01 and RESET-01 under random input
- [x] 5. Seeded fault `fault.coyoteAfterJump` and a test proving `double-jump-coyote` detects it
- [x] 6. Procedural layered-minimal assets from `scripts/generate-assets.ts`
- [x] 7. Phaser scene with title, pause, win, hints, dust, squash, reduced motion and mute
- [x] 8. Dev-only GameDNA bridge and production bridge check (removed in GameDNA 2.0)
- ~~9. Flagship experiment (snappy / forgiving / floaty) run with a real user selection; record the result in `.gamedna/decisions.json`~~ Cancelled: the experiment engine was removed in GameDNA 2.0.
