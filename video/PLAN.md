# GameDNA demo video: plan

Working plan for the Kiroween 2026 demo video. Delete or move it before the final submission if it should not ship in the repository.

## Goal

A Vox-style video under 3:00 that a non-technical viewer can follow: what GameDNA is, a real-world test where it helps, and how Kiro was used to build it. Every number on screen comes from a run we can point to.

Tools, as requested:

- Narration: `bala2006/youtube-voice-tts` (`voice.ps1`). No ElevenLabs, no Sarvam.
- Video: `bala2006/Vox-Style-Motion-mcp` (Remotion, Vox look plus box style for real game footage). The spec, footage, voice and tools are in `examples/gamedna-demo/` on its `examples/gamedna-demo` branch.

## Version 2 (current)

`video/gamedna-demo.mp4`: 146.5 seconds (2:26), 1920×1080, 30 fps, H.264/AAC, −16.3 LUFS.

The first version (2:47) leaned on "with and without GameDNA" labels, ran slowly, and some visuals missed their words. Version 2 changes:

- New evidence: the real-world benchmark in `evaluations/real-world/` on the submission branch. Two requests a person might type (Last Light, a zombie survival game, and Apex Sprint, a racer for phones, laptops and controllers), each built twice by Kiro, and twelve player checks written before any build.
- A story instead of a side-by-side list: a hook, a plain-words explanation, the test, the two checks where GameDNA changes the result, the ten checks that tie, code saved, how Kiro built GameDNA, and the test lab.
- Faster narration (1.07×) and word timings aligned on the final audio with faster-whisper, so each visual lands on its word.

| Scene | Seconds | What it says |
|---|---|---|
| Hook | 8.6 | The Kiro-alone zombie game passes 45 tests, but the jump is higher on a 144 Hz laptop than on a phone |
| What is GameDNA | 21.5 | Kiro lacks a studio's experience; GameDNA adds 25 skills, 24 tested Kit modules and a Director; Kiro still writes every line |
| The test | 17.6 | Two requests, four builds, twelve checks written first |
| Check 1: jump | 18.0 | 0.86, 0.91 and 0.94 m at 30, 60 and 144 Hz alone; 0.52 m everywhere with GameDNA |
| Check 2: camera | 16.8 | 4.59 m into the house alone; at most 0.1 m with GameDNA; both fail the strict check |
| The other ten | 12.4 | Both builds pass |
| Code | 13.7 | The GameDNA racer wrote 38% fewer game lines with 17 Kit modules; the zombie game shipped 95 tests vs 45 |
| Built with Kiro | 18.2 | 2 specs with 46 tasks checked off, 5 steering files, 2 hooks, 10 agents, Kiro sub-agents built the benchmark games |
| Try it | 12.7 | The test lab on GitHub Pages and the four demo games |
| Close | 7.0 | Kiro writes the code. GameDNA gives it the instincts of a game studio. |

## Still to do

- Upload to YouTube as a public video and put its ID in `site/data/config.json` (`youtubeId`).
