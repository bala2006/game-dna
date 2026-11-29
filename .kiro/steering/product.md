---
inclusion: always
---

# Product: GameDNA

GameDNA gives Kiro scoped game-development knowledge, tested game code and a small set of specialist agents. It ships as a Kiro Power (`power/`) and an installer (`integration/kiro/installation/install.mjs`). Kiro keeps reasoning, planning, implementation, delegation and verification. GameDNA is not a game engine, a separate coding agent or a model service.

- Engines: Phaser 3.90.0 and three.js 0.170.0 are supported and tested in the demo games. Other engines are detected and reported as unsupported.
- Kiro does all reasoning and code edits. GameDNA has no server, no model API and no credentials. Its scripts run only when Kiro or the user runs them.
- The user chooses subjective outcomes. GameDNA never picks a winner or infers a preference.
- Finished games run without Kiro or GameDNA.
- Source of truth for scope: `docs/ARCHITECTURE.md` and `.kiro/specs/gamedna-2/`. The 1.x scope in `docs/GameDNA_PRD_v1.1_Kiroween.md` is superseded.
- Competition: Kiroween 2026, Skeleton Crew category. Build window ends December 4, 2026, 2:00 PM PST.
