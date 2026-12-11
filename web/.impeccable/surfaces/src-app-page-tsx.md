---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface: tech watch list (src/app/page.tsx)

Mode: operate. Audience: owner and a few developer colleagues, desktop, quick morning triage. Job: spot which articles are worth reading, domain first, then score; low scores (≤5) dimmed, never hidden. Avoid: gadget, generic template, too dense. Constraints: read-only, latest 100 analyses, French UI, Next.js + shadcn/ui + Tailwind.

## Direction contract

- THESIS: The watch read as a weather bulletin: a vigilance map of domains tells you where to look before you read a line. Refuses the category default of a centred column of identical white badge cards.
- OWN-WORLD: Cool sky-grey ground, near-black ink, white and mist cells divided by one hairline system. Each domain owns one calm colour (violet, teal, blue, pink, ochre, olive, grey) used on its map bar and row swatch; no alarm colours for importance (user rejected red/orange levels). Score is a plain numeral, extrabold for 7+. Hanken Grotesk, hierarchy by size and weight, tabular figures.
- STORY: The visitor picks "Tous" or a domain in the map (filter links, ?domaine=<id>), reads one list sorted by score with the domain swatch on each row, checks publication and analysis dates, opens the original. Low scores stay visible but recede.
- FIRST VIEWPORT: Title left, update time right; full-width strip of eight filter cells ("Tous" + seven domains: colour bar, name, count; current cell white with an ink underline); then ruled rows: score numeral, domain swatch and name, title and summary, source with "Publié le" and "Analysé le" dates right.
- FORM: Weather bulletin with vigilance map, position 7 of the grounded list, seed:3e32667f312699db (re-roll 1).
- FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
