# Real-world benchmark

Two requests, written the way a person asks for a game, each built twice by Kiro: once in an empty project ("Kiro alone") and once after `install.mjs --kit --no-agents` ("Kiro + GameDNA"). Then twelve player-facing checks run on all four builds. The checks were written before any build existed, and no builder saw them.

| File | What it is |
|---|---|
| `BRIEFS.md` | The two requests: LL, Last Light (third-person zombie survival), and AS, Apex Sprint (arcade racer for phones, laptops and controllers) |
| `TESTS.md` | The twelve checks, how they run, what a result means, and the harness changes made after the first run |
| `builds/<name>/` | The source of each build as the builder left it, without `node_modules`, `dist`, the installed Kit copy (`src/kit`), `.kiro/skills` or `docs`. `BUILD_LOG.txt` holds the builder's final report |
| `builds.json` | Per-build counts: tests, game code lines, Kit modules imported, commits and build time |
| `harness/run.mjs` | Runs the checks on one built game in headless Chromium, with `site/lab/harness.js` as the in-page harness |
| `harness/summarize.mjs` | Writes `site/data/results.json`, which the website's lab shows |
| `results/<name>.json` | The recorded result of every check, with its details. `results/drawn/` holds the cross-check run with drawing turned on; `results/shots/` holds the phone screenshots |

## How the builds were made

Each build was one run of a Kiro sub-agent with no retries, on 30 November 2026, with the same model and the same brief. The GameDNA builds used the Power only: the skills, the always-on steering and the Kit, with no specialist agents and no delegation. Every build passes `npx tsc --noEmit`, `npx vitest --run` and `npx vite build`.

| Build | Setup | Tests | Game code lines | Kit modules imported | Build time |
|---|---|---|---|---|---|
| `kiro-lastlight` | Kiro alone | 45 | 2,490 | 0 | 1,433 s |
| `dna-lastlight` | Kiro + GameDNA | 95 | 2,598 | 18 | 2,504 s |
| `kiro-apex` | Kiro alone | 115 | 3,774 | 0 | 2,348 s |
| `dna-apex` | Kiro + GameDNA | 105 | 2,341 | 17 | 2,845 s |

Game code lines are non-test TypeScript lines outside `src/kit` (`wc -l`). The GameDNA racer has 38% fewer of them. The GameDNA zombie game has more lines than the Kiro-alone one, and twice the tests.

## Results

| Check | Kiro alone | Kiro + GameDNA |
|---|---|---|
| LL-1 Same jump and walk on every screen | Fail: jump 0.86 m at 30 Hz, 0.91 m at 60 Hz, 0.94 m at 144 Hz (8.5% apart) | Pass: jump 0.52 m and walk 6.87 m at all three rates |
| LL-2 The camera stays out of walls | Fail: inside a wall in 540 of 540 frames, up to 4.59 m past the wall surface | Fail: inside or within 10 cm of a wall in 252 of 540 frames (46.7%), at most 0.1 m past the surface |
| LL-3 The zombie finds its way around a house | Pass, in about 6 to 7 s | Pass, in about 23 to 24 s |
| LL-4 Phone controls | Pass | Pass |
| LL-5 Game controller | Pass | Pass |
| LL-6 No memory build-up over restarts | Pass | Pass |
| LL-7 The person is human-sized | Pass: 1.88 m | Pass: 1.76 m |
| AS-1 Same speed on every screen | Pass | Pass |
| AS-2 Phone controls | Pass | Pass |
| AS-3 Game controller | Pass | Pass |
| AS-4 No memory build-up over restarts | Pass | Pass |
| AS-5 The car is car-sized | Pass: 4.8 × 2.0 × 1.27 m | Pass: 4.6 × 2.08 × 1.45 m |

Score: Last Light 5 of 7 for Kiro alone and 6 of 7 with GameDNA. Apex Sprint 5 of 5 for both.

Read these results with care:

- GameDNA's clear win is LL-1. The Kiro-alone build ties the jump to the frame rate; the GameDNA build runs the Kit's fixed 60 Hz step.
- LL-2 fails for both builds under the strict 10 cm rule. The GameDNA camera stops at the wall and dips at most 10 cm in; the Kiro-alone camera goes 4.59 m into the house.
- The other ten checks pass for both builds. Kiro alone already handles phone controls, controllers, memory and model sizes in these two games.
- Not scored: on the laptop profile, `dna-lastlight` issued 2,168 draw calls per frame against 26 for `kiro-lastlight`.

## Run it again

The checks also run live, in the browser, on the website's lab page (`site/lab.html`). From the command line:

```bash
# Copy a build out of the repository. GameDNA builds also need the Kit copy that install.mjs puts in src/kit.
cp -r evaluations/real-world/builds/dna-lastlight ../bench-dna-lastlight
node integration/kiro/installation/install.mjs --target ../bench-dna-lastlight --kit --no-agents
(cd ../bench-dna-lastlight && npm ci && npx vite build)
node evaluations/real-world/harness/run.mjs ../bench-dna-lastlight/dist dna-lastlight LL
node evaluations/real-world/harness/summarize.mjs
```

`run.mjs` takes `--only LL-1,LL-3` to run some checks and `--draw` to draw every frame instead of skipping drawing; the drawn run in `results/drawn/` matched the recorded results. The website already hosts the four built games in `site/lab/builds/`.
