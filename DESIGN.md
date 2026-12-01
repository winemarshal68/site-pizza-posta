---
name: Pizza Posta Bodegón
description: A porteño pizzería de barrio in Madrid, presented as the lamp-lit room you walk into.
colors:
  noche: "#0f0d0b"
  noche-2: "#171410"
  noche-3: "#221d17"
  hueso: "#ece5d8"
  hueso-2: "#bcb1a0"
  hueso-3: "#8a8072"
  linea: "rgba(236,229,216,.14)"
  lampara: "#d3a25a"
  papel: "#f3eee4"
  tinta: "#16130f"
  tinta-2: "#5b5347"
  plato: "#22325a"
  abierto: "#5fb07e"
  en-vivo: "#3d8a5c"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem,7vw,6rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem,6vw,5rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.03em"
  statement:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem,4.4vw,3.8rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "0.01em"
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem,3.6vw,3.1rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.03em"
  menu-item:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.1rem,1.6vw,1.3rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 600
    letterSpacing: "0.14em"
rounded:
  none: "0px"
  hair: "2px"
  pill: "999px"
spacing:
  gutter: "clamp(20px,5vw,72px)"
  section: "clamp(96px,13vw,180px)"
  header: "72px"
  paper-rule-inset: "10px"
  container: "1320px"
components:
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.hueso}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 16px 10px 19px"
  button-outline-hover:
    backgroundColor: "{colors.hueso}"
    textColor: "{colors.tinta}"
  button-confirm:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px 20px"
  button-confirm-hover:
    backgroundColor: "{colors.plato}"
    textColor: "{colors.papel}"
  text-link:
    textColor: "{colors.hueso}"
    typography: "{typography.label}"
  booking-key:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    rounded: "{rounded.none}"
    padding: "6px 10px"
    height: "46px"
  booking-key-selected:
    backgroundColor: "{colors.plato}"
    textColor: "{colors.papel}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.tinta-2}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
    height: "32px"
  chip-active:
    backgroundColor: "{colors.plato}"
    textColor: "{colors.papel}"
  carta-paper:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.none}"
    padding: "clamp(24px,4vw,56px)"
  menu-tab:
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
    height: "44px"
---

# Design System: Pizza Posta Bodegón

## Overview

**Creative North Star: "The Bodegón After Dark"**

The page is the room at night: dark wood, low lamps, a printed carta on the table. Everything sits on a near-black warm ground, text is bone rather than white, and the only warmth that is not a photograph is a single lamp-amber hairline. It is quiet and explorative; nothing shouts, nothing pulses for attention, and the guest is invited to wander (scroll story, hover a dish, drag through the room) before being asked to book.

Two materials carry the whole system. The night ground holds photography, story and navigation. The house paper (cream card with a navy plate-rim inner rule, dotted price leaders, heavy condensed caps) holds anything the house itself would print: the carta and the booking card. Type is a condensed industrial grotesque in caps for every voice the restaurant speaks in, and a plain humanist grotesque for reading.

Imagery is real-room photography, slightly desaturated (saturate .92, contrast 1.03) so the lamps stay amber and the shadows stay brown. Motion is slow and eased: a 14 s hero drift, 1.1 s reveals, 1.6 s clip-path uncovering, cross-fades in the sticky story frame. Every raster currently on the page is a placeholder from public sources; provenance is recorded in `.impeccable/design.json` under `extensions.rasterProvenance`, and all must be replaced by owner-supplied photos before the site goes public.

**Key Characteristics:**
- Warm near-black ground, bone text, one amber hairline accent.
- House paper (cream, navy inner rule, dotted leaders) for the carta and the booking card only.
- Condensed caps for every house voice; humanist grotesque for reading.
- Square corners everywhere except small pill chips and status dots.
- Flat surfaces; depth comes from photography and the paper-on-night contrast.
- Slow, eased motion with a full reduced-motion fallback.

## Colors

A night palette of browns and bone with one lamp-amber thread, and a second print palette of cream, ink and plate navy.

### Primary
- **Lamp Amber** (lampara): the only accent on the night ground. Nav underline, scroll-progress hairline, text selection, focus ring, link underline tint, caret, the dot marking today in the hours table. Always a 1px line or a small mark, never a fill behind text.

### Secondary
- **Plate Navy** (plato): the accent of the paper world, taken from the rim print of the house plates. Inner rule of every paper card (at 35% opacity), selected booking keys, active chips, links and focus rings on paper, confirm-button hover.

### Neutral
- **Night** (noche): page ground, header when solid (86% with blur), theme colour.
- **Night Panel** (noche-2): story frames, image placeholders.
- **Night Raised** (noche-3): hover fill on the pizza counter steppers.
- **Bone** (hueso): primary text and headings on night; fill of outlined buttons on hover.
- **Bone Dim** (hueso-2): body paragraphs, secondary nav, captions.
- **Bone Ash** (hueso-3): tertiary text, address lines, section labels in the visit block, drawing strokes.
- **Hairline** (linea): every divider on night: header border, table rows, contact rows, section borders, gallery track.
- **House Paper** (papel): carta and booking card ground; tile behind the black-and-white logo.
- **Ink** (tinta): text on paper; confirm button fill.
- **Ink Soft** (tinta-2): ingredient lines, notes and labels on paper.

### State
- **Open Green** (abierto) on night and **Live Green** (en-vivo) on paper: only for the 7px "open now" and 6px "live times" dots, with a soft halo. Never for text or fills.

### Named Rules
**The One Lamp Rule.** On the night ground, amber appears only as a hairline, a dot or a selection; if amber is filling an area, it is wrong.

**The Two Materials Rule.** Night carries the room; paper carries what the house prints. Navy lives on paper, amber lives on night; they do not cross.

## Typography

**Display Font:** Big Shoulders Display (with Arial Narrow), self-hosted variable 100–900.
**Body Font:** Hanken Grotesk (with system-ui), self-hosted variable 100–900.

**Character:** Big Shoulders echoes the DIN-like stacked caps of the logo and the house's printed carta: tall, condensed, set tight. Hanken is calm and readable at 18px, so the caps never have to carry long text.

### Hierarchy
- **Display** (700, clamp 3–6rem, 0.9, uppercase): the hero line only, max 11ch, one word per line.
- **Headline** (700, clamp 2.6–5rem, 0.95, uppercase, balanced wrap): section titles (La carta, El bodegón, Tu mesa).
- **Statement** (500, clamp 2–3.8rem, 1.12, sentence case): the single intro line, in Bone Ash with bolded words lifted to Bone. Max 24ch.
- **Title** (700, clamp 2–3.1rem, 0.95, uppercase): story steps and side blocks (1.7rem for side blocks).
- **Menu Item** (700, clamp 1.1–1.3rem, uppercase, tabular prices at 600): carta rows and the booking summary line, always followed by a dotted leader.
- **Body** (400, 18px, 1.6): paragraphs held to 40–56ch; 0.95rem on paper and in tables.
- **Label** (600, 0.82–0.9rem, 0.14em tracking, uppercase): nav, buttons, text links, form labels, the hero address line.

### Named Rules
**The House Voice Rule.** Anything the restaurant would paint, print or say aloud (names, dishes, prices, actions) is condensed caps; anything a guest reads at length is Hanken in sentence case.

## Layout

A single 1320px container with a fluid gutter (clamp 20–72px). Sections breathe with clamp 96–180px vertical padding; sections that follow a story continue tighter (clamp 40–80px top). Header is fixed, 72px, transparent over the hero and solid night with a hairline once scrolled.

Compositions are asymmetric two-column grids: story (1.1fr sticky frame / 0.9fr steps), carta (1.55fr paper / 1fr sticky side tools), bodegón header (1fr / 1fr), booking (0.9fr text / 1.1fr paper card). Everything collapses to one column at 900px; nav links hide at 860px leaving logo, language and the outlined Reservar.

The hero is full-bleed photography on phones; from 900px it becomes a portrait photo on the right (up to 52vw) with text vertically centred on a night field at left, joined by a soft gradient seam. The gallery breaks the container and bleeds edge to edge with scroll-snap, drag and a hairline progress track.

## Elevation & Depth

Flat. Surfaces have no shadows at rest; depth comes from photography, the paper-on-night contrast and the header's backdrop blur. The one shadow belongs to the floating dish preview that follows the cursor over the carta.

### Shadow Vocabulary
- **Floating Photo** (`box-shadow: 0 30px 60px rgba(0,0,0,.55)`): only the cursor-following dish preview.
- **Status Halo** (`box-shadow: 0 0 0 4px rgba(95,176,126,.18)`; 3px rgba(61,138,92,.2) on paper): only on the open/live dots.

### Named Rules
**The Paper Lies Flat Rule.** Paper cards never lift; their edge is the inner navy rule 10px inside, not a shadow.

## Shapes

Square. Buttons, cards, paper, photos, booking keys and gallery frames have no radius. The exceptions are small and functional: menu chips are pills (999px), the half-and-half chip and focus rings take a 2px corner, status dots are circles. Paper cards carry an inset 1px navy rule at 10px as their signature edge. Dotted rules (1px dotted rows, 2px dotted leaders) are the paper world's dividers; solid 1px hairlines are the night world's.

## Components

### Buttons
- **Shape:** square (0px).
- **Outline (Reservar in header):** transparent, 1px Bone at 40% border, label type; hover fills Bone with Ink text over .4s.
- **Confirm (on paper):** full-width Ink bar, Paper label text, arrow icon pushed to the right; hover shifts to Plate Navy.
- **Text link:** label type with an inline arrow that slides 5px right on hover; the quiet CTA everywhere on night.
- **Gallery arrows:** 44px square, 1px Bone at 30% border, hover fills Bone.

### Chips
- **Style:** pill, 1px Ink at 25% border, Ink Soft text, 32px min height, on paper only.
- **State:** hover, pressed and expanded all fill Plate Navy with Paper text. The "half" variant is a 2px-corner square.

### Cards / Containers
- **Paper card:** House Paper ground, Ink text, no radius, no shadow, fluid padding (24–56px), inner 1px Plate Navy rule at 35% inset 10px.
- **Story frame:** Night Panel, sticky, full-height, images cross-fade with a slight settle from 1.04 scale; caption bottom-left in Bone Dim.

### Inputs / Fields
- **Select:** transparent, underline only (1px Bone at 35%), hand-drawn chevron from two gradients, 44px min height.
- **Booking keys:** 46px square keys in condensed numerals (700, 1.25rem), 1px Ink at 20% border; selected fills Plate Navy. Day keys scroll horizontally with snap; closed days at 45% opacity. Loading shows shimmering paper-toned key placeholders.
- **Focus:** 1.5px Lamp Amber outline at 4px offset on night; 2px Plate Navy on paper.

### Navigation
- Label-type links in Bone Dim; hover and current state go Bone with a 1px Lamp Amber underline that scales in from the left. ES/EN toggle in Bone Ash, pressed in Bone. A 1px amber reading-progress line runs along the header's bottom edge.

### Carta Row (signature)
- Dish name in Menu Item caps, a flexible 2px dotted leader, tabular price; lowercase ingredient line below in Ink Soft. Rows with a photo carry a faint navy underline; on fine pointers hovering the row floats the dish photo (280px, 4:5) beside the cursor; on touch a "ver" chip opens it inline.

### Al-Molde Story (signature)
- Sticky frame on the left cross-fades oven photo, a line-drawn cross-section (strokes drawn on with dash offset over 2.2s, labels fading in after), fainá, fugazzeta; steps on the right sit at 42% opacity until active. On phones the frame is dropped and each step carries its own image.

## Do's and Don'ts

### Do:
- **Do** keep the ground Night and text Bone; use Bone Dim for paragraphs and Bone Ash for tertiary text.
- **Do** use Lamp Amber only as a 1px line, a dot, a selection or a focus ring.
- **Do** put the carta and anything printed-by-the-house on House Paper with the 10px inset navy rule and dotted leaders to prices.
- **Do** set names, dishes, prices and actions in Big Shoulders caps, and reading text in Hanken at 18px held under 56ch.
- **Do** keep corners square; pills only for small chips on paper.
- **Do** desaturate photography slightly (saturate .92, contrast 1.03) and keep motion slow on the shared ease (cubic-bezier(.22,1,.36,1)) with a reduced-motion fallback.
- **Do** show the black-and-white logo untouched, on a Paper tile.

### Don't:
- **Don't** fill buttons or panels with Lamp Amber, or bring Plate Navy onto the night ground.
- **Don't** add shadows to cards or paper; the only shadow is the floating dish preview.
- **Don't** add painted signage lettering, bus or colectivo motifs, chrome or other porteño costume (that direction was built and rejected in review on 2026-12-01 as cheesy).
- **Don't** use green for anything but the open/live status dots.
- **Don't** recolour or redraw the logo.
