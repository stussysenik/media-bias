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
