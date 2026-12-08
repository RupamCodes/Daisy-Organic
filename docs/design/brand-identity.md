# Brand Identity (D02 Concept)

**Status:** UNAPPROVED CONCEPT — Not an official brand identity

---

## 1. Disclaimer

This document outlines a provisional creative direction for an unofficial Daisy Organic e-commerce demonstration. It is **not** an authorized brand identity and must not be used publicly without explicit owner approval.

---

## 2. Concept Identity

### Name Positioning
**"DAISY" — The Art of Everyday Care**

A concept positioning for a small, treatment-led product range that emphasizes:
- Precision in formulation
- Everyday ritual
- Botanical sensitivity
- Indian context (Hooghly, West Bengal)

### Character Attributes
- **Precise** — Careful ingredient selection, clear instructions
- **Quiet** — Understated, not loud marketing
- **Botanical** — Plant-derived, not clinical
- **Authentic** — Honest about unknowns, no fake claims

---

## 3. Wordmark Treatment

### Concept Lockup
```
DAISY
Organic
```

### Specifications
- **Display font:** Cormorant Garamond 500
- **Casual font:** Manrope 500
- **Kerning:** -0.035em (tightly set)
- **Line height:** 0.84
- **Color:** Editorial Ink (#242126)

### Clear Space
Minimum 1x the height of the "DAISY" text on all sides. Do not place any graphical elements, text, or photography within this zone.

---

## 4. Secondary Typography

### Editorial Lockup
Product name in Cormorant Garamond 500, followed by attribute line in Manrope 400:

```
Anti Pimple Cream
Clary sage based formula
```

### Information Hierarchy
- Product name: 2.35rem Cormorant
- Attribute: 1rem Manrope
- Meta: 0.875rem Manrope 400

---

## 5. Abstract Symbol

### Botanical Motif
A single abstract petal formation derived from:
- White tube base
- Purple-magenta, pink, cyan accent graphics
- Botanical vocabulary in seller descriptions

### Usage
- Reserved for hero sections
- Editorial backgrounds
- Subtle watermark overlays (10% opacity)

### Not To Be Used As
- Logo replacement
- Packaging element
- Certification marker
- Organic claim indicator

---

## 6. Brand Proportions

### Vertical Rhythm
- Base unit: 6px
- Headings: multiples of 1.5x base (9px, 13.5px, 20.25px...)
- Paragraph spacing: 24px (4x base)
- Section spacing: 48-96px (8x, 16x base)

### Horizontal Proportions
- Minimum readable width: 66 characters (440-720px)
- Page max width: 1440px
- Gutters: 48px desktop, 24px mobile

---

## 7. Color System

### Primary Palette

```
Porcelain    #FAF8F4   Page background
Editorial    #242126   Primary text
Orchid       #59376B   Primary accent
Magenta      #A83978   Campaign accent
Lilac        #E6D9F2   Quiet backgrounds
Sage         #C8D4BC   Botanical secondary
```

### Semantic Tokens

| Token | Value | Usage |
|---|---|---|
| `--surface` | `#FAF8F4` | Page background |
| `--text-primary` | `#242126` | Body, headings |
| `--text-secondary` | `#5E5661` | Supporting text |
| `--text-muted` | `#6E666F` | Less important |
| `--accent` | `#59376B` | Links, rules |
| `--accent-campaign` | `#A83978` | Highlights |
| `--focus-ring` | `#A83978` | Focus indicators |
| `--border` | `rgba(36, 33, 38, 0.16)` | Hairline rules |

### State Colors

| State | Color | Usage |
|---|---|---|
| Success | `#2F6B4F` | Confirmation, completion |
| Warning | `#8A5A18` | Caution notices |
| Error | `#C62828` | Form errors, invalid states |
| Disabled | `#8A8385` | Inactive elements |

---

## 8. Product-Specific Accents

### Color Assignments

| Product | Name | Color | CSS |
|---|---|---|---|
| P001 | Anti Pimple Cream | Magenta | `--accent-p001: #A83978` |
| P002 | De Pigmentation | Rose | `--accent-p002: #A6506C` |
| P003 | Anti Acne Gel/Cream | Cyan | `--accent-p003: #2E7784` |
| P004 | Spot Reducer | Orchid | `--accent-p004: #59376B` |
| P005 | Hair Fall Shampoo | Sage | `--accent-p005: #5E7054` |

**Note:** These colors are derived from prior pack observations. They are provisional art directions, not packaging evidence.

---

## 9. Application Context

### Where These Colors Apply

✅ Product cards with accent borders
✅ Section headings and rules
✅ Link colors
✅ Button states
✅ Interactive elements

### Where These Do NOT Apply

❌ Product photography (uses actual pack colors)
❌ Packaging representations (requires authorized images)
❌ Certification claims (no organic certification)
❌ Medical authority statements

---

## 10. Brand Extensions

### Imagery Style
- Neutral backgrounds
- Clean compositions
- Botanical accents
- Product-focused, not lifestyle-heavy

### Illustration Guidelines
- Single botanical elements
- Subtle watercolor washes
- No decorative patterns
- No cultural appropriation

### Motion Style
- Editorial pacing
- Subtle reveals
- No autoplay
- Full reduced-motion alternatives

---

## 11. Clear Space & Minimum Sizes

### Brand Mark Clear Space
The "DAISY" wordmark requires minimum clear space equal to the height of the "DAISY" text on all sides.

### Minimum Sizes
- **Display type:** 32px minimum (Cormorant should not be used smaller)
- **Body text:** 16px minimum
- **Interactive elements:** 44px minimum touch target
- **Logo:** 24px minimum for recognition

---

## 12. Forbidden Applications

The following are **NEVER** to be implied or presented:

- Organic certification
- Clinical efficacy
- Dermatologist approval
- Herbal heritage
- Founder story
- Manufacturing history
- Consumer statistics
- Review ratings

---

## 13. Ownership Status

| Element | Owner | Status |
|---|---|---|
| DAISY name | Rupnagar Organics | Trademark registered |
| Organic modifier | Seller claim | Not verified |
| Logo | Unknown | Requires authorization |
| Packaging | Unknown | Requires photos |
| Product info | Seller listing | Research record only |

**Action Required:** Owner confirmation needed for any public use.

---

## 14. Implementation Notes

For CSS implementation:
```css
:root {
  --color-porcelain: #FAF8F4;
  --color-editorial: #242126;
  --color-orchid: #59376B;
  --color-magenta: #A83978;
  --color-lilac: #E6D9F2;
  --color-sage: #C8D4BC;
  --color-cyan: #2E7784;
}
```

Font loading for D02 prototype should prefer local self-hosted files for privacy.