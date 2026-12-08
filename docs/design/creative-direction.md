# Creative Direction

**Decision Status:** D02 refinement (based on D01 Direction A)
**Campaign Concept:** "Care, in full bloom."
**Positioning:** "DAISY — The Art of Everyday Care"

---

## 1. Creative Vision

An unofficial concept that establishes Daisy Organic as a quiet, precise mark of care — one bloom, one gesture, one moment of relief inside an otherwise rigorous product experience.

The website should feel like a well-made printed object — paper, ink, generous margins, exact captions — with a living botanical element that appears only where it earns its place.

---

## 2. Selected Direction: "The Art of Everyday Care"

### Why This Direction

1. **Grounded in Evidence:** Based on observed white tube packaging with purple-magenta, pink butterfly, cyan-blue, and dark purple dotted graphics
2. **Editorial Quality:** Feels premium without claiming unverified heritage
3. **Small Range Support:** Works beautifully for a 5-product focused range
4. **Color Fidelity:** Porcelain/Ink palette with Orchid and Magenta accents pulls directly from pack family
5. **Typography Harmony:** Cormorant Garamond + Manrope provides editorial beauty with commerce clarity

### Key Attributes

| Attribute | Target |
|---|---|
| Sophisticated | Editorial typography, thoughtful spacing |
| Contemporary | Clean layouts, modern motions |
| Expressive | Product-specific colors from packaging |
| Confident | Clear hierarchy, purposeful composition |
| Elegant | Generous white space, refined details |
| Approachable | Warm tone, accessible design |
| Editorial | Story-led product discovery |
| Commercially Credible | Recognizable commerce patterns |
| Distinctive | Botanical accents, unique color system |

---

## 3. Color System

### Primary Palette

```
Porcelain    #FAF8F4   Page background, primary surface
Editorial Ink #242126   Body text, headings, commerce UI
Deep Orchid  #59376B   Primary accent, links, section rules
Petal Magenta #A83978  Campaign accent, selected states
Soft Lilac   #E6D9F2   Quiet panels, selected rows
Botanical Sage #C8D4BC Botanical illustration washes, secondary tags
```

### Product-Specific Accents

| Product | Color | CSS Token |
|---|---|---|
| P001 Anti Pimple Cream | Magenta `#A83978` | `--color-p001` |
| P002 De Pigmentation | Rose `#A6506C` | `--color-p002` |
| P003 Anti Acne | Cyan `#2E7784` | `--color-p003` |
| P004 Spot Reducer | Orchid `#59376B` | `--color-p004` |
| P005 Shampoo | Sage `#5E7054` | `--color-p005` |

---

## 4. Typography System

### Display Typography
- **Font:** Cormorant Garamond
- **Usage:** Hero headlines, section headings, editorial titles
- **Weights:** 400, 500, 700 only
- **Size:** 32px - 100px
- **Rule:** Never use for body text or product names under 32px

### UI Typography
- **Font:** Manrope
- **Usage:** Body copy, UI, captions, labels
- **Weights:** 400, 500, 600
- **Tabular numerals:** For prices, pack sizes
- **Line height:** 1.62 for paragraphs

---

## 5. Layout Principles

### Grid System
- 12-column editorial grid
- Asymmetric layouts (7/5, 8/4 splits)
- Generous white space and hairline rules
- Max width: 1440px

### Composition Rules
1. **One botanical gesture per viewport** - A shadow, single stem, or circular crop
2. **Image masks over photography** - Subtle reveals, not dramatic
3. **Product tubes as hero elements** - Let packaging speak
4. **Text over imagery** - Editorial storytelling
5. **Negative space as hierarchy** - Not just spacing

---

## 6. Visual Treatment Guidelines

### DO
- Use observed color family (purple, pink, cyan, dark purple)
- Apply editorial typography with restraint
- Create clear visual hierarchy through scale and spacing
- Use animations to guide, not decorate
- Include subtle botanical elements
- Maintain commercial realism

### DON'T
- Imply organic certification or clinical expertise
- Use "herbal," "natural," or "pure" as decoration
- Create fabricated heritage or founder stories
- Copy competitor color/typography combinations
- Use generic e-commerce templates
- Make unverified medical claims

---

## 7. Brand Voice

**Tone:** Plain, warm, precise

**Guidelines:**
- Short sentences
- No medical certainty
- "Care, in full bloom." as campaign line (not clinical claim)
- "The Art of Everyday Care" describes concept, not company history
- Use "seller-listed" or "owner confirmation pending" in research views
- "Demonstration only" disclosure must be visible

---

## 8. Homepage Composition Explorations

### Exploration A: Editorial Hero
- Large hero headline (Cormorant, 100px)
- Product image mask reveal
- Single product focus
- Editorial caption overlay

### Exploration B: Collection Story
- Product carousel hero
- Curated range presentation
- Lifestyle composition
- Multiple product focus

### Selected: Exploration A
Rationale: More distinctive, better showcases the typography system, creates memorable first impression, scales well for the small 5-product range.

---

## 9. Motion Philosophy

- **GSAP + ScrollTrigger:** 1-2 substantial scenes max
- **Motion:** Drawer, quick-view, accordion, hover, route transitions
- **Reduced motion:** Remove pins, scrubs, parallax -- keep content in flow
- **Performance:** No WebGL, no video-first hero, no scroll-jacking

---

## 10. Content Hierarchy

### Homepage Sections

1. **Cinematic Opening** - Large editorial typography + product image
2. **Product Discovery** - Interactive showcase with product-specific colors
3. **Editorial Campaign** - Story section with atmospheric imagery
4. **Collection Discovery** - Beauty browsing section
5. **Product Information** - Editorial system for ingredients/directions
6. **Wholesale Opportunity** - Partnership section
7. **Footer** - Memorable closing with disclosure

---

## 11. Approval Status

⚠️ **UNAPPROVED CONCEPT**

This design system is:
- Based on prior packaging observations (not independently re-inspected)
- Provisional color assignments from pack graphics
- A creative direction, not an official brand identity
- Must not be used publicly without owner approval

---

## 12. Next Steps for D02

1. Implement visual prototype with selected composition
2. Verify typography and color against actual pack photography
3. Test motion system with reduced-motion alternatives
4. Document all components for potential D03 handoff