# RESEARCH — PARALLAX

Owner-source record for the 2026-11-21 directives. This file holds the prompt and the research read; `tasks/plan.md` holds the build plan, `JOURNAL.md` holds decisions, `IDEA.md` holds the raw source text.

## Owner prompt — 2026-11-21 (recorded)

> Build a general Expo prototype for understanding bias in reporting, aimed at culture/music
>
> Monorepo, fastest-scale go straight to expo
>
> take parts of the constrained-todo app, deterministic-selection-expo from github (stussysenik)
>
> left right personas is undefined
>
> build the general prototype but let's aim it for culture

Owner image `SCR-20261121-cjnq.png` — a **Board**: `INPUT TEXT` + `music example:`, six gray outlet cards in a 2×3 grid, sticky notes reading "You have bunch of outlets talking about the same thing" and "What's the 'persona' or 'perspective' you're looking at!"

### Focus redirect — same day

> We're focused on this part: "2. The Technical & R&D Fields Behind It
>
> • Natural Language Processing (NLP) & Sentiment Analysis
> • Event Clustering & Entity Resolution
> • Stance Detection & Framing Analysis
> • Network & Graph Analysis
> • Information Retrieval & Recommendation Systems"
>
> but for any topic and for the case-study let's do music as the first thing

Owner image `SCR-20261121-cklx.png` — a Ground News coverage bar (red / white / blue, "44% Center coverage: 16 sources"), arrow pointing at it, note: "the end goal isn't this, in our case it'll require".

### Clarifying turn — same day

> make note of my prompt and write down RESEARCH.md — how do u understand it and how you're gonna build it?

## How I understand it

- **Bias lives in the differences between framings, not in one label.** Six outlets covering one album event tell you more in the gaps between their words than a single left/right score ever could.
- **The coverage bar is the thing to avoid.** "44% Center coverage: 16 sources" compresses a rich set of perspectives into a political position. For music the live axes are commercial ↔ underground, critic ↔ crowd, legacy ↔ user-generated — defined by the topic, not imported from politics.
- **"Persona" is undefined on purpose.** It is a lens the user applies, not a fixed camp. That is why spectrum config is data: change the config, change what "perspective" means.
- **Section 2 is the substance.** The owner wants the five R&D mechanics made visible and operable, not a prettier aggregator UI. Each field becomes a surface you can act on.
- **"Any topic" is an architecture constraint.** A single `TopicConfig` supplies entities, claims, camps, lexicon and outlets. Music is the first instance; tech or cinema are later instances of the same pipeline.
- **Expo first, monorepo** — the owner set the stack and the layout directly.

## The five fields → prototype mechanics

| `IDEA.md` §2 field | Mechanic | Music case |
|---|---|---|
| NLP & sentiment / loaded language | mark subjective/emotive words against neutral fact sentences | "masterpiece" / "derivative" / "cash grab" vs release facts |
| Event clustering & entity resolution | group articles on one event by shared entities | one album release, six outlets |
| Stance detection & framing analysis | favor / against / neutral on a named claim, plus the frame used | claim "the album is a commercial sellout" |
| Network & graph analysis | who breaks a frame, who amplifies it | critic outlet → niche forum → mainstream pickup |
| IR & recommendation | feed that deliberately surfaces missing frames | blindspots panel |

## How I'll build it

**Layout** — npm workspaces copied from `constrained-todo`:

- `apps/mobile` — Expo Router app, SDK 58 scaffold already pulled (`expo ~58.0.26`, `react 19.3.0`)
- `packages/domain` — pure TS types + the five mechanics + Vitest tests
- `packages/data` — `musicConfig` fixture: one case, six outlets, one claim, lexicon, consensus facts, blindspots
- `packages/design` — light-first tokens as one exported object

**Mechanics as deterministic pure functions** over fixtures — transparent seams where a real model plugs in later, no fake AI:

1. `clusterByEntities(articles)` — group by shared artist / album / date
2. `markLoadedLanguage(text, lexicon)` — return marked spans, not a score
3. `stanceToward(article, claim)` — constrained to favor / against / neutral
4. `buildAmplificationGraph(articles)` — who introduces a frame, who repeats it
5. `blindspotsOf(config, selectedCamps)` — what other camps cover that yours do not

**Sequence** — foundation (workspace + tokens) → core mechanics + tests → Board surface → five mechanic views → verification with screenshots. Every phase ends with a typecheck and a running proof.

**Substitutions** — `deterministic-selection-expo` is 404 on GitHub and absent locally. Its constrained-choice idea comes from local `sentence-selection/packages/core`; the monorepo layout and 5-task discipline come from `constrained-todo`. No further search.

**Explicitly out of scope** — left/center/right coverage percentage, auth, backend, store submission.

## Open questions (defaults chosen, owner can veto)

- Name: PARALLAX retained from the prior mock
- Case study #1: music, via `musicConfig`
- Real ML vs deterministic fixtures: prototype uses deterministic functions with named model seams
