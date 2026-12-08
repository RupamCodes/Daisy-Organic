# Design System

**Version:** D02 provisional
**Status:** Not owner-approved

---

## 1. Overview

This design system is for an unofficial Daisy Organic e-commerce demonstration. It establishes a premium, botanical-inspired aesthetic based on observed packaging evidence while maintaining commercial realism and accessibility.

---

## 2. Core Principles

### Visual Sophistication, Low Cognitive Complexity

The design system balances:
- **High visual quality:** Premium typography, thoughtful spacing, intentional color
- **Low complexity:** Clear hierarchy, minimal UI chrome, straightforward navigation
- **Commercial credibility:** Recognizable commerce patterns without generic templates
- **Editorial quality:** Storytelling through layout and motion

---

## 3. Layout Grid

### Desktop (1440px)

```
[24px] [12 columns of 96px] [24px]
       |   |   |   |   |   |   |   |   |   |   |   |
       
Gutter: 96px between columns
Column width: 96px
Side padding: 24px (fluid: 48-64px)
```

### Mobile (390px)

```
[12px] [144px] x 3 cards [12px]
OR
[12px] [68px] x 5 [24px] [68px] x 5 [12px]
```

---

## 4. Spacing Scale

| Token | Value | Usage |
|---|---|---|
| 0 | 0 | Negative margins, overlay states |
| 1 | 4px | Between inline elements |
| 2 | 8px | Small padding, element gaps |
| 3 | 12px | Compact padding, icon gaps |
| 4 | 16px | Medium padding, column gaps |
| 5 | 24px | Large padding, mobile gutters |
| 6 | 32px | Section padding, desktop gutters |
| 7 | 48px | Between sections |
| 8 | 64px | Major section spacing |
| 9 | 96px | Between major editorial sections |
| 10 | 128px | Hero section padding |

---

## 5. Color System Implementation

### Primary Colors

| Token | Color | Usage |
|---|---|---|
| `--color-surface` | `#FAF8F4` | Page background |
| `--color-text-primary` | `#242126` | Body, headings |
| `--color-accent` | `#59376B` | Links, rules, primary buttons |
| `--color-campaign` | `#A83978` | Highlights, secondary actions |

### Product-Specific Accents

| Product | Color | CSS Variable |
|---|---|---|
| P001 Anti Pimple Cream | Magenta `#A83978` | `--color-p001` |
| P002 De Pigmentation | Rose `#A6506C` | `--color-p002` |
| P003 Anti Acne | Cyan `#2E7784` | `--color-p003` |
| P004 Spot Reducer | Orchid `#59376B` | `--color-p004` |
| P005 Shampoo | Sage `#5E7054` | `--color-p005` |

---

## 6. Component Principles

### Product Card

```css
.product-card {
  background: #FFFFFF;
  border: 1px solid rgba(36, 33, 38, 0.16);
  border-radius: 2px;
  padding: 16px;
  transition: border-color 180ms ease-out;
}

.product-card:hover {
  border-color: rgba(36, 33, 38, 0.42);
}
```

### Button

```css
.btn-primary {
  background: #59376B;
  color: #FFFFFF;
  padding: 12px 24px;
  border-radius: 2px;
  font-weight: 500;
  transition: background-color 180ms;
}

.btn-primary:hover {
  background: #452A54;
}

.btn-campaign {
  background: #A83978;
  color: #FFFFFF;
}
```

### Input

```css
.input {
  font-family: Manrope, sans-serif;
  font-size: 1rem;
  padding: 12px 16px;
  border: 1px solid rgba(36, 33, 38, 0.16);
  border-radius: 2px;
  outline: none;
  transition: border-color 180ms;
}

.input:focus {
  border-color: #59376B;
  ring: 2px solid #A83978;
}
```

---

## 7. Motion System

### Duration Scale

| Purpose | Duration |
|---|---|
| Instant feedback | 0ms |
| UI interactions | 180ms |
| Modal dialogs | 240ms |
| Base transitions | 420ms |
| Editorial reveals | 600ms |
| Cinematic reveals | 900ms |
| Hero animations | 1400ms |

### Easing Curves

```css
/* Standard ease-out for entrances */
--ease-out: cubic-bezier(0, 0, 0.2, 1);

/* Standard ease-in for exits */
--ease-in: cubic-bezier(0.4, 0, 1, 1);

/* Standard in-out */
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
```

### Stagger Timing

| Purpose | Delay |
|---|---|
| Line reveals | 110ms |
| Item grids | 60ms |

---

## 8. Breakpoints

| Name | Width | Usage |
|---|---|---|
| xs | 320px | Minimum mobile |
| sm | 390px | iPhone 14 Pro Max |
| md | 768px | Tablet portrait |
| lg | 1024px | Tablet landscape |
| xl | 1440px | Desktop standard |
| xxl | 1920px | Desktop large |

---

## 9. Z-Index Layers

```css
--z-base: 0;
--z-sticky: 20;
--z-header: 40;
--z-drawer: 60;
--z-dialog: 80;
--z-skip-link: 100;
```

---

## 10. Component Library Reference

The following components from research resources will be adapted:

| Component | Source | Status |
|---|---|---|
| Hero with image mask | Transitions.dev | Design reference |
| Product carousel | Bencho | Adapt for CSS-based |
| Product card | BoardUI | Implement natively |
| Cart drawer | BoardUI | Implement natively |
| Quick view modal | BoardUI | Implement natively |
| Animated tabs | Bencho | Adapt for product variants |
| Accordion | Bencho | Adapt for product details |
| Mobile nav | OriginKit | Adapt for minimal range |
| Progress indicator | BEUI | Adapt for checkout |
| Form validation | BEUI | Adapt for inquiry forms |

---

## 11. Accessibility Standards

### Contrast Ratios (AA Minimum)
- Text on Porcelain: 14.99:1 (AAA)
- Text on Soft Lilac: 11.79:1 (AAA)
- Text on Paper: 13.33:1 (AAA)
- Text on Botanical Sage: 10.30:1 (AAA)

### Keyboard Navigation
- All interactive elements must be keyboard accessible
- Focus indicators visible on all states
- Logical tab order follows visual hierarchy

### Reduced Motion
- All animations respect `prefers-reduced-motion`
- Static fallbacks provided
- Animation never required for content access

---

## 12. Content Guidelines

### Copy Tone
- Plain, warm, precise
- Short sentences
- No medical certainty claims
- "Unverified" status clearly indicated

### Visual Content
- No fake heritage or clinical imagery
- No certification badges
- Neutral placeholders where product images unavailable
- Product-specific colors derived from pack observations

---

## 13. Token Implementation Example

```css
:root {
  /* Colors */
  --color-porcelain: #FAF8F4;
  --color-editorial-ink: #242126;
  --color-deep-orchid: #59376B;
  --color-petal-magenta: #A83978;
  --color-soft-lilac: #E6D9F2;
  --color-botanical-sage: #C8D4BC;
  
  /* Product Accents */
  --color-p001: #A83978;
  --color-p002: #A6506C;
  --color-p003: #2E7784;
  --color-p004: #59376B;
  --color-p005: #5E7054;
  
  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 64px;
  
  /* Border radius */
  --radius-sm: 2px;
  --radius-default: 4px;
  --radius-pill: 9999px;
}
```

---

## 14. Next Steps

1. Implement component prototypes
2. Verify responsive behavior
3. Test accessibility compliance
4. Optimize for performance