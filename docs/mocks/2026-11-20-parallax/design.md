# PARALLAX — design record

Status: throwaway mock · owner review pending · 2026-11-20

## Target

Web app. The deliverable is a browser surface and wireframes map to viewport
breakpoints; a mobile target would need a separate toolchain and discard the
working prototype. Light theme is the base; dark is a proved variant (`T`).

## Design answer

The triangulate-across-perspectives method is not a news feature — it is a general
information architecture. Left/Center/Right is one instance of a **spectrum config**.
Swap the config and the same pipeline serves music, technology, climate, or any topic.
Same claim: **spectrum config is data, pipeline is code**.

## Concept

- Product name: PARALLAX — displacement of a thing by the vantage point it is seen from
- Identity voice: noun only, no tagline, no second person
- Core unit: a **case** — one event or artifact, many framings
- Output: consensus fact core, narrative spin, blindspots, primary-source chain

## Aesthetic

- Direction: light research console — instrument, not SaaS dashboard
- Surface `#f7f7f4`, panels `#ffffff`, hairlines `#d5d5ce`, 2–6px radii, 8px gutters
- Dark variant under `[data-theme="dark"]`, same tokens, toggled with `T`
- Chrome type 9/10/11/12/13px; faces IBM Plex Sans / IBM Plex Mono / Fraunces
- Monochrome carries the surface; ochre accent marks active state only
- Camp colors mark position on the active axis, never decoration
- Grain overlay + 32px grid for atmosphere; staggered panel reveal on load

## Wireframe breakdown

- `W` toggles a wireframe pass: seven dashed zones A–G on the real layout
- Zones: A topbar, B domain rail, C case header, D view tabs, E active view, F insight rail, G shortcut bar
- Click a zone badge or a row in the breakdown panel to see its role, contents and invariant
- Interactive breakdown, not a static wireframe — the underlying prototype stays live

## Views

- `01 Compare` — spectrum ribbon, one framing card per camp, full source table
- `02 Fact / Frame` — consensus facts vs narrative spin, blindspots, trace
- `03 Architecture` — 6-stage pipeline, modality adapters, spectrum config, invariants
- `04 Source graph` — secondary outlets connected to primary origins, camp coloring

## Interactions

- Domains 1–4 or left rail: Politics, Music, Technology, Climate
- Cases: two per domain
- Medium chips filter Text / Audio / Video / Image and recompute every count
- Space cycles views

## Generalization surface

Modality adapters prove medium-independence: Text, Audio, Video, Image, Data all
enter the same Ingest stage. Architecture stage labels map to the R&D fields in the
brief — data pipelines, clustering, entity resolution, stance detection, NLP claim
extraction, graph analysis, information retrieval.

## Undecided · owner gates

- Name: PARALLAX is a placeholder with intent, open to veto
- Spectrum config schema is shown, not specified — that is the next spec, not this mock
- No primary-source fetching simulated beyond a labelled trace chain

## Undo

Delete `docs/mocks/2026-11-20-parallax/`
