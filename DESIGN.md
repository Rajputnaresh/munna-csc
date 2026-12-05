---
name: Munna CSC Khour
description: Civic Gold Sanctuary — Bilingual citizen service desk, dynamic SBI UPI QR terminal, and A4 counter poster system.
colors:
  primary-navy: "#0B192C"
  navy-hover: "#142B47"
  gold-accent: "#C88A2E"
  gold-bright: "#E5A93B"
  gold-light: "#F4C46B"
  gold-text-aa: "#8B5712"
  gold-tint: "#FDF6E7"
  whatsapp-green: "#15803D"
  whatsapp-hover: "#166534"
  teal-utility: "#0F766E"
  teal-tint: "#ECFDF5"
  cream-canvas: "#FAF9F6"
  warm-paper: "#F3EFE6"
  surface-white: "#FFFFFF"
  ink-slate: "#0F172A"
  muted-slate: "#526071"
  slate-soft: "#CBD5E1"
  border-parchment: "#E5DFD3"
  border-hover: "#D2C8B6"
  teal-badge: "#CCFBF1"
  mint-border: "#86EFAC"
typography:
  display:
    fontFamily: "Fraunces, Noto Sans Devanagari, Georgia, serif"
    fontSize: "clamp(2.15rem, 4.6vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Fraunces, Noto Sans Devanagari, Georgia, serif"
    fontSize: "clamp(1.7rem, 3.2vw, 2.4rem)"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Plus Jakarta Sans, Noto Sans Devanagari, sans-serif"
    fontSize: "1.06rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Plus Jakarta Sans, Noto Sans Devanagari, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.56
  label:
    fontFamily: "Plus Jakarta Sans, Noto Sans Devanagari, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.03em"
rounded:
  xs: "6px"
  sm: "10px"
  md: "12px"
  card: "15px"
  lg: "16px"
  widget: "18px"
  xl: "22px"
  panel: "26px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "24px"
  xl: "36px"
  section: "48px"
components:
  button-whatsapp:
    backgroundColor: "{colors.whatsapp-green}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.md}"
    padding: "11px 18px"
    height: "44px"
  button-navy:
    backgroundColor: "{colors.primary-navy}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.md}"
    padding: "11px 18px"
    height: "44px"
  button-gold:
    backgroundColor: "{colors.gold-bright}"
    textColor: "{colors.primary-navy}"
    rounded: "{rounded.md}"
    padding: "11px 18px"
    height: "44px"
  button-outline:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.primary-navy}"
    rounded: "{rounded.md}"
    padding: "11px 18px"
    height: "44px"
  chip-filter:
    backgroundColor: "{colors.cream-canvas}"
    textColor: "{colors.muted-slate}"
    rounded: "{rounded.pill}"
    padding: "0 15px"
    height: "40px"
  chip-filter-active:
    backgroundColor: "{colors.primary-navy}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.pill}"
    padding: "0 15px"
    height: "40px"
  card-surface:
    backgroundColor: "{colors.surface-white}"
    rounded: "{rounded.xl}"
    padding: "24px"
  input-field:
    backgroundColor: "{colors.cream-canvas}"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
---

# Design System: Munna CSC Khour

## Overview

**Creative North Star: "Civic Gold Sanctuary"**

Munna CSC Khour translates the atmosphere of a trusted Indian civic desk into a quiet, heirloom-warm digital system. Cream ledger paper (`#FAF9F6`) reduces screen glare while deep sovereign navy (`#0B192C`) establishes official authority for Aadhaar, SPARSH defence pension, and LIC transactions. Gold highlights stay disciplined—reserved strictly for seals, verification accents, the `M` shield border, and the primary Google 5-star review callout—while institutional WhatsApp green (`#15803D`) anchors immediate counter contact.

Every structural pattern prioritizes certainty under stressful civic errands: citizens can check exact documents in English or Hindi before visiting, step smoothly across symmetric button grids on small Android phones without header title clipping, generate centered exact-amount SBI UPI QR codes offline, or print a zero-waste A4 reference sheet for the physical desk.

**Key Characteristics:**
- Warm heirloom paper surfaces anchored by deep navy civic bands
- Bilingual English + Devanagari typographic harmony with fluid mobile clamping
- Crisp geometric alignment across responsive 2-column button grids and centered QR frames
- High-contrast (`>= 4.5:1`) amber (`#8B5712`) and emerald labels on light backgrounds
- Hardware back-gesture (`popstate`) safe drawers paired with subtle eased motion (`cubic-bezier(0.22, 1, 0.36, 1)`)

## Colors

The palette blends warm parchment neutrals with authoritative navy, functional green for WhatsApp, and restrained civic gold.

### Primary
- **Primary Navy** (`colors.primary-navy`): Anchors headers, high-trust dark spotlight bands (`.lic-band`), authority marquee ribbon, primary secondary actions, and footer surfaces.
- **Navy Hover** (`colors.navy-hover`): Interactive hover background tint for dark navy buttons and dark card controls.

### Secondary
- **Gold Bright / Gold Light** (`colors.gold-bright`, `colors.gold-light`): Marks verified shield trims, rating star CTAs (navy ink on gold gradient), scroll progress accent, and secondary text/icons on dark navy bands.
- **Gold Text AA** (`colors.gold-text-aa`): Darkened accessible amber ink for eyebrow badges, category tags, and labels placed directly over `#FAF9F6` cream or `#FDF6E7` gold-tinted containers.
- **Gold Tint** (`colors.gold-tint`): Warm highlight background for dynamic UPI amount badges and featured category tags.

### Tertiary
- **WhatsApp Green** (`colors.whatsapp-green`, `colors.whatsapp-hover`): Reserved exclusively for instant WhatsApp messaging and QR sharing CTAs (`>= 4.5:1` contrast with white text).
- **Teal Utility** (`colors.teal-utility`, `colors.teal-tint`): Secondary interactive text accent for checklist CTAs (`"View Checklist →"`) and readiness confirmation banners.

### Neutral
- **Cream Canvas & Warm Paper** (`colors.cream-canvas`, `colors.warm-paper`): Primary document background and subtle hover/pill surfaces (`hero` canvas, drawer background, inputs).
- **Surface White** (`colors.surface-white`): Elevated card layer for service items, quote widgets, FAQ accordions, QR standee card, and slide-over document drawer.
- **Ink Slate & Muted Slate** (`colors.ink-slate`, `colors.muted-slate`): High-contrast dark ink (`#0F172A`) for headings/body and neutral muted gray-slate (`#526071`) for secondary descriptions and labels.
- **Parchment Border** (`colors.border-parchment`): Clean `1px`–`1.5px` divider strokes separating white cards directly against cream canvas.

### Named Rules
**The Accessible Gold Rule.** Never place bright yellow-gold (`#E5A93B` or `#F4C46B`) as text on white or cream backgrounds; always pair `#8B5712` (`colors.gold-text-aa`) on light paper and reserve `#E5A93B`/`#F4C46B` for dark navy surfaces or dark-ink button fills.

**The Single Action Green Rule.** `#15803D` belongs only to WhatsApp contact and completed readiness verification states so green always reads as "human response / ready."

## Typography

**Display Font:** `Fraunces` (paired with `Noto Sans Devanagari` and `Georgia, serif`)
**Body Font:** `Plus Jakarta Sans` (paired with `Noto Sans Devanagari` and `-apple-system, BlinkMacSystemFont, sans-serif`)

**Character:** Editorial serif authority (`Fraunces`) lends civic gravitas to headlines, metric callouts, and brand marks, while geometric sans (`Plus Jakarta Sans`) and full-weight `Noto Sans Devanagari` guarantee scannable parity between English legal terms and Hindi checklists.

### Hierarchy
- **Display** (`700`, `clamp(2.15rem, 4.6vw, 3.4rem)`, `1.08` line-height, `-0.02em` tracking): Main landing `<h1>` headline only.
- **Headline** (`700`, `clamp(1.7rem, 3.2vw, 2.4rem)`, `1.15` line-height): Section headings (`One Counter...`, `LIC & Vehicle Insurance...`, `Munna CSC Khour` H1s).
- **Title** (`700`, `0.98rem`–`1.15rem`, `1.35` line-height): Card titles, drawer titles, pillar headings, and brand wordmark (`clamp()` down to `0.74rem` on `360px` mobile headers so the full business name stays unclipped).
- **Body** (`400`–`500`, `0.9rem`–`1rem`, `1.56` line-height): Service descriptions, FAQ answers, owner biography, and checklist items (`65ch` max readable measure).
- **Label** (`700`, `0.72rem`–`0.84rem`, `1.25` line-height, uppercase section kickers at `0.03em`–`0.06em` tracking): Eyebrows, filter pills, status chips, and category tags.

### Named Rules
**The Zero-Ellipsis Header Rule.** `"Munna CSC Khour"` and `"SBI • Dynamic UPI"` use fluid `clamp()` scaling and compact action controls below `640px` so the brand identity never truncates with `...` on `360px` viewports.

**The Balance Wrap Rule.** Multi-word floating titles and modal headings apply `text-wrap: balance` and `text-wrap: pretty` on captions to eliminate orphan single-word lines.

## Layout

All marketing and utility surfaces share a centered container grid (`1180px` max on `index.html`, `1140px` max on `pay.html`, `210mm` A4 sheet width on `poster.html`) with a strict `860px` desktop/mobile navigation breakpoint and `640px` compact mobile breakpoint.

- **Section Rhythm:** `48px` vertical padding per section on desktop (`36px` under `640px`), collapsing consecutive adjacent `.section + .section` top padding to `0` to prevent uneven blank voids.
- **Scroll Offset:** Every anchored band (`#pillars`, `#directory`, `#insurance`, `#about`, `#visit`) carries `scroll-margin-top: 84px` to clear the `74px` frosted sticky header.
- **Symmetric Action Grids:** Hero and Visit CTAs arrange in aligned `2x2` grids (`repeat(2, minmax(0, 240px))` on desktop `>= 640px`; `1fr 1fr` with full-width top/bottom anchors below `640px`).
- **A4 vs Screen Split (`poster.html`):** Screen view uses `min-height: auto; gap: 14px;` without fixed tall voids; `@media print` restores `272mm` vertical distribution with `break-inside: avoid`.

## Elevation & Depth

Surfaces layer primarily through warm paper vs crisp white contrast paired with hairline parchment borders (`1px solid #E5DFD3`), using neutral navy-slate shadow elevations cleanly tied to interaction states or overlaid floating chrome.

### Shadow Vocabulary
- **Sticky Header Scroll (`scrolled`)**: `box-shadow: 0 8px 30px rgba(11, 25, 44, 0.06)` when scrolling past fold.
- **Button Rest & Hover**: Neutral navy elevation `0 6px 18px rgba(11, 25, 44, 0.14–0.18)` lifting to `0 10px 24px rgba(11, 25, 44, 0.20–0.26)` (never colored neon glows).
- **Card Hover**: Elevated soft ambient drop `0 12px 28px rgba(11, 25, 44, 0.08)` (`24px`–`48px` spread on featured pillar cards).
- **Hero Frame / QR Standee**: Deep editorial frame `0 24px 60px rgba(11, 25, 44, 0.14)` (`0 28px 64px` on `.hero-frame`).
- **Slide-Over Drawer & Floating Banner**: `0 20px 50px rgba(11, 25, 44, 0.28)` separation above dimmed backdrop.

### Named Rules
**The Flat Canvas Rule.** Standard directory service cards rest flat (`#FFFFFF` + `1px solid #E5DFD3`) directly on `#FAF9F6` cream without card-inside-card outer wrappers; shadows engage smoothly on hover or hero focal frames.

## Shapes

Generous, approachable corners (`12px`–`22px`) evoke tactile laminated civic cards and physical UPI desk standees, paired with clean `1px`–`2.5px` strokes and pill navigation filters.

- **Cards & Sections:** `22px` (`radius-xl`) on pillars, owner showcase, and QR standees; `15px`–`18px` on service cards, drawers, and quote widgets.
- **Buttons & Inputs:** `12px` (`radius-md`) / `13px` on large CTAs (`10px` on compact poster controls).
- **Pills & Tags:** `999px` full pill on filter chips, status badges, and verification pills.
- **Shield Emblem:** Faceted navy shield (`M` monogram + `#E5A93B` border), shipped transparent for splash/install banners (`purpose: any`) and full-bleed square for OS icon masks (`purpose: maskable`).

## Components

### Buttons
Minimum `44px` interactive height with tactile scale press (`scale(0.97)` on click) and `2.5px` gold focus-visible ring.
- **Shape:** Gently rounded civic corners (`12px` on base buttons, `13px` on `btn-lg`).
- **Primary (`btn-wa`):** `#15803D` green fill, crisp `#FFFFFF` ink, `11px 18px` padding.
- **Secondary / Utility (`btn-navy`, `btn-outline`):** `#0B192C` fill with white ink, or `#FFFFFF` fill with `#E5DFD3` stroke and `#0B192C` ink.
- **Prominent Review CTA (`btn-gold`):** `linear-gradient(135deg, #F3C465 0%, #E5A93B 100%)` gold surface with `#0B192C` high-contrast ink and subtle amber border (`rgba(180, 83, 9, 0.28)`).

### Chips
- **Style:** `999px` pill with `40px` desktop height (`44px` on touch screens `<= 859px`), `1px solid #E5DFD3` stroke, `0 15px` horizontal padding.
- **State:** Default `#FAF9F6` / `#FFFFFF` muted slate ink; active `#0B192C` navy fill with `#FFFFFF` ink (category/amount/preset chips).

### Cards / Containers
- **Corner Style:** `15px` (`svc-item`) to `22px` (`pillar-card`, `qr-standee`).
- **Background:** Crisp `#FFFFFF` sitting directly on `#FAF9F6` cream (or `rgba(255,255,255,0.06)` glass inside dark `#0B192C` bands).
- **Shadow Strategy:** Flat hairline `1px solid #E5DFD3` at rest; neutral lift on hover or focal QR standee (`2px solid #0B192C`).
- **Internal Padding:** Generous `18px`–`24px` (`15px` compact mobile).

### Inputs / Fields
- **Style:** `#FAF9F6` fill, `1.5px solid #E5DFD3` stroke, `12px` radius, high-contrast `#526071` placeholders (`opacity: 1`).
- **Focus:** `2.5px solid #C88A2E` outline with `2px` offset + subtle ring highlight (`#clearAmountBtn` appears inside amount input when populated).

### Navigation
- **Desktop (`>= 860px`):** Single sticky frosted row (`74px` on `index.html`, `66px` dark navy bar on `pay.html`) with shield logo + verified blue tick + nav links + language switch + WhatsApp/Poster CTA.
- **Mobile (`< 860px`):** Compact header (`<= 64px`) keeping full `"Munna CSC Khour"` text visible, paired with a fixed safe-area bottom 4-tab dock (`Home`, `Services`, `UPI Pay`, `WhatsApp`) plus conditional smart PWA install banner positioned above the dock.

### Dynamic Branded UPI Standee & Document Drawer
- **QR Standee (`pay.html`):** Integer-centered QR `<canvas>` (`aspect-ratio: 1/1`) inside centered white frame (`fit-content`, `margin: 0 auto`) with center `M` crest badge well inside H-level 30% tolerance, dynamic pill amount badge, single-line VPA copy row, and 2-column action grid.
- **Document Readiness Drawer (`index.html`):** Right-aligned overlay (`backdrop-filter`) trapping `Tab` / `Esc`, marking background `inert`, pushing history state for back-swipe closure, tracking per-service checkbox completion bar, and launching a dynamically assembled WhatsApp intake message.

## Do's and Don'ts

### Do:
- **Do** keep `44x44px` minimum touch targets on every button, close icon, chip, and list button under `860px`.
- **Do** preserve **The Accessible Gold Rule** (`#8B5712` ink on light paper; `#0B192C` ink on gold CTA fills).
- **Do** center every QR barcode mathematically (`offset = Math.round((size - cellSize * count) / 2)`) and in CSS (`margin: 0 auto` flex-centered frame) across desktop, mobile, fullscreen, and A4 screens.
- **Do** synchronize every visible string, placeholder, toast, and dynamic CTA across both `en` and `hi` dictionaries and pass `?lang=` between pages.
- **Do** bump asset query tags (`?v=N`) and `sw.js` `CACHE_NAME` whenever icons or core assets change.

### Don't:
- **Don't** truncate `"Munna CSC Khour"` or `"SBI • Dynamic UPI"` with `text-overflow: ellipsis` on narrow `360px` viewports.
- **Don't** add overlapping status badges onto the header shield SVG next to the adjacent blue verified badge.
- **Don't** wrap service item grids inside redundant card-in-card outer boxes on `#FAF9F6`.
- **Don't** apply fixed A4 pixel/mm `min-height` to `.poster` inside `@media screen` (keep `272mm` strictly inside `@media print`).
- **Don't** re-show the floating PWA install popup (`#installBanner`) inside standalone mode, or use colored neon CSS glow shadows (`#e5a93b` / `#16a34a` blur shadows).
