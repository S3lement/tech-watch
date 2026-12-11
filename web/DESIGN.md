---
name: Tech Watch
description: A personal tech watch read as a weather bulletin, one score-sorted list filtered by domain.
colors:
  sky-ground: "#f4f7fa"
  ink: "#111a24"
  zone-white: "#ffffff"
  mist: "#e9eef3"
  slate-muted: "#556170"
  hairline: "#d3dbe3"
  night-ground: "#111a24"
  night-mist: "#151f2a"
  night-zone: "#263446"
  night-hairline: "#2a3643"
  night-ink: "#e9eef3"
  night-slate: "#93a1b1"
  domain-llm: "#7c5cdb"
  domain-dev: "#0e9f8e"
  domain-infra: "#3b6fd8"
  domain-securite: "#d9488b"
  domain-hardware: "#c9822b"
  domain-business: "#5e8c31"
  domain-autre: "#8a94a3"
typography:
  display:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  score:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "\"tnum\""
  score-plain:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "\"tnum\""
  title:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.375
  body:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label-strong:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
rounded:
  xs: "2px"
spacing:
  hairline: "1px"
  swatch-gap: "6px"
  zone-gap: "8px"
  zone-pad: "14px"
  row-y: "16px"
  block-gap: "24px"
  page-x: "24px"
  page-x-md: "40px"
components:
  filter-cell:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink}"
    padding: "14px"
  filter-cell-hover:
    backgroundColor: "{colors.zone-white}"
  filter-cell-current:
    backgroundColor: "{colors.zone-white}"
    textColor: "{colors.ink}"
  domain-bar:
    rounded: "{rounded.xs}"
    height: "6px"
  domain-swatch:
    rounded: "{rounded.xs}"
    size: "10px"
  article-row:
    textColor: "{colors.ink}"
    padding: "16px 0"
  article-row-low:
    textColor: "{colors.slate-muted}"
---

# Design System: Tech Watch

## Overview

**Creative North Star: "The Vigilance Bulletin"**

The page reads like a weather service's morning bulletin: a full-width map of domain cells across the top tells you where the news is before you read a line, and doubles as the filter. Below it, one ruled list sorted by score. A cool sky-grey ground carries mist and white cells divided by a single hairline system; near-black ink does the talking.

Colour names a domain, never an alarm. Each of the seven domains owns one calm hue that appears only on its map bar and its row swatch; importance is carried by the score numeral's weight, not by colour. Low scores stay visible but recede. The system refuses the category default of a centred column of identical white badge cards, and it carries no imagery or brand assets beyond its one logo.

**Key Characteristics:**
- One family (Hanken Grotesk), hierarchy by size and weight, tabular score figures.
- Seven domain colours, one per domain, on small marks only; everything else is ink, slate, mist or hairline.
- Score is a plain numeral: extrabold for 7 and above, medium below.
- Cells and rows are separated by 1px hairlines, not shadows or cards.
- Light theme, with a dark theme in the logo's ink that follows the system setting or the header's theme button.

## Colors

A cool, nearly colourless bulletin sheet where the only saturated pixels are small domain marks.

### Primary
- **Ink** (#111a24): title, scores, article titles, the "Tous" bar, the current filter's underline, and the focus ring.

### Neutral
- **Sky Ground** (#f4f7fa): page background.
- **Zone White** (#ffffff): the current filter cell, and any filter cell on hover.
- **Mist** (#e9eef3): resting filter cells, at 60% over the hairline gutter.
- **Slate** (#556170): secondary text (update time, counts, dates) and the whole text of low-score rows.
- **Hairline** (#d3dbe3): every 1px divider, the map's gutters and frame, row rules, and the bar of an empty domain.

### Domain
- **LLM violet** (#7c5cdb), **Dev teal** (#0e9f8e), **Infra blue** (#3b6fd8), **Sécurité pink** (#d9488b), **Hardware ochre** (#c9822b), **Business olive** (#5e8c31), **Autre grey** (#8a94a3): one per domain, on its map bar and row swatch.

### Named Rules
**The Colour Names the Domain Rule.** A domain colour identifies a domain and nothing else: map bars and row swatches, always beside the domain's name. It never encodes score, never colours text, links or content backgrounds. The sanctioned exceptions are text selection (Infra blue under white text) and the logo's Dev teal swatch.

**The No Alarm Rule.** Importance is never signalled by a red/orange/yellow/green scale. The score numeral and its weight carry importance; the palette stays calm.

### Dark theme
Follows `prefers-color-scheme` until the visitor picks a theme with the header's icon button after the update time (a 20px Lucide moon to go dark, a sun to go light, in Slate turning Ink on hover, labelled for screen readers), kept in a `theme` cookie. The same bulletin at night, built from the logo's ink: **Night Ground** (#111a24) page, **Night Mist** (#151f2a) resting cells, **Night Zone** (#263446) current and hovered cells, **Night Hairline** (#2a3643) dividers, **Night Ink** (#e9eef3) text and focus ring, **Night Slate** (#93a1b1) secondary text. Domain colours and the selection colour are unchanged. The header logo gets a 1px Night Hairline ring so its ink tile does not dissolve into the ground.

## Typography

**Font:** Hanken Grotesk (Google Fonts via `next/font`, exposed as `--font-sans`), sans-serif fallback. A plain, slightly warm grotesque that stays legible small and turns assertive at 800.

### Hierarchy
- **Display** (800, 1.875rem, tight tracking): the page title only.
- **Score** (800, 1.5rem, leading 1, tabular figures): scores of 7 and above. **Score plain** (500, same size): scores of 6 and below.
- **Title** (700, 1.0625rem, snug leading): article titles, linked to the original, underline on hover (3px offset).
- **Body** (400, 1rem, 1.5): summaries, capped at 74ch and clamped to 2 lines, Ink at 85% in normal rows. Filter cell names use body size at 700, tight leading.
- **Label** (400, 0.875rem): counts and dates, in Slate. **Label strong** (500): the domain name beside its swatch and the source name (Ink at 85%).

**The Weight Not Ornament Rule.** Hierarchy is size and weight in the one family. No second typeface, no uppercase tracked labels above headings.

## Layout

A single column capped at 72rem, 24px side padding rising to 40px from md (768px), 32px/40px vertical padding. Header, map and list are 24px apart.

- **Header:** title left, "Mis à jour le …" right on a shared baseline, wrapping on narrow screens.
- **Filter map:** eight cells ("Tous" + seven domains, fixed domain order), 2 columns on mobile, 4 from sm (640px), 8 from lg (1024px). Gutters are a 1px gap showing Hairline behind the cells, inside a 1px Hairline frame.
- **List:** one list, sorted by score, newest first among equal scores. Each row is a grid of score column and content: 3rem + 1fr with a 16px gutter on mobile, 4rem + 1fr with a 24px gutter from md.

## Elevation & Depth

Flat. No elevation shadows; separation comes from the sky-grey ground, the mist/white cell contrast and hairline rules. The one shadow in the build is not depth: a 2px inset Ink line at the bottom of the current filter cell, acting as an underline. Interaction is a fill change only (cell to Zone White, 150ms).

## Shapes

Rectangles with hairline edges. The only rounding is 2px on domain marks (bars and swatches); cells, rows and the page have square corners.

**The One Hairline Rule.** Every division is a 1px Hairline line. The only heavier line is the 2px Ink underline marking the current filter. No other borders, no boxed cards.

## Components

### Logo
An Ink tile (1.5/32 corners) holding one article row in miniature: a Dev teal swatch, a white title bar and two white summary bars at 55%. Source: `src/app/icon.svg` (the favicon), inlined at 28px before the page title, 12px gap. The logo's teal is the one use of a domain colour away from its domain name.

### Filter cell (signature)
The bulletin map's cell, a link to `/?domaine=<id>` ("Tous" links to `/`). 14px padding, 8px internal gap, stacking a 6px bar in the domain colour (Ink for "Tous"), the name (700), and an article count. Resting: Mist at 60%, count in Slate. Hover: Zone White. Current (`aria-current="page"`): Zone White, count in Ink, 2px Ink underline. Empty domains read "Rien", keep a Hairline bar, and are not links.

### Domain tag
A 10px square swatch with 2px corners in the domain colour, 6px before the domain name (label strong). At 50% opacity in low-score rows.

### Article row
A ruled row (16px vertical padding, Hairline rule below): score numeral (with screen-reader "sur 10"); then domain tag, title, one Slate meta line "Source · publié le jj/mm à hh:mm · analysé le jj/mm à hh:mm" (source at 500), and the summary clamped to 2 lines. Rows scoring 5 or less switch all text to Slate and dim the swatch: dimmed, never hidden.

### Focus and selection
`:focus-visible` draws a 2px Ink outline with 2px offset on every interactive element; selection is Infra blue (#3b6fd8) under white text.

## Do's and Don'ts

### Do:
- **Do** use a domain colour only on that domain's bar (6px) and swatch (10px), always beside its name.
- **Do** carry importance with the score numeral: 800 for 7 and above, 500 below, 1.5rem tabular figures.
- **Do** separate cells and rows with 1px Hairline (#d3dbe3); mark the current filter with Zone White and a 2px Ink underline.
- **Do** build hierarchy in Hanken Grotesk with size and weight only.
- **Do** dim low scores (5 and below) to Slate (#556170) with a 50% swatch rather than hiding them.

### Don't:
- **Don't** use alarm-style red/orange/yellow/green colours to signal importance; the user rejected them.
- **Don't** colour text, links, headings or content backgrounds with a domain colour.
- **Don't** wrap articles in shadowed or rounded cards; rows are ruled, not boxed.
- **Don't** add elevation shadows; the system is flat.
- **Don't** add a second typeface, uppercase eyebrow labels, or icon glyphs as decoration. The theme button's sun and moon are the one functional icon.
- **Don't** round anything beyond the 2px corners of domain marks.
