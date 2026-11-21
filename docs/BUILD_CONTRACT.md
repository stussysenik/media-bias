# PARALLAX build contract

Role: the working rules for building this prototype. Distilled from two prompt
collections, deduplicated, and made checkable against this repo.

Date: 2026-11-21

Sources:
- `docs/research/2026-11-21-asgeirtj-prompts.md`
- `docs/research/2026-11-21-x1xhlol-prompts.md`

Each rule below carries its source citation (`repo path:LINE`) and the place it
is enforced here. When a rule and this repo's `ULTIMATE.md` overlap, the stricter
one wins.

## The eight rules

1. **Finish the loop.** Persist to a verified end state; never hand back a
   "next step" you could do yourself.
   Source: `OpenAI/Codex/gpt-6.2-sol.md`; `Cursor Prompts/Agent Prompt 2.0.txt:515`.
   Here: one slice = code + tests + `expo export` + visual proof before verdict.

2. **Act, recommend, one fork.** Decide with available information; give one
   pick and one alternative, never a survey.
   Source: `Anthropic/claude-code/claude-code-fable-5.2.md`.
   Here: topic-agnostic `TopicConfig`, `musicConfig` first; PARALLAX retained.

3. **Smallest correct scope.** "Plan a minimal but CORRECT approach" and "avoid
   fallbacks, edge cases, or features not explicitly requested."
   Source: `Lovable/Agent Prompt.txt:63,79`.
   Here: five pure mechanics in `packages/domain`, no backend, no fake AI call,
   fixtures labelled illustrative.

4. **One design system, hard budgets.** 3–5 semantic colors, max 2 font
   families, no literal hex in components.
   Source: `v0 Prompts and Tools/Prompt.txt:419,447,497`;
   `Lovable/Agent Prompt.txt:206`.
   Here: `packages/design/src/index.ts` is the only token source; components
   import `t`, `s`, `sp`, `r`.

5. **Contrast invariant on every override.** Change the background, change the
   text token with it; body ≥4.5:1, large text ≥3:1.
   Source: `v0 Prompts and Tools/Prompt.txt:427`; `Lovable/Agent Prompt.txt:217`.
   Here: `t.faint` moved to `#6E6E76` for AA on white; dark bands pair light
   text tokens in the same style.

6. **Search before edit; trace the symbol.** "Don't Stop at the First Match";
   run varied greps in parallel and check the parent wrapper first.
   Source: `v0 Prompts and Tools/Prompt.txt:354-389`;
   `Cursor Prompts/Agent CLI Prompt 2025-08-07.txt:66`.
   Here: grep every `tone=`/`Tag`/`AnnotatedText` call site before changing the
   primitive, so token edits propagate to all five views.

7. **Green build gate before done.** Tests, typecheck and export must pass; a
   visual surface also needs a real screenshot.
   Source: `Cursor Prompts/Agent CLI Prompt 2025-08-07.txt:58-59`;
   `Emergent/Prompt.txt:115`; `Windsurf/Tools Wave 11.txt:110`.
   Here: `npm test -- --run`, `npm run typecheck`, `expo export --platform web`,
   then Puppeteer capture at 1280×1400.

8. **Honest evidence, no hedging.** Report the command and exit code; a red
   build is never a hand-off.
   Source: `Anthropic/claude-code/claude-code-fable-5.2.md`;
   `OpenAI/Codex/gpt-6.2-sol.md`.
   Here: verdict cites exit codes, file paths and commit SHAs only.

## Accessibility final gate

Neither collection covers ADHD, dyslexia, attention impairment, or reading
order (`x1xhlol`: no file in 94; reduced motion once, `Emergent/Prompt.txt:409`).
These are added here as the last gate, in the order a reader scans:

- **One thing per row.** Each view row splits into an identity zone (mark +
  outlet + frame + stance) above a reading zone (headline). Nothing crammed
  into narrow side columns — `apps/mobile/app/(tabs)/patterns.tsx`.
- **Polarity is never colour-only.** `stanceMark` adds `+ / − / =` to every
  stance tag; loaded-language spans carry the same sign —
  `packages/design/src/index.ts`, `apps/mobile/src/ui.tsx`.
- **Reading ramp.** `reading` (15px / 24px line-height / 0.1 tracking) on all
  prose, left-aligned, no justification — `packages/design/src/index.ts`.
- **Named controls.** Every Pressable has `accessibilityRole`, `accessibilityLabel`
  and selected state; outlet marks are labelled images — `apps/mobile/src/ui.tsx`.
- **Stable 2D order.** Two columns max, numbered lenses 01–04, and a scan hint
  that states left-to-right-then-down — `apps/mobile/app/(tabs)/patterns.tsx`.
- **Contrast + motion.** AA tokens on white; honour `AccessibilityInfo.isReduceMotionEnabled()`
  before any animation. No animation has been added to the prototype yet.

## Verification commands

```sh
npm test -- --run
npm run typecheck
cd apps/mobile && ./node_modules/.bin/expo export --platform web --output-dir /private/var/folders/7c/76yhd2613nn5c9y_h7ksv5vm0000gn/T/opencode/parallax-web2
```

Visual proof: capture `/`, `/lens`, `/answer`, `/graph`, `/patterns` at
1280×1400 into `docs/mocks/<date>-<slug>/`, then view each shot before the verdict.
