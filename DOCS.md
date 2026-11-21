# DOCS — developer board

Role: active state and task ledger. Source of truth is `JOURNAL.md`.

## Active

- Prototype: PARALLAX Board — Expo app for culture/music reporting bias
- Target: Expo Go, light-first, monorepo (`apps/mobile` + `packages/*`)
- Owner image: `SCR-20261121-cjnq.png` — input text → 6 outlet cards → persona question
- Plan: `tasks/plan.md`
- Status: five views built, accessibility pass done, link previews added, visually verified (2026-11-21)
- Commit: `1ecf6e2 feat(app): finalize parallax prototype` on `main`; previous `b1d3faa feat(app): parallax five views`
- Remote: `https://github.com/stussysenik/media-bias` (private) — pushed and verified
- Verified push: local HEAD `1ecf6e26ba11d12df6c693cc01985329515dd075` == `git ls-remote origin refs/heads/main` == upstream; clean working tree
- Build rules: `docs/BUILD_CONTRACT.md` — eight distilled prompt rules plus the accessibility final gate
- Research: `docs/research/2026-11-21-{asgeirtj,x1xhlol}-prompts.md`
- Link previews: `PreviewArt` (asset-free deterministic SVG `<Image>`) + `LinkPreview` unfurl card in `apps/mobile/src/ui.tsx`; Feed thumbnails and expand card in `apps/mobile/app/(tabs)/index.tsx`
- Verified: `npm run typecheck` clean, `npm test -- --run` 14/14, `expo export --platform web` succeeds (11 bundles, 12 routes), 5 screenshots captured from the real hydrated surface with zero page errors
- Screenshots: before `docs/mocks/2026-11-21-board/`, after `docs/mocks/2026-11-21-link-previews/` (both `{index,index-expanded,lens,answer,graph,patterns}.png`)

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
- [x] 2026-11-21 — Commit `b1d3faa`; mine both prompt repos into `docs/research/`; synthesise `docs/BUILD_CONTRACT.md`
- [x] 2026-11-21 — Accessibility pass: AA `faint`, `stanceMark`, `reading` ramp, labelled roles on Pressables/thumbs
- [x] 2026-11-21 — Patterns 2D hierarchy: numbered lenses, scan hint, two-zone rows; re-exported and re-verified all five views
- [x] 2026-11-21 — Link previews: asset-free `PreviewArt` thumbnails on all 9 Feed cards + familiar `LinkPreview` unfurl on expand; re-exported, re-captured, 14/14 and typecheck clean
