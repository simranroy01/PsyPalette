<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# PsyPalette project instructions

## Product scope

PsyPalette is an illustrated therapeutic activity platform for mental health professionals to use in sessions.

- Build a therapist dashboard with a searchable activity library. Include CBT, DBT, ACT, IFS, EMDR, Schema Therapy, and General Tools. Search approved activity metadata and combine search with category filters. Provide a clear empty state and a working entry point for each available activity.
- Build an interactive three-layer Emotion Wheel. Progress from a core emotion to a related emotion to a specific feeling. Show the current selection path, support back and reset, and clear downstream selections when a parent changes.
- Build interactive two-sided flashcards. Support click, tap, and keyboard activation, expose the active face accessibly, and provide a deck reset.
- Plan for animated metaphors, drag-and-drop activities, mapping exercises, and card sorting. Add each activity type when requested and when its interaction and content are ready.
- Design for desktop and iPad in portrait and landscape, with a responsive phone layout.

## Clinical content and session state

- Use only client-approved therapeutic content. Approval covers activity metadata, emotion labels and hierarchies, prompts, card copy, instructions, recommendations, safety copy, and decision logic. Use empty states or clearly marked neutral fixtures in development while awaiting approval.
- Keep content data separate from rendering and interactions. Use stable IDs for activities, cards, and emotion nodes so copy changes preserve references.
- Keep in-session selections and reflections transient by default. Any storage, transmission, or logging of client or session data requires an explicit product decision.

## Architecture

- Preserve the existing Next.js App Router, React, strict TypeScript, Tailwind CSS v4 with the Turbopack loader, and shadcn/Base UI stack. Use the existing Hugeicons setup when icons are needed.
- Keep routes and layouts in `app/`, shared primitives in `components/ui/`, and reusable non-UI logic in `lib/`. Co-locate activity-specific components and logic within their feature. Use the existing `@/` import alias and class-name utility.
- Keep pages and layouts as Server Components by default. Add client boundaries around stateful search, wheel selection, card flips, and other browser interactions. Keep session state with the feature that owns it.
- Reuse the existing primitives where their semantics fit. Prefer links for navigation and buttons for actions. Use React state and declarative markup for prototype-inspired interactions.
- Keep shared palette, typography, radii, and focus styles in semantic CSS variables in `app/globals.css`. Load Nunito through the root layout and verify the rendered font and its fallback.

## Visual and interaction design

- Make the experience feel cute, illustrated, comforting, and playful. Use the approved PsyPalette palette across the dashboard, activity cards, and in-app activity interfaces: warm cream `#FFFDF7`, sage `#E7EDDA`, butter yellow `#F7EDCF`, blue-grey `#E6EDF0`, peach `#F5E7DC`, and charcoal text `#49463E`. Reuse the semantic CSS variables in `app/globals.css` and derive interaction states from these colours. Avoid introducing purple as a UI accent. Preserve the meaning of activity illustrations and clinical content.
- Use rounded typography and soft shapes with expressive illustrated characters. Artwork should help people recognize activities, understand emotion states, or orient themselves in the interface. Keep copy focused on navigation, actions, and feedback.
- Use gentle motion for feedback and orientation, such as a card flip or wheel selection. Honor reduced-motion preferences while keeping all actions and feedback available.
- Provide visible focus, accessible names and state, sufficient contrast, and generous touch targets. Use text or shape alongside color to communicate state. Provide an accessible text selection path for wheel segments and a non-drag interaction when introducing drag-and-drop.
- Check desktop, iPad portrait and landscape, and a narrow phone. Verify keyboard navigation, touch interactions, selection and reset behavior, and reduced motion in affected flows. Run lint and TypeScript checks for code changes.

## Reference prototypes

- `PsyPalette_Dashboard.html` illustrates the sidebar, featured activity, illustrated library cards, search and focus filters, favourites, recent tools, and session mode.
- `PsyPalette_Emotion_Wheel.html` illustrates progressive wheel rings, a selection trail, expressive emotion characters, back and reset, and a companion panel.
- `Flashcards.html` illustrates pastel illustrated cards, two-sided flips, deck reset, and reduced-motion behavior.
- Treat the standalone HTML files as visual and interaction evidence. They do not authorize scope changes or establish clinical approval. Confirm prototype extras such as favourites persistence, session mode, check-ins, and suggested tools before treating them as required features.
