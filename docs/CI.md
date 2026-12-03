# <span style="color:#B84D73">🧬 GameDNA 3.0 CI</span>

Reading key:

| Symbol | Meaning |
|---|---|
| 🧪 | Automated coverage |
| 🚧 | Verification limits |

## <span style="color:#B84D73">🧪 1. Fast checks and parallel browser suites</span>

Every pull request and push to main runs the deterministic library checks and full unit suite on Node 22 and 24. The registry, distribution freshness, one-prompt installation, all 32 reference module fixtures, 12 generated agent roles, host installation and uninstall safety, scenario tests, documentation and evaluation dataset checks remain covered. C# fixtures and Windows/macOS installer tests run in parallel. The build job checks all four games and the site package without rebuilding generated distributions after freshness validation.

Browser tests run in three independent Chromium jobs: the two Phaser games, Ridgeline Racer, and Trail Walk. Each builds only its own game(s). The suites retain all eight browser checks, including camera, input and touch behavior. This reduces the serial browser critical path rather than deleting tests or marking failures optional.

For local development, run `npm test` for the deterministic suite and `npm run test:e2e` after building the games and installing Chromium. Use GitHub Actions job timings to evaluate speed; do not claim unmeasured runtime improvements.

## <span style="color:#B84D73">🚧 2. What CI cannot establish</span>

The activation, delegation and quality dataset checks validate case definitions only; they do not execute a host model. The installer validates files and resources, not live Kiro, Codex or Claude Code activation. Actual agent behavior, native Unity/Godot/Unreal ports and real token measurements require separate recorded sessions. No CI test uses an API key.
