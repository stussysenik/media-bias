# JOURNAL

## 2026-11-20

- HTML prototype shipped at `docs/mocks/2026-11-20-parallax/mock.html` — PARALLAX, a general perspective-triangulation engine
- Design decision: Left/Center/Right is one instance of a domain-defined spectrum config; pipeline stays fixed across topics and media
- Four views built: Compare, Fact / Frame, Architecture, Source graph; four domains and medium filters wired
- Frame spread derived from visible camp distribution at read time, not stored per case
- Verified in Chrome via Playwright: all four views render with zero page errors, domain and medium filters recompute counts, six pipeline stages fit at 1440px without overflow
- Evidence: `docs/mocks/2026-11-20-parallax/shot.png`, `view-compare.png`, `view-frame.png`, `view-arch.png`, `view-graph.png`
- Design record: `docs/mocks/2026-11-20-parallax/design.md`

## 2026-11-20 — Light-first wireframe iteration

- Target chosen: web app. Wireframes map to viewport breakpoints; a mobile target would need a separate toolchain and discard the working prototype
- `docs/mocks/2026-11-20-parallax/mock.html` now defaults to a light palette (`#f7f7f4` / `#ffffff` / `#d5d5ce`) with the dark theme as a token-swapped variant under `[data-theme="dark"]`
- `W` toggles a wireframe breakdown: seven dashed zones A–G, clickable badges and a side panel that names each zone's role, contents and invariant; underlying prototype stays interactive
- `T` toggles theme; footer carries both shortcut hints
- Verified in Chrome via Playwright: default theme light, 7 badges and 7 breakdown rows, zone selection highlights the active view, dark variant reached by `T`, all four views and four domains render, medium filter recomputes `3/6`, zero page errors, no horizontal overflow at 1440px
- Evidence: `shot.png`, `view-wireframe.png`, `view-dark.png` in `docs/mocks/2026-11-20-parallax/`
- Commits: `1eca261` baseline, light-first iteration in this change

## 2026-11-21 — Reorientation to the technical mechanics

- End goal is not a Ground News-style left/center/right coverage bar (owner image `SCR-20261121-cklx.png`, "44% Center coverage: 16 sources"); that surface is out of scope
- Focus moves to `IDEA.md` §2, the five R&D fields: loaded language, event clustering + entity resolution, stance detection, network/graph, filter-bubble-breaking IR
- Each field becomes a visible, operable prototype mechanic; no single political score anywhere
- Topic-agnostic through `TopicConfig`; music is case study #1, personas/axes stay data
- Evidence: `tasks/plan.md` reoriented 2026-11-21

## 2026-11-21 — PARALLAX Board Expo prototype shipped and verified

- Four views in `apps/mobile/app/(tabs)/`: Feed (event clustering, 9 outlets), Lens (loaded language + stance), Answer (consensus vs framing + assembled brief), Graph (amplification paths + blindspots)
- All five `IDEA.md` §2 mechanics are visible, operable pure functions from `packages/domain`; no political score, no model call, no inferred claims
- Case study: 2027 Grammy nominations announced 2026-11-16; facts and section URLs real, headline/dek/body copy labelled illustrative; camps (Trade/Legacy/Critics/Community) are topic-defined axes, not fixed politics
- Fixed SDK 58 web shell: `+html.tsx` omitted `useServerDocumentContext()`, so static export shipped no JS bundles or RN Web CSS (`headNodes`/`bodyNodes`). Root cause found via Context7 docs; after fix, export includes `<script defer>` bundles and `<style id="react-native-stylesheet">`
- Visual verification (required for visual deliverable): captured the real hydrated surface from the corrected static export via Puppeteer/Chrome at 1280×1000; clean-URL routing needed because `/index.html` hydrates to "No such view" — serve `/`, `/lens`, `/answer`, `/graph` → matching `.html`
- Fixed frame-label wrap in `answer.tsx` (84→116px) and `graph.tsx` (92→116px); re-captured and confirmed BREAKTHROUGH / CONTROVERSY / JUDGMENT fit on one line
- Verified: `npm run typecheck` clean, `npm test` 12/12, `expo export --platform web` 10 routes; screenshots in `docs/mocks/2026-11-21-board/`
- Evidence: `DOCS.md` Active updated, all seven tasks checked; no commit or push (owner gate)

## 2026-11-21 — Patterns, thumbnails, 2-column hierarchy

- Added fifth tab `patterns.tsx`: one shared event read four ways, pure `coveragePatterns(config)` groups articles by lens with vocabulary, stances and framing tags; full-width "shared event" and "the pattern" bands bracket a comparison grid
- Paid image generation failed (`Insufficient balance`); replaced with asset-free deterministic `Thumb` monogram tiles keyed by `outletIndex` — one visual economy across all five views, no binary assets, no network
- Lens grid uses `cols = Math.min(useColumns(), 2)` — two columns on wide screens (Trade/Legacy top, Critics/Community bottom), one column on narrow screens; context bands stay full width so hierarchy reads before detail
- Added 2 domain tests for `coveragePatterns`; `npm test` 14/14, `npm run typecheck` clean, `expo export --platform web` 11 bundles / 12 routes incl. `/patterns`
- Visual verification (required): captured all five views from the real hydrated static export at 1280×1400 via clean URLs; confirmed 2-column grid has no overlap or clipped cards, thumbnails consistent, tab bar clear on every view
- Evidence: `docs/mocks/2026-11-21-board/{index,lens,answer,graph,patterns}.png`; `DOCS.md` Active and Tasks updated; no commit, push or PR (owner gate)

