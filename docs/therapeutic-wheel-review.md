# Therapeutic wheel source review

Source: ScienceBasedHealings, the client-supplied four-page reference PDF in
`references/all wheels.pdf`. The original PDF remains outside the public assets
and is excluded from Git. Each page was rendered at high resolution and its text
extraction cross-checked against the visible clockwise segment order.

| PDF page | Activity | Rings (inner to outer) | Category order |
| --- | --- | --- | --- |
| 1 | IFS Parts Mapping Wheel | 3 categories, 30 parts, 30 inner dialogues | Managers, Firefighters, Exiles |
| 2 | Emotion Explorer | 8 primary emotions, 48 related emotions, 96 detailed emotions | Angry, Anxious, Afraid, Happy, Calm, Confused, Sad, Hurt |
| 3 | DBT Skills Wheel | 4 categories, 28 skills, 28 explanations | Distress Tolerance, Emotion Regulation, Interpersonal Effectiveness, Mindfulness |
| 4 | Schema Modes Wheel | 4 categories, 12 modes, 12 core beliefs, 12 associated sections | Healthy Modes, Child Modes, Maladaptive Coping Modes, Dysfunctional Parent Mode |

Content is organized by page in `lib/therapeutic-wheels/`. Each segment has a
hierarchical identifier and source page. Duplicate vocabulary in different
categories is preserved. The source colour families are retained in the wheels;
the surrounding design uses the existing PsyPalette palette. The outer ring
uses abbreviated visual labels where space is constrained, with complete text
in the information panel and accessible segment names.

## Items to confirm with the client

- Confirm permission for the digital adaptation and its ScienceBasedHealings attribution before publication.
- The DBT PLEASE entry prints both "sleep" and "Sleep" and the unusual capitalization "Physical iLlness". These are retained pending confirmation.
- The Schema wheel repeats the same core belief for Healthy Adult and Happy Child. Both are retained.
- The source uses the singular category heading "Dysfunctional Parent Mode". This is retained.
- The Schema source spellings and mode-specific headings are retained.
- Review the clinical and age-appropriate suitability of the DBT descriptions, IFS inner dialogue, schema beliefs, and the expanded emotion vocabulary. The wheel is an educational, therapist-guided preview. No treatment recommendations or diagnostic interpretation are generated.
- The IFS My Parts Map, intensity control, and new preview interface copy are available for client review.

## Preview and account integration

The four-wheel experience is available in development. A separately authorized
protected preview build can set `NEXT_PUBLIC_PSYPALETTE_WHEELS_PREVIEW=true`.
Without that flag, production retains the existing Emotion Explorer and the
three new routes are unavailable. The existing Emotion Explorer resource ID is
preserved.

Apply `supabase/migrations/20261224000000_therapeutic_wheel_resources.sql` to the
intended Supabase project before previewing the three new resource identifiers
with live account favourites and recent resources. This migration registers
resource IDs only. The wheel selections, map, search terms and intensity remain
in component state, with no clinical persistence.

## Automated checks

Run `node --test tests/therapeutic-wheels.test.mjs` to validate the ring counts,
category order, unique identifiers, parent relationships, geometric alignment,
focused category coverage and flagged duplicate source wording.


## Browser verification

The protected preview was exercised in Chrome using a fictional local account.
All four wheels were captured at 1600 × 1000 desktop, 1024 × 1366 iPad portrait,
1366 × 1024 iPad landscape and 390 × 844 mobile. Each wheel also has selected
and focused-state screenshots in the local, ignored `out/wheel-review/` folder.

The browser checks passed segment activation via keyboard, category and item
selection, related-path highlighting, focused view, full-wheel restoration,
zoom, search, reset, list navigation, Session View, touch activation,
reduced-motion styling, clean reload, catalogue access and favourites/recent
resource tracking against the fictional backend. The authentication redirect,
Container Exercise and Leaves on a Stream entry points were smoke-tested.
Live Supabase account preferences require the migration above and were not
tested against real user accounts.

Full-wheel labels are necessarily dense on narrow screens. Focused view, zoom,
list navigation and the complete information panel provide alternate ways to
read the content.
