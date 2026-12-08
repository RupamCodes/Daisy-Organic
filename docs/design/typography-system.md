# Typography System

**Version:** D02 provisional
**Status:** Not owner-approved

---

## 1. Type Pairing

**Primary:** Cormorant Garamond + Manrope

| Font | Usage | Size Range | Weight |
|---|---|---|---|
| **Cormorant Garamond** | Display, hero headlines, section headings, editorial titles | 32px - 100px | 400, 500, 700 |
| **Manrope** | Body text, UI, captions, labels, forms, navigation | 12px - 24px | 400, 500, 600 |

---

## 2. Font Roles and Hierarchy

### Display Typography

| Variable | Value | Usage | Notes |
|---|---|---|---|
| `display1` | `clamp(4.5rem, 11.2vw, 10.5rem)` | Hero headlines, cinematic opening | Cormorant Garamond 300/400; line-height 0.84; letter-spacing -0.035em |
| `display2` | `clamp(3.25rem, 7.4vw, 7rem)` | Section displays, major editorial | Cormorant Garamond 400/500; line-height 0.9 |
| `display3` | `clamp(2.4rem, 4.6vw, 4.5rem)` | Editorial subheads, product titles | Cormorant Garamond 500; line-height 1 |

### Heading System

| Variable | Value | Usage | Notes |
|---|---|---|---|
| `h1` | `clamp(2.75rem, 5vw, 5rem)` | Page titles, major headings | Editorial Ink 700 |
| `h2` | `clamp(2.25rem, 3.6vw, 3.75rem)` | Section headings | Editorial Ink 600 |
| `h3` | `clamp(1.65rem, 2.4vw, 2.35rem)` | Subsection headings | Editorial Ink 600 |
| `h4` | `1.375rem` | Card titles, product names | Editorial Ink 500 |

### Body Text System

| Variable | Value | Usage | Notes |
|---|---|---|---|
| `bodyLarge` | `clamp(1.05rem, 1.35vw, 1.25rem)` | Lead paragraphs, introductory text | Manrope 400; line-height 1.62 |
| `body` | `1rem` | Standard body copy | Manrope 400; line-height 1.62 |
| `bodySmall` | `0.9375rem` | Secondary body, captions | Manrope 400; line-height 1.62 |
| `ui` | `0.875rem` | UI labels, form labels | Manrope 500; line-height 1.4 |
| `label` | `0.75rem` | Form labels, overline | Manrope 600; letter-spacing 0.14em |
| `micro` | `0.6875rem` | Minimum 11px | Manrope 500; uppercase; letter-spacing 0.18em |

---

## 3. Line Lengths and Readability

| Context | Max Characters | Implementation |
|---|---|---|
| Body text | 66 - 72 characters | `max-width: 66ch` |
| Narrow prose | 46 characters | `max-width: 46ch` |
| Caption text | 34 characters | `max-width: 34ch` |
| Page content | 1440px container | `max-width: 1440px` |

**Rule:** No line should exceed 72 characters for optimal readability.

---

## 4. Font Weights and Usage Rules

### Cormorant Garamond

```
Usage: Display typography only (32px and above)
Avoid: Use below 32px without 500/700 weight
Line heights: 0.8-1.0 for displays, never use for body text
Letter spacing: Negative values acceptable for headlines
```

### Manrope

```
Usage: All commerce UI, body copy, labels, forms
Tabular numerals: Use for prices, pack sizes
Line heights: 1.6 for paragraphs, 1.4 for UI elements
Letter spacing: 0.14em for uppercase labels
```

---

## 5. Responsive Typography

### Fluid Scaling Implementation

Typography uses CSS `clamp()` for fluid scaling:

```css
/* Example implementation */
.hero-title {
  font-size: clamp(4.5rem, 11.2vw, 10.5rem);
  line-height: 0.84;
  letter-spacing: -0.035em;
}

.section-heading {
  font-size: clamp(2.25rem, 3.6vw, 3.75rem);
  line-height: 1.02;
}

.body-text {
  font-size: 1rem;
  line-height: 1.62;
}
```

### Breakpoint Adjustments

| Breakpoint | 320px | 390px | 768px | 1024px | 1440px | 1920px |
|---|---|---|---|---|---|---|
| `display1` | 48px | 64px | 96px | 105px | 105px | 105px |
| `h1` | 27px | 40px | 50px | 50px | 50px | 50px |
| `h2` | 22px | 32px | 37px | 37px | 37px | 37px |
| `h3` | 17px | 24px | 24px | 24px | 24px | 24px |
| `body` | 14px | 16px | 16px | 16px | 16px | 16px |

---

## 6. Visual Hierarchy

### Editorial Hierarchy

```
Hero Headline (display1)
    ↓
Section Heading (h1 / display2)
    ↓
Subsection Heading (h2 / display3)
    ↓
Product Title (h3)
    ↓
Body Large (bodyLarge)
    ↓
Body (body)
    ↓
Caption (bodySmall)
    ↓
Label (ui)
    ↓
Micro (label/micro)
```

### Commerce Hierarchy

```
Product Name (h3)
    ↓
Pack Size (ui/label)
    ↓
Price (bodyLarge/bold)
    ↓
Description (body)
    ↓
Ingredients/Directions (bodySmall)
    ↓
Disclaimers (micro)
```

---

## 7. Accessibility Considerations

- **Minimum text size:** 12px (0.75rem) for labels and UI elements
- **Body text:** 16px (1rem) minimum
- **Line height:** Minimum 1.4 for UI, 1.5 for body
- **Contrast:** All text meets WCAG 2.2 AA minimum (4.5:1)
- **Focus visibility:** `focus-visible` with 2px ring

---

## 8. Font Licensing

**Cormorant Garamond**
- License: Open Font License (OFL)
- Source: Google Fonts, Adobe Fonts
- Status: Free for commercial use
- Hosting: Local self-hosting recommended for privacy

**Manrope**
- License: Open Font License (OFL)  
- Source: Google Fonts
- Status: Free for commercial use
- Hosting: Local self-hosting recommended for privacy

---

## 9. Implementation Notes

1. **Self-hosting fonts** is recommended for D02 prototype to maintain privacy
2. **Fallback fonts** must be specified for when custom fonts fail to load
3. **Font-display: swap** ensures content visibility during font load
4. **Variable font axes** should not be animated on scroll (performance)

---

## 10. Font Loading Strategy (D02 Prototype)

```html
<!-- Self-hosted font files -->
<link rel="preload" href="/fonts/cormorant-garamond.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>

<style>
@font-face {
  font-family: 'Cormorant Garamond';
  src: url('/fonts/cormorant-garamond.woff2') format('woff2');
  font-display: swap;
  font-weight: 400 700;
}
@font-face {
  font-family: 'Manrope';
  src: url('/fonts/manrope.woff2') format('woff2');
  font-display: swap;
  font-weight: 400 600;
}
</style>
```