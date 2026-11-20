# JOURNAL

## 2026-11-20

- HTML prototype shipped at `docs/mocks/2026-11-20-parallax/mock.html` — PARALLAX, a general perspective-triangulation engine
- Design decision: Left/Center/Right is one instance of a domain-defined spectrum config; pipeline stays fixed across topics and media
- Four views built: Compare, Fact / Frame, Architecture, Source graph; four domains and medium filters wired
- Frame spread derived from visible camp distribution at read time, not stored per case
- Verified in Chrome via Playwright: all four views render with zero page errors, domain and medium filters recompute counts, six pipeline stages fit at 1440px without overflow
- Evidence: `docs/mocks/2026-11-20-parallax/shot.png`, `view-compare.png`, `view-frame.png`, `view-arch.png`, `view-graph.png`
- Design record: `docs/mocks/2026-11-20-parallax/design.md`
