# Implementation Plan: PARALLAX — culture-bias mechanics prototype

Source spec: owner request 2026-11-21 + `IDEA.md` §2 and §3 + owner images `SCR-20261121-cjnq.png` (Board) and `SCR-20261121-cklx.png` (bias bar)

## Reorientation 2026-11-21

The owner image shows a Ground News coverage bar — red / white / blue, "44% Center coverage: 16 sources" — and marks it as **not the end goal**. A left/center/right coverage percentage is out of scope for this project.

The focus is `IDEA.md` §2, **The Technical & R&D Fields Behind It**. The prototype's substance is those five mechanics, made visible and operable. The method must work for any topic through config; music is case study #1.

## Context

A prior throwaway web mock (`docs/mocks/2026-11-20-parallax/`) proved the general method: one event, many framings, and Left/Center/Right as one instance of a domain-defined spectrum config. The owner has now narrowed the aim: build the mechanics, not the coverage bar.

The personas stay explicitly undefined. That is a feature — position on any axis is derived from text and config, never a hardcoded political score.

## The five fields → prototype mechanics

| `IDEA.md` §2 field | Prototype mechanic | Music case study |
|---|---|---|
| NLP & sentiment / loaded language | Scan outlet text, mark subjective/emotive adjectives against neutral fact sentences | "masterpiece" / "derivative" / "cash grab" vs release facts |
| Event clustering & entity resolution | Group N articles on one event by shared entities (artist, album, date) | one album release covered by six outlets |
| Stance detection & framing analysis | Stance toward a named claim: favor / against / neutral, plus the frame used | claim "the album is a commercial sellout"; "innovative" vs "derivative" |
| Network & graph analysis | Outlet/ownership/amplification graph: who breaks a frame, who repeats it | critic outlet → niche forum → mainstream pickup |
| IR & recommendation | Feed that deliberately surfaces the frames you are missing | blindspot panel: what the other camps cover that yours does not |

Topic-agnostic shape: a `TopicConfig` supplies entities, claim(s), camps, loaded-language lexicon, and the outlet set. `musicConfig` is the first instance. Swapping config swaps the whole domain without touching the pipeline.

## Architecture decisions

- **Monorepo** per `constrained-todo`: `apps/mobile` (Expo Router) + `packages/domain`, `packages/data`, `packages/design`. UI/logic segregation — packages are pure TS.
- **Mechanics are the product**: each of the five fields gets a visible, operable surface. No single political score anywhere.
- **Config is data, pipeline is code**: camps, axes, claims and lexicons live in config. The pure functions are topic-blind.
- **Deterministic selection**: assigning a frame or stance to an outlet is a pure function of `(text, claim)` over a finite constrained set. No free-text classification.
- **Light-first dense tool aesthetic** from the web mock: 11/12/14px chrome, 1px hairlines, 2–6px radii, monochrome surface, one accent for active state.
- **Expo Go safe**: React Native primitives; no custom native build for the prototype.
- **Fixtures, not fetching**: six music outlets from the prior mock's Music case. No network, no API keys.

## Diagram

```mermaid
flowchart TD
    A[Music case: one album, six outlets] --> B[Cluster by shared entities]
    B --> C[NLP pass: mark loaded language vs facts]
    C --> D[Stance pass: favor/against/neutral on a claim]
    D --> E[Graph pass: who breaks and amplifies a frame]
    E --> F[IR pass: surface missing frames as blindspots]
    F --> G[Read view: five mechanics made legible]
    H[TopicConfig: music first, any topic next] --> B
    H --> C
    H --> D
    H --> F
```

## Task list

### Phase 1: Foundation
- [ ] Task 1: Scaffold monorepo — root `package.json` workspaces, `tsconfig`, `apps/mobile` Expo Router skeleton, `packages/*` skeletons. Verify `tsc --noEmit` and Expo web bundle.
- [ ] Task 2: `packages/design` — light-first tokens (color, spacing, type, radius) exported as one object. Verify typecheck.

### Checkpoint: Foundation
- [ ] Typecheck passes, Expo app boots to a blank route with no errors

### Phase 2: Core mechanics
- [ ] Task 3: `packages/domain` — types (`TopicConfig`, `Outlet`, `Article`, `Claim`, `Assignment`) and pure functions: `clusterByEntities`, `markLoadedLanguage`, `stanceToward`, `buildAmplificationGraph`, `blindspotsOf`. Colocated Vitest tests. Verify tests green.
- [ ] Task 4: `packages/data` — `musicConfig`: one case, six outlets, one claim, camp definitions, loaded-language lexicon, consensus facts, blindspots. Verify typecheck + a domain test consuming it.

### Checkpoint: Core
- [ ] Domain tests green, fixtures satisfy domain types

### Phase 3: Surface
- [ ] Task 5: Board screen — input header + six-card 2-column grid matching `SCR-20261121-cjnq.png`; tap a card to inspect its text and constrained stance assignment. Verify visual in Expo web, zero console errors.
- [ ] Task 6: Mechanics views — loaded-language marks, stance on the claim, cluster grouping, amplification graph, blindspot feed. All recompute from config. Verify visual + navigation.

### Checkpoint: Surface
- [ ] Both screens render, selection round-trips, before/after screenshots captured

### Phase 4: Close
- [ ] Task 7: Verification, `DOCS.md` ledger, `JOURNAL.md` entry, screenshots under `docs/mocks/2026-11-21-board/`. Verify final typecheck + tests + visual proof.

## Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| `deterministic-selection-expo` repo is 404 (not on GitHub or locally) | Low | Use `sentence-selection` core's constrained-choice idea + `constrained-todo` monorepo layout; documented substitution |
| No real ML/NLP backend in a prototype | Med | Implement the mechanics as deterministic, transparent pure functions over fixtures; name them as the seam where a real model would plug in |
| Expo SDK version mismatch on this machine | Med | Query via `@expo/agent-cli` before selecting APIs; read docs for that SDK, not latest |
| Visual fidelity of native cards vs the flat mock | Med | Match structure and density first; accept platform idiom differences; prove with screenshots |

## Open questions (owner can veto; defaults chosen)

- Name: PARALLAX retained from the prior mock unless vetoed
- Case study #1: music, with `musicConfig` as one instance of `TopicConfig`
- Scope: general prototype, not a shipping product — no auth, no backend, no store submission

## Undo

Delete `apps/mobile/`, `packages/`, root workspace config, `tasks/plan.md`, `DOCS.md`;
keep `docs/mocks/` and `JOURNAL.md`.
