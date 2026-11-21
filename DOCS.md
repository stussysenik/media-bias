# DOCS — developer board

Role: active state and task ledger. Source of truth is `JOURNAL.md`.

## Active

- Prototype: PARALLAX Board — Expo app for culture/music reporting bias
- Target: Expo Go, light-first, monorepo (`apps/mobile` + `packages/*`)
- Owner image: `SCR-20261121-cjnq.png` — input text → 6 outlet cards → persona question
- Plan: `tasks/plan.md`
- Status: five views built and visually verified (2026-11-21)
- Verified: `npm run typecheck` clean, `npm test` 14/14, `expo export --platform web` succeeds (11 bundles, 12 routes), 5 screenshots captured from the real hydrated surface
- Screenshots: `docs/mocks/2026-11-21-board/{index,lens,answer,graph,patterns}.png`

## Tasks

- [x] 2026-11-21 — Scaffold monorepo + Expo Router skeleton
- [x] 2026-11-21 — Design tokens package
- [x] 2026-11-21 — Domain package + deterministic selection tests
- [x] 2026-11-21 — Culture/music fixture data
- [x] 2026-11-21 — Board screen with constrained persona picker → shipped as Feed (`index.tsx`), camps in `data` config
- [x] 2026-11-21 — Read screen with bias view → shipped as Lens / Answer / Graph (`(tabs)/`)
- [x] 2026-11-21 — Verification, journal, screenshots
- [x] 2026-11-21 — Patterns tab: `coveragePatterns(config)` + 2 tests, full-width context bands, 2-column lens grid
- [x] 2026-11-21 — Asset-free `Thumb` monogram tiles across all five views; re-verified and re-captured at 1280×1400
