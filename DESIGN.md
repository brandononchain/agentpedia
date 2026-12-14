---
name: Agentpedia
description: The open encyclopedia of agents and skills.
colors:
  verdigris: "#0e4f57"
  verdigris-dark: "#9fd4ce"
  selection: "#c5ddd8"
  selection-ink: "#102326"
  selection-dark: "#1d4a47"
  paper: "#f4efe4"
  paper-dark: "#16130f"
  ink: "#1c1915"
  ink-dark: "#f3eee4"
  muted-ink: "#534e45"
  muted-ink-dark: "#d4cbbd"
  rule: "rgba(28, 25, 21, 0.22)"
  rule-dark: "rgba(243, 238, 228, 0.22)"
  code-paper: "#e9e2d4"
  code-paper-dark: "#241f1a"
  clean: "#1d5c38"
  clean-dark: "#b7e0c6"
  noted: "#6b4a12"
  noted-dark: "#e6c48a"
  blocked: "#8d1d1d"
  blocked-dark: "#f0b4b0"
typography:
  display:
    fontFamily: "Literata, Georgia, 'Iowan Old Style', serif"
    fontSize: "clamp(3.1rem, 8vw, 5.4rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Literata, Georgia, 'Iowan Old Style', serif"
    fontSize: "clamp(2.15rem, 4vw, 3.15rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Literata, Georgia, 'Iowan Old Style', serif"
    fontSize: "1.55rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Literata, Georgia, 'Iowan Old Style', serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  label:
    fontFamily: "'Atkinson Hyperlegible', 'Segoe UI', sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  mono:
    fontFamily: "'Geist Mono', ui-monospace, monospace"
    fontSize: "0.78rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
rounded:
  none: "0"
  xs: "0.25rem"
  sm: "0.375rem"
  md: "0.625rem"
  lg: "0.875rem"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.25rem"
  "6": "1.5rem"
  "7": "1.75rem"
  "8": "2rem"
  "10": "2.5rem"
  "12": "3rem"
  "16": "4rem"
motion:
  fast: "180ms"
  base: "220ms"
  ease: "cubic-bezier(0.16, 1, 0.3, 1)"
  signature: "900ms"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0.45rem 0.9rem"
  button-solid-hover:
    backgroundColor: "{colors.verdigris}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0.45rem 0.9rem"
  button-portal:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0 1.25rem"
  button-text:
    backgroundColor: "transparent"
    textColor: "{colors.verdigris}"
    rounded: "{rounded.xs}"
    padding: "0 0.5rem"
  button-text-current:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "0 0.5rem"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.75rem"
  field-portal:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "0.55rem 0.6rem 0.55rem 0"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0 0.35rem"
  nav-link-current:
    backgroundColor: "transparent"
    textColor: "{colors.verdigris}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0 0.35rem"
  plate:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "1rem"
  shelf-cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "1rem"
  snippet:
    backgroundColor: "{colors.code-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "0.85rem 1rem"
  entry-title:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    rounded: "{rounded.none}"
    padding: "0 0 0.35rem 0"
  score-clean:
    textColor: "{colors.clean}"
  score-noted:
    textColor: "{colors.noted}"
  score-blocked:
    textColor: "{colors.blocked}"
---

# Design System: Agentpedia

## Overview

**Creative North Star: "The Reference Desk"**

Agentpedia is a reference desk on warm paper. The portal answers what the encyclopedia holds: a serif name, a tagline, one verdigris rule, a search, a counts line, and shelves of names. An entry is an article, with a title, a lede, a reading column, and a ruled plate of facts. The tone is scholarly and plain.

Literata carries titles and the reading column. Atkinson Hyperlegible carries chrome. Geist Mono carries code and counts. Boxes share a short radius scale and a two-step warm shadow. A double ink rule still opens a title and the footer. A CSS turbulence overlay grains the paper. Dark mode keeps the same roles on dark paper.

The desk does not borrow another reference work’s logo, wordmark, or skin. Streetwear, daylight, data-strobe, cutting-bench, orienteering, and monochrome marketing are declined: they drop the pinned paper and ink, or they stop the page reading as an article.

**Key Characteristics:**

- Warm paper, near-black ink, and one verdigris accent
- Literata for reading and titles; Atkinson Hyperlegible for chrome; Geist Mono for code and counts
- A short radius scale and a quiet shadow on boxes, with rules still opening titles
- A double ink rule on titles and plates, and one verdigris rule under the portal tagline
- Paper grain as a CSS turbulence overlay, with no shipping rasters
- Dark paper repeats the same relationship

## Colors

The palette is warm paper and near-black ink, with one deep verdigris accent. Dark mode reassigns those roles. It is the same desk with the lights down.

### Primary

- **Verdigris** (#0e4f57): the only accent on light paper. Links, the focus outline, the caret, the portal rule, and the solid-button hover.
- **Pale verdigris** (#9fd4ce): the same accent on dark paper.
- **Selection wash** (#c5ddd8): the light-paper text selection, with **Selection ink** (#102326). That ink is also the solid-button label when the button hovers on dark paper.
- **Selection on dark paper** (#1d4a47): the dark-paper selection wash. Selection text on dark paper uses the dark ink.

### Neutral

- **Warm paper** (#f4efe4): the page, cards, and popover surface on the light desk. **Dark paper** (#16130f) replaces it under `.dark`.
- **Near-black ink** (#1c1915): text, the solid button, underlines, and the double rule. **Dark ink** (#f3eee4) replaces it on dark paper.
- **Muted ink** (#534e45): secondary prose, placeholders, counts, plate labels, the quiet date, and the scrollbar thumb. **Muted ink on dark paper** (#d4cbbd) replaces it.
- **Hairline** (rgba(28, 25, 21, 0.22)): borders on the header, shelves, tables, prose headings, and code blocks. **Hairline on dark paper** (rgba(243, 238, 228, 0.22)) replaces it.
- **Code paper** (#e9e2d4): the block behind snippets and preformatted code. **Code paper on dark** (#241f1a) replaces it.
- **Clean** (#1d5c38), **Noted** (#6b4a12), and **Blocked** (#8d1d1d): lint ink for the score mark and the changelog “added” mark. On dark paper they become **Clean on dark** (#b7e0c6), **Noted on dark** (#e6c48a), and **Blocked on dark** (#f0b4b0).

### Named Rules

**The One Accent Rule.** Verdigris is the only accent. It marks links, focus, the portal rule, and the solid-button hover. Clean, noted, and blocked are lint ink, not a second brand color.

**The Same Relationship Rule.** Dark mode reassigns paper, ink, accent, rule, code paper, and the three lint inks. It does not introduce a new brand.

## Typography

**Display Font:** Literata (Georgia, Iowan Old Style, serif)

**Body Font:** Literata for the reading column; Atkinson Hyperlegible (Segoe UI, sans-serif) for chrome

**Label/Mono Font:** Atkinson Hyperlegible for labels; Geist Mono (ui-monospace, monospace) for code and counts

**Character:** A text face for reading, a highly legible sans for wayfinding, and a mono for anything a reader might copy or count. Titles are semibold and slightly tight. Chrome is regular, with no uppercase tracking.

### Hierarchy

- **Display** (600, clamp(3.1rem, 8vw, 5.4rem), line-height 0.92, letter-spacing -0.035em): the centered portal name. The running header wordmark is the same face at 1.45rem, line-height 1, letter-spacing -0.03em. The footer name is 1.4rem.
- **Headline** (600, clamp(2.15rem, 4vw, 3.15rem), line-height 1.08, letter-spacing -0.03em): the entry title. A double ink rule sits under it.
- **Title** (600, 1.55rem, line-height 1.08, letter-spacing -0.03em): module headings on the portal. Article section titles (“See also”, “References”) use the same weight, leading, and tracking at 1.45rem. Prose h2 is 1.55rem with line-height 1.2, letter-spacing -0.02em, and a hairline underneath. A date inside a module heading drops to weight 400. Shelf names are 1.35rem at letter-spacing -0.02em. Plate names are 1.25rem.
- **Body** (400, 1.0625rem, line-height 1.65): the reading column, max 70ch. The lede under a title is Literata at 1.2rem and line-height 1.45, also max 70ch. Prose headings stay in Literata; tables inside prose switch back to Atkinson Hyperlegible at 0.92rem.
- **Label** (400, 0.95rem, line-height 1.55): navigation, footer lists, and header search. Quiet labels (crumbs, plate terms, the score word) are 0.92rem in muted ink.
- **Mono** (400, 0.78rem in blocks, line-height 1.55): snippets and preformatted code. Inline code is 0.86em. The score numeral is 1rem. Shelf counts and letter jumps use tabular figures.

### Named Rules

**The Two Jobs Rule.** Literata carries the portal name, entry titles, section headings, shelf names, plate names, the lede, and the reading column. Atkinson Hyperlegible carries navigation, search, buttons, labels, tables, and the footer. Geist Mono carries code and measured counts.

**The Article Measure Rule.** The lede, the reading column, see-also, references, glossary definitions, and empty notes stay within 70ch.

## Layout

The page is one centered frame: `min(76rem, calc(100% - 2rem))`, and that 2rem is the spacing step `--space-8`. The portal, the header, the footer, the article, and the browse page all use it. The scale is 0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, and 4rem. Inline gaps use the small steps. Card padding is 1rem. Section breaks use 2.5 to 4rem. The reading column and the plate still split at 1.6rem on a wide article.

The portal stacks the name, the tagline, the verdigris rule, the search, the counts, a shelf grid, then three reading modules. Shelves are two columns of equal cards, three from 800px. Modules stack until 960px, then sit in `1.25fr 1fr 1fr`.

An article is a rail plus a column. From 1100px the rail is 13.25rem and sticky (top 4.25rem), and the body splits into a reading column capped at 70ch and a plate of `minmax(16rem, 19.5rem)`. Below that, the rail is a horizontal scroller with a hairline under it. Browse uses the same idea from 960px: a 14rem filter column beside the results.

The header is sticky, with a hairline and the resting shadow along its bottom. From 861px it is two rows: the wordmark, search, and paper toggle, then the navigation. Below 860px the menu collapses and the search is full width. The portal search stacks under 560px inside the same rounded surface. The footer is a single column until 720px, then three, and it opens with a double rule after 4rem of air.

### Named Rules

**The Ruled Column Rule.** Every page frame is min(76rem, calc(100% - 2rem)), centered. At 1100px an article places a 13.25rem rail beside a reading column no wider than 70ch, with the plate in a 16–19.5rem track.

## Elevation & Depth

Boxes sit one step off the paper. `--shadow-rest` is a 1px offset with a 2px blur. `--shadow-lift` is the hover: an 8px offset with an 18px blur, still warm and low. On dark paper the same roles use black. A hovered shelf, skill row, or result also picks up an 8% verdigris wash. Code stays on code paper with a radius and no second shadow, so a snippet inside a plate does not read as a card inside a card.

Grain is a fixed overlay on the body, painted with an inline SVG turbulence filter (fractalNoise, baseFrequency 0.8, two octaves, stitchTiles, tiled at 180px). It does not receive pointer events. On light paper it is opacity 0.045 with multiply. On dark paper it is opacity 0.07 with overlay. The overlay is z-index 80, the sticky header is 85, and the skip link is 90, so the grain covers the page and the skip link still clears it.

### Named Rules

**The Quiet Lift Rule.** Resting boxes use `--shadow-rest`. Hover and open menus use `--shadow-lift`. The shadow has an offset and a soft blur. It is not a hard block shadow and not a zero-offset glow.

**The Grain Rule.** Texture is the fixed turbulence overlay on the body: opacity 0.045 and multiply on light paper, opacity 0.07 and overlay on dark paper. It is not an image asset.

## Shapes

Corners share four steps, stored as `--r-xs` (0.25rem), `--r-sm` (0.375rem), `--r-md` (0.625rem), and `--r-lg` (0.875rem). Chips, nav washes, and letter keys use xs. Buttons, fields, and snippets use sm. Shelf tiles, skill rows, plates, modules, and empty notes use md. The portal search uses lg. An entry title stays a rule under the words, not a rounded box.

The line is still the form. A 1px hairline edges a box on every side. A thick cap is not used on a rounded box, because it fights the corner. A 3px double ink rule opens an entry title and the footer. The portal rule is a 1px verdigris line, `min(14rem, 40%)` wide, centered under the tagline.

### Named Rules

**The Shared Radius Rule.** Every box uses a step from `--r-xs` through `--r-lg`. Do not invent a one-off radius.

**The Double Rule.** A 3px double ink rule opens an entry title and the footer. Rounded boxes use the hairline only. The single verdigris rule is only the portal rule under the tagline.

## Components

Controls are ink on paper, or verdigris type with a light wash. The current item in a set keeps an underline or a pressed fill. Chips are for scores, tiers, and tags, not for navigation.

### Buttons

- **Shape:** `--r-sm` (0.375rem). Text buttons use `--r-xs`.
- **Primary:** an ink button with paper text and the resting shadow. Header search, the shared solid button, and error retry use 0.45rem 0.9rem. The portal submit uses 0 1.25rem at 1.05rem type.
- **Hover / Focus / Active:** the fill becomes verdigris and the label stays paper. On dark paper the hover label is selection ink. Pressed, the button moves down 1px. Focus is a 2px verdigris outline, offset 3px, on links, buttons, fields, selects, and summaries.
- **Text:** transparent, verdigris, underlined, offset 0.18em, with horizontal padding so the hover wash has a shape. This is the theme toggle, the copy control, and the rail’s “Random entry”. A successful copy turns clean. A failed copy turns blocked.

### Cards / Containers

- **Infobox plate:** `--r-md`, surface paper, a hairline on every side, resting shadow, padding 1rem. The name is Literata at 1.25rem. Facts are a two-column list, 6.2rem for the term. Terms are muted ink at 0.92rem. Links inside are verdigris. A missing version reads “Not recorded”.
- **Shelf cell:** its own card, not a shared border grid. At least 5.6rem tall, padded 1rem, serif name, tabular count in muted ink. Hover lifts 2px, swaps in `--shadow-lift`, washes 8% verdigris, and turns the name verdigris. Pressed, the lift drops.
- **Skill row:** a shelf letter entry and a search result use the same card: `--r-md`, hairline, resting shadow, and the same lift. Descriptions stay within 72ch on a shelf.
- **Chips:** a score mark, a tier link, and a tag share `--r-xs`, a hairline mixed from their ink, and an 8% wash. Filter tags keep a 44px target. A pressed tag turns ink.
- **Contents:** a hairline box, max 24rem, radius md, resting shadow, with a Literata heading at 1.2rem. Nested items use lower-alpha markers.
- **Snippet:** code paper, a hairline, radius sm, padding 0.85rem 1rem, Geist Mono at 0.78rem and line-height 1.55. No shadow. Inline path code can drop the box and keep the face.
- **Shadow Strategy:** `--shadow-rest` and `--shadow-lift`. See Elevation & Depth.

### Inputs / Fields

- **Style:** surface fill, ink text, muted placeholder, verdigris caret, hairline border, radius sm. The header search and the portal search are one control: the field and the button share a bordered surface (radius md in the header, lg on the portal). Browse fields match the bordered field.
- **Focus:** the 2px verdigris outline, offset 3px. The container border also turns verdigris while the field is focused.
- **Portal search under 560px:** the form stacks inside the same rounded surface, the field keeps a hairline, and the button stretches to the width of the control.

### Navigation

The header wordmark is the serif name. Links are Atkinson Hyperlegible at 0.95rem, ink, with a verdigris wash and underline on hover or the current page. The article rail uses verdigris links; the current shelf is ink with a 1px ink rule and a light wash. Crumbs match the links: verdigris, a slash separator, and the current crumb in ink with no underline. The theme control is a text button labeled for the paper it will switch to.

### Motion

Hover, focus, and press run in `--duration-fast` (180ms) with `--ease-out`. A page and its first sections enter in `--duration-base` (220ms): opacity and a 6px rise. The portal rule still draws once, from the left, over 900ms with the same ease. When the reader prefers reduced motion, durations collapse, lifts do not move, and the rule is already drawn.

### Score mark

A chip: a tabular mono numeral at 1rem, then the word at 0.92rem, on a wash of the same ink. Clean, noted, and blocked use the three lint inks. The mark sits in the plate and in results.

### Named Rules

**The Shared Control Rule.** Search is a bordered surface with the button inside it. A solid action is an ink button that turns verdigris on hover and presses down 1px. A text action is a verdigris underline with a hover wash. A chip is how a score, a tier, or a tag is marked.

## Do's and Don'ts

### Do:

- **Do** keep light paper, ink, and verdigris on #f4efe4, #1c1915, and #0e4f57, and dark paper, ink, and verdigris on #16130f, #f3eee4, and #9fd4ce.
- **Do** focus with a 2px verdigris outline offset 3px, and keep the skip link in ink on paper.
- **Do** draw the portal rule over 900ms with cubic-bezier(0.16, 1, 0.3, 1), and leave it fully drawn when the reader asks for reduced motion.
- **Do** set shelf counts and lint scores in Geist Mono with tabular figures.
- **Do** take the display name from SITE_NAME.

### Don't:

- **Don't** add a second accent, a gradient, a hard offset shadow, or a one-off radius.
- **Don't** stack a shadowed card inside another shadowed card. A snippet inside a plate has no shadow.
- **Don't** ship a raster texture, logo, or wordmark. Grain stays the CSS turbulence overlay.
- **Don't** set the reading column in Atkinson Hyperlegible.
- **Don't** set navigation, buttons, or meta labels in Literata.
- **Don't** print a version, a price, or a customer mark. An unrecorded version stays “Not recorded”.
