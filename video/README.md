# GameDNA demo video

`gamedna-demo.mp4` is the Kiroween 2026 demo video: 2:47, 1920×1080, 30 fps, H.264 with AAC narration at about −16 LUFS. It compares two 3D browser games, each built from one brief by ordinary Kiro and by Kiro with GameDNA installed.

| Part | Tool |
|---|---|
| Visuals | [Vox-Style-Motion-mcp](https://github.com/bala2006/Vox-Style-Motion-mcp), box style, rendered with Remotion from a JSON spec |
| Narration | [youtube-voice-tts](https://github.com/bala2006/youtube-voice-tts): Kokoro `am_michael`, converted to the saved speaker profile on CPU. No ElevenLabs, no Sarvam |
| Gameplay footage | `tools/capture3d.mjs` in this folder |

The spec, the voice clips, the footage and the generator script are in the Vox repository at `examples/gamedna-demo/` on branch [`examples/gamedna-demo`](https://github.com/bala2006/Vox-Style-Motion-mcp/tree/examples/gamedna-demo) ([PR #2](https://github.com/bala2006/Vox-Style-Motion-mcp/pull/2)). They are not duplicated here, to keep this repository small. `narration.json` here is the spoken script. It respells some words for the voice: `Keero` for Kiro, `Game DNA` for GameDNA and `three J S` for three.js.

## The experiment

`builds/BRIEFS.md` holds the two briefs: a circuit racer and an on-foot walk-and-collect game. On 2026-11-29 each brief was sent unchanged to two builds in one Kiro Web session. Each build got one run, with no retries and no selection.

| Folder | Setup |
|---|---|
| `builds/plain-racer`, `builds/plain-walk` | Empty project: three 0.170.0, vite 7.3.8, vitest 4.1.12, typescript 5.9.3, `legacy-peer-deps` |
| `builds/dna-racer`, `builds/dna-walk` | The same project after `node integration/kiro/installation/install.mjs --target <build> --kit --no-agents` |

Notes on the setup:

- **Separate sub-agents.** Every build was made by its own sub-agent, which was told not to read anything outside its folder.
- **No delegation.** The GameDNA builds used the Power-only mode in `docs/ARCHITECTURE.md` section 3.1: the agent followed the Director skill itself and opened each domain skill as a file. Kiro Web does not discover skills installed mid-session, and these builders were already sub-agents, so they could not delegate.
- **Commit history.** Each build's commits are in its `BUILD_LOG.txt`. The first commit, "Empty project", was made before the brief was sent.

### Results

`tsc --noEmit`, `vitest --run` and `vite build` were re-run on every build after the agents finished, and all passed. Line counts are non-test TypeScript outside `src/kit/`, counted with `wc -l`.

| Build | Tests | Game code lines (files) | Test lines | Kit modules imported | Span, first to last commit |
|---|---|---|---|---|---|
| plain-racer | 21 | 2,609 (16) | 331 | 0 | 3,921 s |
| dna-racer | 28 | 1,795 (11) | 419 | 15 | 1,310 s |
| plain-walk | 36 | 2,514 (11) | 325 | 0 | 979 s |
| dna-walk | 31 | 1,535 (7) | 525 | 15 | 4,977 s |

The four builds ran in parallel, so the spans also reflect shared sandbox load. They are not a speed comparison.

### What the footage shows

All footage uses seed 7 at 1280×720.

- **Racer, chase view.** plain-racer uses flat lighting and a box-built car. dna-racer uses the Kit stage (sky, sun shadows, fog) and `buildCar({ preset: 'coupe' })`, which is 4.5 × 1.9 × 1.28 m.
- **Racer, cockpit view.** In plain-racer the lit hood covers the bottom 39% of the frame, rows 440 to 720 of 720. dna-racer puts the camera on the car's eye mount, behind a dash, pillars and a mirror.
- **Walk, third person.** plain-walk never draws its walker. dna-walk shows a 1.75 m humanoid built with `humanoidLayout`.

### The plain-walk walker defect

`builds/plain-walk/src/main.ts` passes `Math.min(clock.getDelta(), 0.1)` as `dt`. `src/sim/player.ts` lines 127 to 133 compute the speed as `Math.hypot((p.x - x0) / dt, (p.z - z0) / dt)`. The defect then unfolds in four steps:

1. On the first frame, `THREE.Clock` returns `dt = 0`.
2. The speed becomes `0 / 0 = NaN`.
3. `NaN` enters the `swing` accumulator in `src/render/character.ts`, which never recovers.
4. Every limb transform is `NaN`, so three.js draws nothing.

The transforms were read from the running scene with `tools/probe-scene.mjs`. The 36 tests pass because each test steps a fixed, non-zero `dt`. The GameDNA builds run their rules through `runFixedStep` from `@gamedna/kit/loop`, which only ever runs whole 1/60 s ticks.

## Reproduce the footage

```bash
npm install                                   # repository root: Playwright
npx playwright install chromium
cd video/builds/plain-walk && npm install && npx vite build && cd ../../captures
node ../tools/capture3d.mjs plain-walk-third.json
```

`capture3d.mjs` runs the build in headless Chromium with SwiftShader, on a virtual clock. `performance.now`, `Date.now`, `requestAnimationFrame` and timers advance only when a frame is captured, so a software renderer at about 1 fps still yields smooth 30 fps footage at real game speed. It needs an ffmpeg with libx264. By default it uses the one in a sibling `youtube-voice-tts/.runtime`; set `FFMPEG` to use another.
