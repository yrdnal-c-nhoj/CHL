# CHL Current Status

Last reviewed: 2026-12-23

This document records the repository's known engineering status and current maintenance issues. It is a snapshot, not an automated source of truth.

For authoritative requirements, see:

- [docs/ARCHITECTURE.md](ARCHITECTURE.md) — system architecture and the September 2026 historical/current boundary.
- [docs/CLOCKS.md](CLOCKS.md) — authoritative contract for current clocks.
- [docs/CLOCK_RECIPES.md](CLOCK_RECIPES.md) — code patterns for building current clocks.
- [docs/PERFORMANCE.md](PERFORMANCE.md) — performance budgets and guidance.
- [docs/OPERATIONS.md](OPERATIONS.md) — build, deployment, and maintenance.
- [docs/ROADMAP.md](ROADMAP.md) — planned work.
- [AGENTS.md](../AGENTS.md) — AI development guidance.
- [CONTRIBUTING.md](../CONTRIBUTING.md) — human contribution workflow.

Historical reports are retained under [docs/archive/](archive/).

> **Important:** The figures below are dated measurements. They should not be treated as live results unless the listed checks have been run again.

## Current Health Snapshot

Measurements recorded during the 2026-12-23 review (this review):

| Check                           | Command                         | Result                                                                                                                                        |
| ------------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Build                           | `npm run build`                 | Pass — 525 MB / 4,875 files in `dist/`                                                                                                        |
| Tests                           | `npm run test:run`              | 131 tests, 126 passed, 5 failed (3 files) — failures are pre-existing test-isolation/ordering issues; each failing file passes when run alone |
| TypeScript (CI scope)           | `npm run type-check`            | Pass (0 errors)                                                                                                                               |
| Clock verification (changed)    | `npm run verify:clocks:changed` | Pass for clean pages                                                                                                                          |
| Clock verification (full fleet) | `npm run verify:clocks`         | 191 of 629 clocks violate the current contract — all historical (pre-September 2026) debt; September 2026+ clocks pass                        |
| Lint (full fleet)               | `npx eslint .`                  | Not re-measured this review (last recorded 2026-09-20: 1,090 problems)                                                                        |
| Git repository size             | `du -sh .git`                   | 3.3 GB after `git lfs prune` (was ~16 GB; 13 GB was local LFS cache)                                                                          |

The following measurements were recorded during the September 20–21, 2026 repository review (historical; retained for trend).

| Check                         | Command                         | Recorded result                                                      |
| ----------------------------- | ------------------------------- | -------------------------------------------------------------------- |
| Build                         | `npm run build`                 | Pass — 353 MB / 4,253 files in `dist/`                               |
| Tests                         | `npm run test:run`              | Pass — 115 tests                                                     |
| TypeScript (CI scope)         | `npm run type-check`            | Pass                                                                 |
| Changed-clock verification    | `npm run verify:clocks:changed` | Pass when compared pages are clean                                   |
| Full-fleet lint               | `npx eslint .`                  | 1,090 problems: 297 errors / 793 warnings                            |
| Full-fleet TypeScript         | `npx tsc --noEmit`              | Fails on legacy code outside CI scope                                |
| Full-fleet clock verification | `npm run verify:clocks`         | 373 of 540 clocks violate the current contract (measured 2026-09-26) |

The full-fleet failures are primarily historical debt. The September 2026 architectural boundary means those clocks are not automatically candidates for wholesale refactoring.

## Clock Contract

The current clock contract begins with September 2026. See [docs/CLOCKS.md](CLOCKS.md) for the complete requirements.

As of 2026-09-26, all 24 clocks in the September 2026 window pass `npm run verify:clocks`. The last remaining case, `26-09-01`, used a Three.js `requestAnimationFrame` render loop while sourcing its displayed time from `useClock()`; `scripts/clock-verifier-rules.js` now distinguishes that rendering loop from an independent clock-time source (see `docs/ROADMAP.md` 4.8), and `docs/CLOCKS.md` documents the exception.

New clocks must satisfy the current contract rather than inheriting legacy patterns from the historical archive.

## Repository Footprint

| Metric                           | Recorded value                                  |
| -------------------------------- | ----------------------------------------------- |
| Production build                 | 353 MB / 4,253 files (2026-09-20)               |
| `.git` directory                 | 312 MB (2026-09-20)                             |
| CI history checkout              | Full history was recorded at review time        |
| Largest non-Three.js route chunk | `Thumbnail-*.js`, approximately 58.96 KB brotli |

The archive's size is a sustainability concern rather than a reason to remove historical artwork. Asset history, deployment output, and Git history should be considered separately.

## Repository Hygiene

The following root-level scratch files were removed during the September 21 review:

- `Clock.tsx`
- `useClockPage.ts`
- `config.json`
- `path/to/filename.js`

Historical clock implementations remain in place unless a concrete production, security, accessibility, deployment, shared-infrastructure, or material browser/performance issue requires a change.

## Known Gaps

- `npm run status` runs `verify:clocks` and `type-check` but does not write this file; no `scripts/generate-status.js` exists, so `docs/STATUS.md` is updated manually.
- Full-fleet lint and TypeScript checks still expose legacy debt.
- Full-fleet clock verification still reports historical contract violations.
- Repository and deployment footprint continues to grow with the daily archive.
- Three.js bundle size remains above the current performance budget.
- A visual regression strategy for representative current clocks remains future work.
- Vercel configuration and cache policy still warrant a focused modernization pass.

## Current Priorities

1. Keep September 2026 onward clocks aligned with the current architecture.
2. Finish repository documentation and contract cleanup.
3. Establish a deterministic status-generation workflow rather than treating this manually maintained snapshot as live data.
4. Address repository/archive growth without deleting historical artwork.
5. Add targeted visual regression and performance enforcement where it provides meaningful protection.

## Related Documentation

Use the current hierarchy rather than treating this status snapshot as a standards document:

- Architecture: [docs/ARCHITECTURE.md](ARCHITECTURE.md)
- Current clock contract: [docs/CLOCKS.md](CLOCKS.md)
- Current clock recipes: [docs/CLOCK_RECIPES.md](CLOCK_RECIPES.md)
- Performance: [docs/PERFORMANCE.md](PERFORMANCE.md)
- Operations: [docs/OPERATIONS.md](OPERATIONS.md)
- Roadmap: [docs/ROADMAP.md](ROADMAP.md)
- AI development: [AGENTS.md](../AGENTS.md)
- Human contribution: [CONTRIBUTING.md](../CONTRIBUTING.md)
