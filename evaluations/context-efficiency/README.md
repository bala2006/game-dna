# Context efficiency evaluation (protocol, not yet run)

Compares four arms on identical tasks and settings: a host without GameDNA, bulk-loaded GameDNA, dynamic loading, and dynamic loading with delegation. Status: not run.

## Measures

Total token use across all agents, and each agent's own context size. Report both. Use only counts the host reports. Label any estimate as an estimate. Record which skills and registry entries were read, when the host shows them.

## Rules

Use the same tasks, the same model and comparable settings in every arm. Do not tune a task for one arm. Report every run, including poor ones.

See `docs/CONTEXT-EFFICIENCY.md` for the design rules.

The 3 December estimate is retained as a historical pre-fix artifact. The corrected estimator checks each sample's intended primary skill and counts that guide, not the specialist's first arbitrary skill. Rerun `npm run measure:context` for current estimates; live host experiments remain unrun.
