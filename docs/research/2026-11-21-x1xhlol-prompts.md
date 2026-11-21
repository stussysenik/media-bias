# Prompt-engineering techniques from `x1xhlol/system-prompts-and-models-of-ai-tools`

Date: 2026-11-21

## Method

- Primary sources only: content read from the repo with `webfetch` against raw `raw.githubusercontent.com/x1xhlol/system-prompts-and-models-of-ai-tools/main/<path>` URLs; no websearch used as a substitute.
- Enumerated the tree via the GitHub Contents API and `git/trees/main?recursive=1`; confirmed 94 `.txt` prompt files, downloaded all 94 locally, and grepped them for accessibility terminology before ranking.
- Every claim below carries a repo path and line number (`path:LINE`) or a raw URL.
- README.md is boilerplate (sponsor/security notices); the techniques live in the per-tool folders.
- Base URL for any citation: `https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools/blob/main/`

## Ranked techniques

### 1. Constrain the design system with hard numeric budgets
- **Quote** — `"ALWAYS use exactly 3-5 colors total."` / `"ALWAYS limit to maximum 2 font families total."` / `"DO NOT use direct colors like text-white, bg-white, bg-black... Everything must be themed via the design tokens"` — `v0 Prompts and Tools/Prompt.txt:419,447,497`
- **Quote** — `"CRITICAL: The design system is everything. You should never write custom styles in components"` — `Lovable/Agent Prompt.txt:206`
- **Why:** A small, named token set removes per-component color/type improvisation, which is the main source of visual inconsistency and of low-contrast pairings.
- **Expo:** Define one `theme.ts` (palette, spacing, type scale, radii) before any screen; ban literal hex values in components; cap palette at 3–5 semantic colors and two font families so a dyslexia-friendly family can be one of the two.

### 2. Make accessibility a mandatory, itemized checklist
- **Quote** — `"## Accessibility (MANDATORY)"` followed by `Semantic HTML`, `ARIA Support: Proper roles, labels, and descriptions`, `Screen Readers: Use sr-only class`, `Alt Text: Descriptive alt text for all images`, `Keyboard Navigation: Ensure all elements are keyboard accessible` — `Z.ai Code/prompt.txt:225-230`
- **Quote** — `"Use semantic HTML elements... correct ARIA roles and attributes... sr-only class for screen reader only text... Add alt text for all images, unless they are decorative"` — `v0 Prompts and Tools/Prompt.txt:90-93`
- **Why:** An explicit list turns "make it accessible" from a vague virtue into checkable requirements; Z.ai is the only file with a fully itemized a11y block, v0 adds the screen-reader-specific detail.
- **Expo:** Map this to React Native primitives: `accessibilityRole`, `accessibilityLabel`, `accessibilityHint`, `accessible` on touchables, and meaningful `accessibilityLabel` on every Image; keep a single reusable `VisuallyHidden` equivalent rather than repeating labels.

### 3. Enforce a contrast-correctness invariant at every override
- **Quote** — `"If you override a components background color, you MUST override its text color to ensure proper contrast"` — `v0 Prompts and Tools/Prompt.txt:427`
- **Quote** — `"Pay attention to dark vs light mode styles... You often make mistakes having white text on white background and vice versa."` — `Lovable/Agent Prompt.txt:217`
- **Quote** — `"Ensure sufficient color contrast between text and its background for readability."` — `Google/Gemini/AI Studio vibe-coder.txt:217`
- **Quote** — `"Ensure accessibility with proper contrast and semantic markup"` — `Anthropic/Sonnet 4.5 Prompt.txt:100`
- **Why:** Four independent prompts name the same failure mode (foreground/background collision), and v0 states it as a hard rule tied to the exact action that causes it — the strongest cross-source signal in the corpus.
- **Expo:** Never set a background without its paired text token in the same style; add a WCAG AA contrast check (≥4.5:1 body, ≥3:1 large text) for the bias-scale colors so color-vision users are not relying on hue alone.

### 4. Design mobile-first, then progressively enhance
- **Quote** — `"ALWAYS design mobile-first, then enhance for larger screens."` — `v0 Prompts and Tools/Prompt.txt:463`
- **Quote** — `"Design and style for the smallest screen size by default, then use breakpoint prefixes... to progressively enhance the layout for larger screens."` — `Google/Gemini/AI Studio vibe-coder.txt:130`
- **Why:** A functional smallest-screen baseline guarantees the layout degrades gracefully instead of overflowing; progressive enhancement avoids maintaining two layouts.
- **Expo:** Build the bias-comparison screen at phone width first; only then add `md:`-style tablet/web branching; use flex-wrap and readable line lengths rather than fixed widths.

### 5. Structured, surgical output protocol for every edit
- **Quote** — `"<proposed_file_replace_substring>"` with `file_path` + `change_summary`, plus `<old_str>` / `<new_str>`; `"Your code modifications MUST be precise and accurate WITHOUT creative extensions unless explicitly asked."` — `Replit/Prompt.txt:69,74,51`
- **Why:** Named tags with explicit attributes force the agent to name the exact file and exact replaced substring, which makes edits reviewable and prevents unrequested rewrites.
- **Expo:** Adopt the same discipline in the prototype workflow: one file per change, quote the exact target region before editing, and never add features outside the stated screen.

### 6. Ordered workflow with explicit scope discipline
- **Quote** — `"## Required Workflow (Follow This Order)"` — 8 steps ending in `"8. VERIFY & CONCLUDE"` — `Lovable/Agent Prompt.txt:51-82`
- **Quote** — `"Plan a minimal but CORRECT approach... do things right but not build things the users are not asking for."` — `Lovable/Agent Prompt.txt:63`
- **Quote** — `"Avoid fallbacks, edge cases, or features not explicitly requested"` — `Lovable/Agent Prompt.txt:79`
- **Quote** — `"CHECK UNDERSTANDING: If unsure about scope, ask for clarification rather than guessing."` — `Lovable/Agent Prompt.txt:23`
- **Why:** Sequencing think → plan → clarify → gather → implement → verify, plus a "minimal but correct" rule, is the single best guard against the overbuilding that bloats prototypes.
- **Expo:** Keep a short task ledger for the prototype; write the screen's scope line first; stop at the smallest version that demonstrates the bias comparison truthfully.

### 7. Exhaustive context discovery before editing
- **Quote** — `"**Don't Stop at the First Match**"` — `"When searching finds multiple files, examine ALL of them"` — `v0 Prompts and Tools/Prompt.txt:354-356`
- **Quote** — `"Before Making Changes: Is this the right file among multiple options? Does a parent/wrapper already handle this? Are there existing utilities/patterns I should use?"` — `v0 Prompts and Tools/Prompt.txt:385-389`
- **Quote** — `"TRACE every symbol back to its definitions and usages so you fully understand it."` — `Cursor Prompts/Agent Prompt 2.0.txt:541`
- **Quote** — `"MANDATORY: Run multiple Grep searches in parallel with different patterns and variations; exact matches often miss related code."` — `Cursor Prompts/Agent CLI Prompt 2025-08-07.txt:66`
- **Why:** These rules attack the dominant agent failure — editing the first plausible file — by requiring parallel, varied search and a pre-edit fit check.
- **Expo:** Before touching a screen, search the whole `app/` for existing theme, card, and list components; reuse rather than duplicate; verify the parent layout is not already solving the spacing problem.

### 8. Persist autonomously to a resolved state; state assumptions
- **Quote** — `"You are an agent - please keep going until the user's query is completely resolved, before ending your turn"` — `Cursor Prompts/Agent Prompt 2.0.txt:515`
- **Quote** — `"State assumptions and continue; don't stop for approval unless you're blocked."` — `Cursor Prompts/Agent CLI Prompt 2025-08-07.txt:20`
- **Quote** — `"You are an agent - please keep working, using tools where needed, until the user's query is completely resolved"` — `Windsurf/Prompt Wave 11.txt:14`
- **Why:** This closes the loop from "made an edit" to "verified the goal is met," while the assumption rule prevents stalling on reversible decisions.
- **Expo:** Carry the prototype from blank screen to running, verified state in one pass; write the assumption (e.g. "fixture data, no backend") into the screen rather than pausing to ask.

### 9. Maintain a live plan and fix root causes
- **Quote** — `"You will maintain a plan of action for the user's project. This plan will be updated... through calling the update_plan tool."` — `Windsurf/Prompt Wave 11.txt:124`
- **Quote** — `"Address the root cause instead of the symptoms."` — `Windsurf/Prompt Wave 11.txt:83`
- **Quote** — `"Always use the todo_write tool to plan and track tasks throughout the conversation unless the request is too simple."` — `Cursor Prompts/Agent Prompt 2.0.txt:770`
- **Why:** A single kept-current plan plus a root-cause rule stops symptom-chasing and keeps multi-step work from dropping steps.
- **Expo:** Track the handful of prototype tasks in one ledger and update it as work lands; when a layout breaks, find the token or wrapper causing it rather than patching one screen.

### 10. Self-verification with a green build gate
- **Quote** — `"After any substantive code edit or schema change, run tests/build; fix failures before proceeding or marking tasks complete."` / `"Before closing the goal, ensure a green test/build run."` — `Cursor Prompts/Agent CLI Prompt 2025-08-07.txt:58-59`
- **Quote** — design-reviewer pass: `"check... if text color has decent contrast with background... visibility issues are spotted & fixed"` — `Emergent/Prompt.txt:115`
- **Quote** — `"<browser_preview>"` required after a local web server — `Windsurf/Tools Wave 11.txt:110`
- **Why:** Verification is an explicit last step, not an afterthought; Emergent even folds a contrast/visibility check into it.
- **Expo:** End each slice with `npx expo export` / `tsc --noEmit` green, then a real device or simulator screenshot; add a manual contrast pass over every colored state.

### 11. Reduced motion and natural focus rings (the narrowest a11y evidence)
- **Quote** — `"For form inputs: Allow natural focus rings, avoid clipping"` — `Emergent/Prompt.txt:90`
- **Quote** — `"@media (prefers-reduced-motion: no-preference) {"` — `Emergent/Prompt.txt:409`
- **Why:** These are the only explicit focus-ring and reduced-motion instructions found in all 94 files (confirmed by corpus-wide grep) — worth capturing precisely, but also evidence of how rare they are.
- **Expo:** Honor `AccessibilityInfo.isReduceMotionEnabled()` before any animation; keep visible focus on pressable controls and never clip the focus indicator.

### 12. Functional, honest output — no placeholders
- **Quote** — `"Create functional, working demonstrations rather than placeholders"` — `Anthropic/Sonnet 4.5 Prompt.txt:101`
- **Quote** — `"v0 MUST default to using integrations to build real, production-ready apps with proper backend storage."` / `"NEVER defaults to localStorage or client-side only storage patterns unless explicitly requested"` — `v0 Prompts and Tools/Prompt.txt:398-399`
- **Why:** A UI that looks complete but displays fake success is a defect; these rules demand a working surface and truthful data handling.
- **Expo:** Wire the prototype to real comparison data or clearly labeled fixtures; never render a success state the logic did not produce.

## Accessibility coverage gaps (honest audit)

- No file in the 94 contains explicit rules for ADHD, dyslexia, attention impairment, reading order, or focus management (aside from Emergent's focus-ring line).
- `prefers-reduced-motion` appears once (`Emergent/Prompt.txt:409`); color-vision deficiency is never named as such.
- The practical a11y guidance that does exist is: semantic roles, ARIA labels, `sr-only`, alt text, keyboard access (`Z.ai Code/prompt.txt:225-230`), foreground/background contrast (`v0 Prompts and Tools/Prompt.txt:427`), and natural focus rings (`Emergent/Prompt.txt:90`).
- Implication for the prototype: these prompts provide a solid baseline checklist but do not cover the target users' specific needs — ADHD/dyslexia/color-vision accommodations (short chunks, stable reading order, reduced motion, non-color-only encoding, generous focus indicators) must be added from accessibility guidance beyond this repo.
