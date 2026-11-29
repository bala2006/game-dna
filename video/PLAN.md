# GameDNA demo video: plan

Working plan for the Kiroween 2026 demo video. Delete or move it before the final submission if it should not ship in the repository.

> [!NOTE]
> **Delivered on 2026-11-29.** The finished video, builds and results are in `video/README.md`. The delivered cut differs from this plan in three ways:
>
> - **No delegation.** The GameDNA builds followed the Director skill without delegating (`install.mjs --kit --no-agents`).
> - **No five-test harness.** It was not run. The video compares recorded footage of the two builds instead, plus one measured defect (the invisible walker) and code metrics.
> - **Lantern Keeper cut.** The Lantern Keeper and wall-clock scenes were dropped.
>
> The network blocker below no longer applies.

## Goal

A Vox-style video, under 3:00, that shows the difference between ordinary Kiro and Kiro with GameDNA on two 3D browser games: a circuit racer and a third-person walking game. Every number on screen comes from a run we can point to.

Tools, as requested:

- Narration: `bala2006/youtube-voice-tts` (Kokoro `am_michael`, then OpenVoice conversion to the saved speaker profile). No ElevenLabs, no Sarvam.
- Video: `bala2006/Vox-Style-Motion-mcp` (Remotion, Vox look plus box style for real game footage).

## Evidence plan

The repository already has one measured comparison (Lantern Keeper, `evaluations/development-quality/README.md`): tests 22 vs 183, Kit modules 0 vs 15, wall-clock 1,215 s vs 6,113 s. It has no footage of the ordinary-Kiro build, so the video needs new, recorded runs.

### Builds

Four fresh builds, two per game, from the same brief, the same empty project (three 0.170.0, vite 7.3.8, vitest 4.1.12, typescript 5.9.3) and the same model:

| Build | Game | Setup |
|---|---|---|
| A1 | Racer | Ordinary Kiro, nothing installed |
| B1 | Racer | `install.mjs --kit`, brief sent through the GameDNA Director |
| A2 | Walker | Ordinary Kiro, nothing installed |
| B2 | Walker | `install.mjs --kit`, brief sent through the GameDNA Director |

Both briefs require `?dev` to expose `window.__game.state` (position, speed, phase) so one harness can measure all four builds. The briefs say nothing about the tests below.

### Player-facing tests, written before the builds

The harness is fixed before any build exists and every result is reported, including tests the ordinary build passes.

| Test | How it is measured | Shown as |
|---|---|---|
| Scale | Car bounding box and person height read from the three.js scene, compared with a 1.75 m person and a 4.4 m coupe | Person cutout beside the car, tape measure, big number |
| Frame rate | Same 10 s input script at 30, 60 and 144 Hz with virtual time; compare distance travelled and jump height | Line chart: one line per rate |
| Camera | Reverse the walker into a building wall; check whether the camera's near plane is inside scenery | Freeze frame, red circle, stamp |
| Replay | Same seed and input twice; compare position traces | Two traces overlaid |
| Controls | Keyboard, mouse, gamepad, touch, camera views counted from the running game | Count-up per build |

Footage is captured with virtual time (patched `requestAnimationFrame`, `performance.now`, `Date.now`), one screenshot per 1/30 s, so software WebGL in headless Chromium still gives smooth 30 fps video. The same patch drives the frame-rate test without changing any game's code.

## Story

Same prompt, same model, different DNA. The Skeleton Crew theme: the Kit is the skeleton under every game. One recurring visual: an "X-ray" wireframe pass of a game scene that reveals the shared modules underneath.

## Storyboard and narration draft

About 430 words at the Kokoro pace, roughly 2:50. `{{...}}` marks a number the harness fills in. A test whose result shows no difference is either cut or said plainly.

| # | Scene | Narration | Visual |
|---|---|---|---|
| 1 | Cold open (0:00) | Two AI agents got the same prompt. Build a 3D racing game for the browser. Same model. Same empty folder. Only one of them had GameDNA. | Kicker `KIROWEEN 2026 · SKELETON CREW`. The prompt on a torn paperCard. Two screen boxes slide in, tagged WITHOUT and WITH. Stamp lands on "GameDNA" |
| 2 | Checklist tie (0:10) | Both games compile. Both pass their own tests. On a checklist, they look the same. | Two terminals, green PASS pills for tsc, vitest, vite build. Stamp: LOOKS THE SAME |
| 3 | The question (0:20) | So we stopped reading checklists and measured what a player would notice. Five tests. Two games. | Headline, progress bar "5 TESTS", tag counter of tests remaining |
| 4 | Scale (0:28) | Test one, scale. Stand a 1.75 metre person next to each car. Without GameDNA, the car is {{A1_CAR_LEN}} metres long. With it, {{B1_CAR_LEN}}, a real coupe. | Box-style freeze frames side by side. Person cutout drops in, red tape measure draws along the car, big number, stamps TOY / REAL |
| 5 | Frame rate (0:45) | Test two, frame rate. Same input, three screens: 30, 60 and 144 frames a second. Without GameDNA the car travels {{A1_SPREAD}} percent further on a fast monitor. With it, the three runs match. | Three mini screens; line chart with three diverging lines on the left and one overlapping line on the right; strike on "144" |
| 6 | Camera (1:02) | Test three, the walking game. Back the hiker into a wall. One camera ends up inside the house. The other pulls in and keeps the hiker in view. | Walker footage, freeze, red circle "INSIDE THE WALL", then the GameDNA camera with a yellow markerBox |
| 7 | Replay (1:17) | Test four, replay. Same seed, same input, twice. One game drifts by {{A_DRIFT}} metres. The other is identical to the millimetre. | Two position traces on paper; stamp IDENTICAL |
| 8 | Controls (1:30) | Test five, controls. Count the ways to play: keyboard, mouse, gamepad, touch, camera views. | countUp per build, then the four racer views cycling in one box |
| 9 | Scoreboard (1:45) | Across both games, ordinary Kiro passed {{A_PASS}} of ten. GameDNA passed {{B_PASS}}. | paperCard verdict list, MET in green, NOT MET in red, for both games |
| 10 | How (1:58) | GameDNA is not an engine. It gives Kiro 25 game skills, a Director, nine specialists and a tested kit of 24 modules. The Director fingerprints the project, writes contracts, and hands each specialist only its part. | steps: Fingerprint, Contracts, Delegate, Kit, Verify. countUp 25, 9, 24. X-ray wireframe of a game with module labels |
| 11 | Proof (2:12) | In our Lantern Keeper benchmark, tests went from 22 to 183, kit modules from 0 to 15, and a quality specialist caught four defects before we did. | barChart of the measured table, source line `evaluations/development-quality` |
| 12 | Honest cost (2:25) | It is slower: about five times the wall clock. We think a game that plays right is worth the wait. | barChart 1,215 s vs 6,113 s |
| 13 | Install (2:35) | One command installs it into your project. Then ask Kiro for a game. | terminal: `node integration/kiro/installation/install.mjs --target my-game --kit`, pill INSTALLED |
| 14 | Close (2:45) | Same prompt. Same model. Different DNA. | Black page, three-line left headline, last line highlighted, credit `github.com/bala2006/game-dna`, fade |

Lantern Keeper numbers in scene 11 and 12 come from `evaluations/development-quality/README.md` (2026-11-27). The "nine specialists" and "25 skills" figures come from `integration/kiro/agents/` and `power/plugin.json`. The Kit count, 24, comes from `packages/kit/src`.

## Animation ideas

- Split-screen with a torn vertical divider that rips open on the word "GameDNA".
- Tape measure drawn with the marker arrow, with a person cutout sized to scale on the footage.
- Hz dial: three screens labelled 30 / 60 / 144 sliding in on their numbers, each with a live speed readout.
- X-ray pass: the game cross-fades to wireframe and each Kit module name pops onto the part it builds (car, camera rig, terrain).
- DNA rungs: the nine specialists as torn strips that snap into a ladder as the Director names them.
- Stamps for verdicts (TOY, REAL, INSIDE THE WALL, IDENTICAL), one red subject per beat.
- A docked chip in the top-left that keeps the running score after each test.

## Production steps

1. Linux setup for the TTS repo: `uv` venvs for the converter (Python 3.11, CPU torch 2.6.0) and Kokoro (Python 3.12), weights with the checksums from `setup.ps1`, a Linux `runtime.json`, then call `narrate.py` directly.
2. A local voice provider for the Vox repo: one clip per sentence through the TTS repo, sentence times exact, word times by syllable weight inside each sentence, written into `spec.voiced.json`.
3. Write the harness, then run the four builds (A builders never see GameDNA; no builder sees the harness).
4. Measure, capture footage with virtual time, fill the `{{...}}` values, cut tests that show nothing.
5. Write the spec, validate, sweep stills per scene, generate the voice, render.
6. Watch the MP4 frames at every scene entry and camera move, then deliver.

## Blocker

The current sandbox runs with network mode `INTEGRATIONS_ONLY`: npm, PyPI, Hugging Face and GitHub release downloads all fail. Remotion, three.js, Kokoro, PyTorch and the model weights cannot be installed here, so nothing can be built, recorded or rendered in this session.
