# GameDNA

[![CI](https://github.com/bala2006/game-dna/actions/workflows/ci.yml/badge.svg)](https://github.com/bala2006/game-dna/actions/workflows/ci.yml)

GameDNA gives Kiro scoped game-development knowledge, tested game code and specialist agents. Kiro does all reasoning and code changes. GameDNA is not a game engine, a separate coding agent or a model service. It has no server and no model API.

GameDNA 2.0 supports Phaser 3.90.0 and three.js 0.170.0. Four demo games test it: two Phaser games and two three.js games built on the GameDNA Kit. Other engines are reported as unsupported.

![Gravity Shift](docs/images/gravity-shift.png)

## Try it

| What | Where |
|---|---|
| Project website | <https://bala2006.github.io/game-dna/> |
| Test lab: the same request built by Kiro alone and by Kiro with GameDNA, with the player checks running in your browser | <https://bala2006.github.io/game-dna/lab.html> |
| Gravity Shift (Phaser) | <https://bala2006.github.io/game-dna/play/gravity-shift/> |
| Neon Survivor (Phaser) | <https://bala2006.github.io/game-dna/play/neon-survivor/> |
| Ridgeline Racer (three.js) | <https://bala2006.github.io/game-dna/play/ridgeline-racer/> |
| Trail Walk (three.js) | <https://bala2006.github.io/game-dna/play/trail-walk/> |
| Demo video (2:26) | `video/gamedna-demo.mp4` on the [`video/demo`](https://github.com/bala2006/game-dna/tree/video/demo) branch |

`.github/workflows/pages.yml` builds the site from `site/` and the four games and publishes it to the `gh-pages` branch on every push to `main`. To build it locally: `npm run build:apps && npm run build:site`, then serve `_site/`.

## Real-world benchmark

Two requests a person might type, a zombie survival game and a racer for phones, laptops and controllers, were each built twice by Kiro: alone, and with GameDNA. Twelve player checks, written before either build existed, ran on all four builds.

| | Kiro alone | Kiro + GameDNA |
|---|---|---|
| Last Light checks passed | 5 of 7 | 6 of 7 |
| Apex Sprint checks passed | 5 of 5 | 5 of 5 |
| Jump height at 30, 60 and 144 Hz | 0.86, 0.91, 0.94 m | 0.52 m on all three |
| Camera past the wall surface, at most | 4.59 m | 0.1 m (still fails the strict 10 cm check) |
| Racer game code lines | 3,774 | 2,341 (38% fewer, 17 Kit modules) |
| Zombie game tests | 45 | 95 |

Details, every result and how to rerun the checks: [evaluations/real-world/README.md](evaluations/real-world/README.md).

## What is in the box

| Path | What it is |
|---|---|
| `power/` | The Kiro Power: 25 skills in `power/skills/`, a copy of the Kit source in `power/kit/`, and `power/plugin.json`. It has no server. |
| `integration/kiro/` | The Director agent, nine specialist agents, the always-on steering file and the installer. |
| `packages/kit` | The GameDNA Kit: 24 tested modules for three.js games, covering input, camera, vehicles, characters, terrain, stages, collision, controllers, behavior trees, steering, pathfinding, events, saves, inventory, rooms, pooling, feedback, budgets and disposal. |
| `packages/starter` | The shared 2D skeleton for the Phaser games: fixed-step simulation base, settings and Phaser scene glue. |
| `packages/core` | The deterministic scenario runner, assertions, traces, metrics and schemas. |
| `packages/assets` | Style packs and seeded generators for sprites, tiles, backgrounds, particles and sound. |
| `apps/gravity-shift`, `apps/neon-survivor` | Phaser demo games. |
| `apps/ridgeline-racer`, `apps/trail-walk` | three.js demo games built on the Kit. |
| `evaluations/` | The skill-selection dataset (495 cases), its scorer and results, the delegation and quality records, and the real-world benchmark (`evaluations/real-world/`). |
| `site/` | The project website and test lab, published with GitHub Pages. `scripts/build-site.mjs` builds it into `_site/`. |
| `docs/` | Architecture, install guide, capability catalog, evaluation, originality, dependency inventory and third-party notices. |

## Install into a game project

```bash
npm run install:kiro -- --target ../my-game --dry-run
npm run install:kiro -- --target ../my-game
```

The installer never overwrites a file it did not install. Full instructions, flags and Kiro surface setup are in [docs/INSTALL.md](docs/INSTALL.md).

## Develop

```bash
npm install
npx playwright install chromium
npm test                        # 409 tests in 45 files
npm run typecheck
npm run check:docs              # docs/rules.md formatting
npm run check:knowledge         # skills, agents and compiled samples
npm run check:eval              # evaluation dataset
npm run build                   # Power kit copy and all four games
npm run test:e2e                # browser tests; run npm run build first
npm run dev -w gravity-shift    # http://127.0.0.1:5173
npm run dev -w neon-survivor    # http://127.0.0.1:5174
npm run dev -w ridgeline-racer  # http://127.0.0.1:5175
npm run dev -w trail-walk       # http://127.0.0.1:5176
```

## Design

- **Knowledge with boundaries.** Each skill owns one topic and names its neighbors. Engine-specific detail lives in `references/` and loads only when a task needs it.
- **Tested game code.** Skills point at Kit modules that have unit tests. `npm run check:knowledge` fails when a skill names a module, export or reference that does not exist.
- **Specialists with scope.** The Director delegates to nine specialists through a packet format. A scope check reports writes outside a packet's owned paths.
- **Deterministic rules.** Game rules live in fixed-step simulation classes that use a seeded random generator and never read the wall clock.

## Continuous integration

Every pull request runs `.github/workflows/ci.yml`:

| Job | What it checks |
|---|---|
| Typecheck, docs, knowledge and unit tests (Node 22 and 24) | `tsc`, the docs rules, the knowledge validator, the evaluation dataset check, and the unit, property and scenario tests |
| Build and Power Kit freshness | The four games build, and the committed `power/kit/` matches `packages/kit` |
| Browser end-to-end (all four games, Chromium) | Playwright tests of the four games in Chromium |

## Status

[docs/CAPABILITIES.md](docs/CAPABILITIES.md) lists what GameDNA 2.0 verifies, what is implemented but not fully verified, what is experimental, and what is planned.

## Project documents

[PRD (superseded by 2.0)](docs/GameDNA_PRD_v1.1_Kiroween.md) · [Architecture](docs/ARCHITECTURE.md) · [Install](docs/INSTALL.md) · [Capabilities](docs/CAPABILITIES.md) · [Evaluation](docs/EVALUATION.md) · [Originality](docs/ORIGINALITY.md) · [Submission](docs/SUBMISSION.md) · [Dependencies](docs/DEPENDENCY_INVENTORY.md) · [Third-party notices](docs/THIRD_PARTY_NOTICES.md) · [Docs rules](docs/rules.md)

## License

MIT. See [LICENSE](LICENSE).
