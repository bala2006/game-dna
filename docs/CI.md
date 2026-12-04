# <span style="color:#B84D73">🧬 GameDNA 3.0 CI</span>

Reading key:

| Symbol | Meaning |
|---|---|
| 🧪 | Automated coverage |
| 🚧 | Verification limits |

## <span style="color:#B84D73">🧪 1. Fast checks and parallel browser suites</span>

Every pull request and push to main runs the deterministic library checks and full unit suite on Node 22 and 24. The registry, distribution freshness, one-prompt installation, all 32 reference module fixtures, 12 generated agent roles, host installation and uninstall safety, scenario tests, documentation and evaluation dataset checks remain covered. C# fixtures and Windows/macOS installer tests run in parallel. The build job checks all six games and the site package without rebuilding generated distributions after freshness validation. The root typecheck skips the two games added in 3.0 (`examples/apex-gp` and `examples/gravity-flip`), because their own `tsconfig.json` checks them during their build. The root setting `noUncheckedIndexedAccess` reports 675 errors across their copied sources.

Browser tests run in six independent Chromium jobs: the three Phaser games, Apex GP, Racer keyboard and camera, Racer touch controls, Racer automatic driver, and Trail Walk. Each builds only its own game(s). Every browser check remains required, including the full Racer automatic-driver distance and speed assertions. The three Racer cases run independently in the matrix; local runs still execute the whole file.

The previous successful Racer job took 8m 10s, with 7m 30s in browser execution (keyboard 184.6s, touch 93.5s, automatic driver 153.7s). Parallelizing these cases removes their cumulative runtime from the critical path. Routine CI does not capture Racer screenshots; local runs do, and `GAMEDNA_E2E_SCREENSHOTS=1` enables them in CI. Racer cases now have bounded waits, last-state diagnostics and context cleanup on assertion failure. The [latest main run](https://github.com/bala2006/game-dna/actions/runs/47383998366) passed all 11 jobs; the longest individual job was 215 seconds (3m 35s). This is a measured run, not a guarantee of future runner performance.

For local development, run `npm test` for the deterministic suite and `npm run test:e2e` after building the games and installing Chromium. Use GitHub Actions job timings to evaluate speed; do not claim unmeasured runtime improvements.

## <span style="color:#B84D73">🚧 2. What CI cannot establish</span>

The activation, delegation and quality dataset checks validate case definitions only; they do not execute a host model. The installer validates files and resources, not live Kiro, Codex or Claude Code activation. Actual agent behavior, native Unity/Godot/Unreal ports and real token measurements require separate recorded sessions. No CI test uses an API key.
