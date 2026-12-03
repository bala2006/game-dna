# GameDNA 3.0 release verification design

The source of truth is `library/gamedna/`; the native skill install exposes one root and global or project-scoped Kiro role files. In a clean existing folder run `node scripts/install.mjs --host kiro --project <folder>` from the repository, then open a fresh Kiro session. Test unrelated and game prompts separately. For the game prompt, inspect visible skill reads and delegation; if the host does not expose these, mark them unobservable. Run build and gameplay checks using the project's native commands. Record actual outputs and session evidence under `evaluations/activation/` and link them in `docs/SUBMISSION.md`.

Use existing demos or two distinct new projects; do not relabel historical 2.0 benchmark builds. This plan records future checks, not completed Kiro activity.
