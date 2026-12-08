# Homepage Creative Blueprint — D04 Daisy Organic

**Status:** Implementation-ready art direction
**Date:** 2026-12-08
**Reference:** D02 checkpoint `4168c87b5b6ecca42e4a5f3c5647acf347285ec3`

---

## Overview

This blueprint defines the visual composition, asset placement, typography, colour, responsive behaviour, interaction, and motion for each homepage section. It is designed for the engineering agent to implement after D03 completion.

All assets referenced are in the creative-lab workspace. Product imagery uses clearly labelled placeholders pending authorized photography.

---

## Section 01 — Cinematic Hero

### Composition
- **Desktop (1440px+):** Asymmetric editorial layout. Left: oversized Cormorant Garamond headline (display1, ~100px). Right: immersive campaign image (A01 desktop) with reserved product cutout zone. CTA below headline.
- **Mobile (390px):** Stacked vertical. Headline (display1, ~48-64px) at top. Campaign image (A01 mobile) below with reserved product cutout zone. CTA fixed at bottom viewport.

### Typography
- **Headline:** Cormorant Garamond 300/400, `display1` scale, line-height 0.84, letter-spacing -0.035em. Text: "Care, in full bloom."
- **Supporting line:** Manrope 500, `bodyLarge` scale, colour Editorial Ink `#242126`. Text: "The Art of Everyday Care — five essentials, one quiet standard."
- **CTA:** Manrope 600, `ui` scale, letter-spacing 0.14em. "Explore the collection"

### Asset Placement
- **Background:** A01 desktop/mobile SVG — porcelain/soft lilac gradient with sculptural fabric forms, botanical stem, petal scatter
- **Product cutout zone:** Reserved transparent area (desktop: 950-1450px x, 400-1100px y; mobile: 250-950px x, 250-750px y) — positioned for future authentic product PNG/WebP
- **Headline zone:** Reserved (desktop: 200-1000px x, 150-350px y; mobile: 80-1120px x, 80-220px y)

### Colour
- Primary surface: Porcelain `#FAF8F4`
- Accent glows: Soft Lilac `#E6D9F2`, Deep Orchid `#59376B` (subtle)
- Text: Editorial Ink `#242126`
- CTA: Deep Orchid `#59376B` background, Porcelain text

### Responsive Behaviour
- Breakpoint 1024px: Switch from asymmetric to stacked
- Headline scales fluidly via `clamp(4.5rem, 11.2vw, 10.5rem)`
- Campaign image switches SVG source at breakpoint
- Product cutout zone repositions proportionally

### Interaction
- **Product cutout:** When authentic asset available, renders as `<Image>` with `priority` and `fill`
- **CTA:** Magnetic button hover (desktop) / press state (mobile)
- **Scroll indicator:** Subtle animated arrow (hidden on reduced motion)

### Motion
- **Opening choreography:** See Motion Choreography doc — brand wordmark reveal → image mask expansion → headline stagger → CTA emphasis
- **Reduced motion:** All content immediately visible, no mask animation

### Implementation Considerations
- Use Next.js `<Image>` with `fill` for campaign SVG, `priority={true}`
- Product cutout: conditional render — if authorized asset exists, show cutout with `clip-path` from graphic masks library; else show styled placeholder
- Headline as semantic `<h1>` with Cormorant Garamond via CSS `@font-face`
- CTA links to `/shop` with product discovery anchor

---

## Section 02 — Interactive Product Discovery

### Composition
- **Desktop:** 5-column product grid (12-col grid, 2 cols each + gaps). Each card shows product image, name, pack size, wholesale price, accent-coloured "Select" button.
- **Mobile:** Horizontal scroll-snap carousel (3 cards visible, peek of 4th). Full-width cards stacked on narrow viewports.

### Typography
- **Section label:** Manrope 600, `label` scale, letter-spacing 0.14em, colour Deep Orchid. Text: "The Collection"
- **Product name:** Manrope 500, `h4` scale, Editorial Ink
- **Pack size:** Manrope 400, `ui` scale, muted
- **Price:** Manrope 600, `bodyLarge` scale, tabular-nums, Editorial Ink
- **Select button:** Manrope 500, `ui` scale, product accent background

### Asset Placement
- **Product images:** Placeholder cards with product-specific accent backgrounds (P001: `#F0DCE7` border `#A83978`, etc.) — replaced by authorized cutouts when available
- **Accent bar:** 4px left border on each card in product accent colour
- **Background:** Porcelain `#FAF8F4`

### Colour
- Per-product accents from design tokens:
  - P001: Petal Magenta `#A83978`
  - P002: Rose `#A6506C`
  - P003: Mineral Cyan `#2E7784`
  - P004: Deep Orchid `#59376B`
  - P005: Deep Sage `#5E7054`
- Selected state: Soft accent background (`--color-p00X-soft`)

### Responsive Behaviour
- Desktop (≥1024px): 5-col grid, 48px gutter
- Tablet (768-1023px): 4-col grid, 32px gutter
- Mobile (390-767px): Horizontal scroll-snap, 3.5 cards visible, 12px gap
- Mobile (≤320px): 1-col stack, 16px gap

### Interaction
- **Selection:** Click/tap card → updates hero product view (Section 01) with cross-fade transition
- **Keyboard:** Arrow keys navigate, Enter selects, Escape clears
- **Focus:** Visible ring in Petal Magenta `#A83978`
- **Quick view:** Secondary action opens modal with product details

### Motion
- **Selection transition:** 180ms cross-fade image + background accent shift (see Motion Choreography)
- **Hover (desktop):** Card border colour deepens (180ms), subtle translateY(-2px)
- **Carousel scroll:** CSS scroll-snap, no JS animation

### Implementation Considerations
- Radio group semantics for selection (accessible)
- Product data from `product-catalogue.json` (D02)
- Image `srcSet` for responsive placeholders/cutouts
- Wholesale price display with "Wholesale: ₹XXX · MOQ: 100" disclaimer

---

## Section 03 — Full-bleed Editorial Campaign

### Composition
- **Desktop:** Full viewport width (bleed to edges). Deep orchid background (A02 desktop). Oversized editorial headline left/center. Supporting line. Scroll-driven parallax/scale on background forms.
- **Mobile:** Full width. A02 mobile. Headline centered. Supporting line below. Reduced parallax.

### Typography
- **Headline:** Cormorant Garamond 500, `display2` scale (~72px desktop, ~32px mobile), line-height 0.9, colour Porcelain `#FAF8F4`. Text: "Five gestures. One ritual."
- **Supporting line:** Manrope 400, `bodyLarge` scale, colour Soft Lilac `#E6D9F2` (large text only). Text: "Each formula observes a single concern — no noise, no compromise."

### Asset Placement
- **Background:** A02 desktop/mobile SVG — deep orchid gradient, architectural dark forms, delicate floral details, petal scatter
- **Typography overlay:** Centered with max-width 68ch
- **No product imagery** — pure editorial atmosphere

### Colour
- Background: Deep Orchid gradient `#242126` → `#59376B`
- Text: Porcelain `#FAF8F4`, Soft Lilac `#E6D9F2`
- Accent glows: Petal Magenta `#A83978` (subtle), Soft Lilac `#E6D9F2` (subtle)

### Responsive Behaviour
- Breakpoint 768px: Headline size shifts, supporting line wraps
- Mobile: Reduced vertical padding, tighter leading
- Background SVG switches at breakpoint

### Interaction
- **Scroll-linked:** Subtle scale/translate on background forms (parallax ≤20px)
- **Reduced motion:** Static background, no parallax
- **No CTA** — pure brand moment

### Motion
- **Entrance:** Scroll-triggered reveal (opacity 0→1, translateY 32px→0, 600ms ease-out)
- **Parallax:** Background forms translateZ(-20px) scale(1.02) on scroll (desktop only)
- **Reduced motion:** Immediate visibility, no transform

### Implementation Considerations
- Use `IntersectionObserver` for entrance trigger
- GSAP ScrollTrigger for parallax (production) / CSS `background-attachment: fixed` fallback (prototype)
- Ensure text contrast ratio ≥7:1 on dark background (Porcelain on Deep Orchid = 9.07:1 ✓)

---

## Section 04 — Collection Discovery

### Composition
- **Desktop:** Two-column asymmetric split (7/5). Left: Face Care artwork (A03 desktop) with label overlay. Right: Hair Care artwork (A04 desktop) with label overlay. Each links to category page.
- **Mobile:** Stacked full-width cards. Face Care first, then Hair Care. Each uses mobile artwork variant.

### Typography
- **Section label:** Manrope 600, `label` scale, Deep Orchid. Text: "By Category"
- **Collection title:** Cormorant Garamond 500, `h2` scale, Editorial Ink. "Face Care" / "Hair Care"
- **Collection description:** Manrope 400, `body` scale, muted. Reserved zones in artwork.
- **Nav indicator:** Manrope 500, `ui` scale, accent colour. "Explore →"

### Asset Placement
- **Face Care:** A03 desktop/mobile SVG — pink/porcelain fabric, floral gestures
- **Hair Care:** A04 desktop/mobile SVG — sage/porcelain flows, abstract botanicals
- **Overlay:** Semi-transparent porcelain gradient at bottom for text legibility

### Colour
- Face Care zone: Petal Magenta `#A83978` / Rose `#A6506C` accents
- Hair Care zone: Deep Sage `#5E7054` / Botanical Sage `#C8D4BC` accents
- Text: Editorial Ink `#242126` on porcelain overlay

### Responsive Behaviour
- Desktop: Side-by-side, 7/5 split, 48px gap
- Tablet: 50/50 split, 32px gap
- Mobile: Stacked, 48px vertical gap between cards

### Interaction
- **Hover (desktop):** Subtle scale(1.01) + accent border glow (300ms)
- **Click:** Navigate to `/shop?category=face-care` or `/shop?category=hair-care`
- **Focus:** Visible ring in section accent colour

### Motion
- **Entrance:** Staggered reveal (Face Care → Hair Care, 60ms stagger, 420ms ease-out)
- **Hover:** Scale + border transition (180ms)
- **Reduced motion:** Immediate visibility, no hover transform

### Implementation Considerations
- `<Link>` wrapping entire card for accessibility
- Artwork as background image with overlay content
- Category slugs match product catalogue tags

---

## Section 05 — Brand Storytelling

### Composition
- **Desktop:** Editorial layout. Left: macro botanical artwork (A05 desktop) ~60% width. Right: narrative copy in prose measure (66ch), generous margins.
- **Mobile:** Stacked. Artwork (A05 mobile) full-width above copy.

### Typography
- **Headline:** Cormorant Garamond 500, `display3` scale (~48px desktop, ~24px mobile). Text: "The Art of Everyday Care"
- **Body:** Manrope 400, `bodyLarge` scale, 1.62 line-height, 66ch max-width. Concept copy (see Campaign Copy doc).
- **No CTA** — editorial only

### Asset Placement
- **Artwork:** A05 desktop/mobile SVG — macro leaf venation, cellular forms, seed pod textures
- **Copy:** HTML text, not embedded in image

### Colour
- Background: Porcelain → Paper `#F1EAE1` gradient
- Artwork tones: Deep Orchid, Botanical Sage, Soft Lilac washes
- Text: Editorial Ink `#242126`

### Responsive Behaviour
- Desktop: 60/40 split, 96px gap
- Mobile: Stacked, 48px gap, artwork height ~50vh

### Interaction
- **None required** — static editorial section
- **Scroll:** Standard document flow

### Motion
- **Entrance:** Fade-in + translateY (420ms, stagger 110ms per paragraph)
- **Reduced motion:** Immediate visibility

### Implementation Considerations
- Prose component for body copy (Tailwind `prose` or custom)
- Artwork as decorative `<figure>` with `aria-hidden="true"`
- Disclaimer: "Unofficial concept demonstration" in micro text

---

## Section 06 — Wholesale Opportunity

### Composition
- **Desktop:** Centered editorial panel (max-width 720px) on deep background (A06 desktop). Headline, invitation copy, CTA button.
- **Mobile:** Full-width panel on A06 mobile. Stacked headline, copy, CTA.

### Typography
- **Headline:** Cormorant Garamond 500, `display3` scale. Text: "Partnership Enquiries"
- **Body:** Manrope 400, `bodyLarge` scale. Concept copy (see Campaign Copy doc).
- **CTA:** Manrope 600, `ui` scale, letter-spacing 0.14em. "Open wholesale enquiry"

### Asset Placement
- **Background:** A06 desktop/mobile SVG — deep editorial, architectural forms, geometric dividers
- **Panel:** Semi-transparent dark surface (`rgba(36, 33, 38, 0.85)`) with porcelain text

### Colour
- Background: Editorial Ink → Deep Orchid gradient
- Panel: `rgba(36, 33, 38, 0.85)`
- Text: Porcelain `#FAF8F4`
- CTA: Petal Magenta `#A83978` background, Porcelain text

### Responsive Behaviour
- Desktop: Centered panel, 120px vertical padding
- Mobile: Full-width panel, 64px vertical padding

### Interaction
- **CTA:** Opens wholesale enquiry modal / navigates to `/wholesale`
- **Focus:** Visible ring in Soft Lilac `#E6D9F2`

### Motion
- **Entrance:** Fade-in (420ms ease-out)
- **CTA hover:** Background deepens to `#8B2E63` (180ms)
- **Reduced motion:** Immediate visibility

### Implementation Considerations
- Form in modal or dedicated page
- Required fields: Business name, Contact, Region, Enquiry type
- Disclaimer: "Demonstration only — no commercial agreement implied"

---

## Section 07 — Signature Footer

### Composition
- **Desktop:** Three-zone layout. Left: Oversized DAISY wordmark (Cormorant Garamond 700, ~80px). Center: Navigation columns (Collection, Practice, Provenance, Wholesale). Right: Contact, Social, Demo disclosure.
- **Mobile:** Stacked. Wordmark centered. Navigation accordion. Contact/disclosure below.

### Typography
- **Wordmark:** Cormorant Garamond 700, `clamp(4rem, 8vw, 8rem)`, letter-spacing -0.02em, Editorial Ink
- **Nav labels:** Manrope 600, `label` scale, letter-spacing 0.14em, Deep Orchid
- **Nav links:** Manrope 400, `ui` scale, Editorial Ink
- **Disclosure:** Manrope 400, `micro` scale, muted. "Unofficial demonstration. Not affiliated with Rupnagar Organics. For portfolio purposes only."

### Asset Placement
- **Background:** Porcelain `#FAF8F4` with subtle paper texture
- **Separator:** Hairline rule `#242126` at 16% opacity above footer
- **No campaign imagery** — clean typographic close

### Colour
- Background: Porcelain `#FAF8F4`
- Wordmark: Editorial Ink `#242126`
- Nav labels: Deep Orchid `#59376B`
- Links: Editorial Ink `#242126` (hover: Petal Magenta `#A83978`)
- Disclosure: Muted `#6E666F`

### Responsive Behaviour
- Desktop: 3-zone grid, 96px horizontal padding
- Tablet: 2-zone (wordmark left, nav+contact right)
- Mobile: Stacked, 48px vertical rhythm

### Interaction
- **Nav links:** Standard anchor, hover colour shift (180ms)
- **Mobile nav:** Accordion disclosure (300ms max-height)
- **External links:** `rel="noopener noreferrer"`

### Motion
- **Entrance:** None — static footer
- **Hover:** Colour transition only (180ms)
- **Reduced motion:** No change

### Implementation Considerations
- Semantic `<footer>` with `<nav>` for each column
- Wordmark as SVG or styled text (no image)
- Demo disclosure prominent but not dominant
- Copyright: "© 2026 Daisy Organic Demonstration"

---

## Global Implementation Notes

### Asset Integration
- All SVG assets in `assets/optimized/` — reference via absolute path from `public/`
- Product cutouts: conditional render pattern with placeholder fallback
- Responsive images: `<picture>` with desktop/mobile SVG sources

### Typography Loading
- Self-host Cormorant Garamond (OFL) and Manrope (OFL) as WOFF2
- `font-display: swap`, preload critical weights
- Fallback stack: `Cormorant Garamond, Iowan Old Style, Baskerville, Georgia, serif` / `Manrope, Avenir Next, Helvetica Neue, Arial, sans-serif`

### Colour Tokens
- Use CSS custom properties from `design-tokens.json`
- Semantic tokens for theming (surface, text, action, etc.)
- Product accents as `--color-p001` through `--color-p005`

### Accessibility
- All interactive elements: visible focus ring (2px Petal Magenta + 2px Porcelain offset)
- Colour contrast: All text ≥4.5:1 (verified in design tokens)
- Reduced motion: `@media (prefers-reduced-motion: reduce)` disables all non-essential animation
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<article>`

### Performance
- Hero image: `priority`, `fetchPriority="high"`, SVG inline or preloaded
- Other campaign images: lazy-load, `loading="lazy"`
- Decorative SVGs: inline or sprite sheet
- No external font requests (self-hosted)

### Demo Disclosures
- Hero: "Unofficial concept" in micro text near CTA
- Product cards: "Wholesale listing price · MOQ 100 · Image pending authorization"
- Footer: Full disclosure statement
- Wholesale CTA: "Demonstration only"