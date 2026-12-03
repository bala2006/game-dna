## Summary

<!-- What changed and why. Link the spec task in .kiro/specs/ if there is one. -->

## Checks

CI runs these on every pull request; tick them if you also ran them locally.

- [ ] `npm run typecheck`
- [ ] `npm test`
- [ ] `npm run check:docs` (if `docs/` changed)
- [ ] `npm run check:knowledge` (if `library/gamedna/`, `integrations/` or a skill reference changed)
- [ ] `npm run check:eval` (if `evaluations/` changed)
- [ ] `npm run build` (if a game, the Kit or the library changed; commit the regenerated `distributions/` and `library/gamedna/registry/`, because CI checks that they match their sources)
- [ ] `npm run test:e2e` (if a game or browser behavior of the Kit changed)

## Originality

- [ ] All new code, assets and text were written for GameDNA (no copied or template code; see `.kiro/steering/clean-slate.md`)
- [ ] New dependencies are pinned and listed in `docs/DEPENDENCY_INVENTORY.md`
