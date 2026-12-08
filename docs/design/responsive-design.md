# Responsive Design System

**D02 — Daisy Organic**

---

## 1. Breakpoints and Viewports

| Name | Width | Device Context |
|---|---|---|
| xs | 320px | Minimum mobile, feature phones |
| sm | 390px | iPhone 14 Pro Max, large phones |
| md | 768px | iPad portrait, small tablets |
| lg | 1024px | Tablet landscape, small laptops |
| xl | 1440px | Desktop standard, MacBook Pro 14" |
| xxl | 1920px | Desktop large, 27" monitors |

---

## 2. Grid System

### Desktop (1440px)

```
[24px] [12 columns of 96px] [24px]
       |   |   |   |   |   |   |   |   |   |   |   |
       
Gutter: 96px (48px * 2)
Padding: 24px (fluid: 32-64px)
```

### Mobile (390px)

```
[12px] [108px] x 3 cards [12px] + 12px gaps
```

### Tablet (768px)

```
[32px] [68px] x 4 cards [32px] + 24px gaps
```

---

## 3. Typography Scaling

### Desktop Scaling

| Element | Min (320px) | Ideal (1440px) | Line Height |
|---|---|---|---|
| Hero title | 3.5rem (56px) | clamp(3rem, 5vw, 5rem) | 0.84 |
| Section title | 2.25rem | clamp(2.25rem, 3.6vw, 3.75rem) | 1.02 |
| Heading 1 | 2.75rem | clamp(2.75rem, 5vw, 5rem) | 1.02 |
| Heading 2 | 2.25rem | 2.35rem | 1.02 |
| Body | 1rem | 1rem | 1.62 |

### Mobile Adaptations

```css
@media (max-width: 768px) {
  .display-1 { font-size: 3rem; line-height: 0.86; }
  .title-1 { font-size: 2rem; }
  .eyebrow { font-size: 0.875rem; }
}

@media (max-width: 390px) {
  .site-header__inner { flex-direction: column; }
  .header-actions { margin-top: 16px; }
}
```

---

## 4. Layout Patterns by Breakpoint

### Header Navigation

| Viewport | Pattern | Key Changes |
|---|---|---|
| 320-767px | Hamburger menu | Icon-only, overlay navigation |
| 768-1023px | Condensed nav | Logo left, links right |
| 1024px+ | Full nav | All links visible |

### Hero Section

| Viewport | Composition |
|---|---|
| 320-500px | Stacked: title, image, cta |
| 501-1023px | Asymmetrical: title left, image right |
| 1440px+ | Full editorial: title large, image detailed |

### Product Grid

| Viewport | Columns | Gutters |
|---|---|---|
| 320px | 1 | 12px |
| 390px | 3 | 12px |
| 768px | 4 | 24px |
| 1024px | 4 | 32px |
| 1440px | 5 | 48px |

---

## 5. Mobile-First Design Decisions

### Navigation

**Mobile Menu Overlay**
```html
<div class="menu-overlay" role="dialog" aria-modal="true">
  <button class="menu-overlay__close">×</button>
  <nav>
    <a href="shop.html">The collection</a>
    <a href="#practice">Our practice</a>
    <!-- etc -->
  </nav>
</div>
```

- Focus trap when open
- ESC to close
- Aria-hidden on backdrop
- No scroll on body

### Sticky Purchase Controls

On product detail (mobile):
```css
.sticky-purchase {
  position: sticky;
  bottom: 0;
  background: #FAF8F4;
  padding: 16px;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.08);
  z-index: 60;
}
```

### Touch Interactions

Minimum touch targets: 44px × 44px

```css
.button, .nav-link, .thumbnail-selector {
  min-height: 44px;
  min-width: 44px;
  padding: 12px 16px;
}
```

---

## 6. No Horizontal Overflow

All layouts use:
- `max-width` on containers
- `overflow-x: hidden` on body
- Percentage-based widths for fluidity

---

## 7. Breakpoint Media Queries

```css
/* Mobile first */
.site-header { padding: 16px 24px; }

/* Tablet */
@media (min-width: 768px) {
  .site-header { padding: 24px 48px; }
  .product-grid { grid-template-columns: repeat(4, 1fr); }
}

/* Desktop */
@media (min-width: 1024px) {
  .site-header { padding: 32px 64px; }
  .container { max-width: 1440px; margin: 0 auto; }
}

/* Large desktop */
@media (min-width: 1440px) {
  .site-header { padding: 48px 96px; }
  .container { padding: 0 48px; }
}

/* 4K */
@media (min-width: 1920px) {
  .container { max-width: 1680px; }
}
```

---

## 8. Image Composition

### Responsive Images

```html
<picture>
  <source media="(min-width: 1440px)" srcset="product-xl.jpg 2x, product-lg.jpg 1x">
  <source media="(min-width: 768px)" srcset="product-lg.jpg 2x, product-md.jpg 1x">
  <img src="product-sm.jpg" alt="Product description">
</picture>
```

### Container Queries (Future CSS)

```css
@container (min-width: 300px) {
  .product-card { grid-template-columns: 1fr 2fr; }
}
```

---

## 9. Component Responsiveness

### Product Card

| Viewport | Image | Title | Info |
|---|---|---|---|
| 320px | Full width | Center | Below |
| 390px | 80px wide | Left of info | To right |
| 768px+ | 96px wide | Inline | Inline |

### Cart Drawer

| Viewport | Position | Width |
|---|---|---|
| 320-767px | Right overlay | 100% (push content) |
| 768px+ | Right panel | 420px standard |

---

## 10. Testing Requirements

### Required Breakpoints for Verification

- [ ] 320px (minimum mobile)
- [ ] 390px (iPhone 14 Pro Max)
- [ ] 768px (iPad portrait)
- [ ] 1024px (tablet landscape)
- [ ] 1440px (desktop)
- [ ] 1920px (large desktop)

### Test Checklist

- [ ] No horizontal overflow at any breakpoint
- [ ] Tap targets >= 44px on mobile
- [ ] Text remains readable (min 14px body)
- [ ] Images resize appropriately
- [ ] Navigation usable with touch
- [ ] Cart drawer accessible
- [ ] Forms usable on mobile

---

## 11. Progressive Enhancement

### Base (No JS)

Content visible and navigable via HTML/CSS only. Animations are CSS-based with graceful fallbacks.

### Enhanced (With JS)

- Interactive tabs
- Image carousel
- Form validation
- Motion animations

### Enhanced Further (With Motion)

- GSAP/ScrollTrigger animations
- Hero choreography
- Scroll-driven reveals

---

## 12. Mobile Design Philosophy

### What Makes a Good Mobile Experience for Daisy

1. **Primary action always accessible** - Cart and CTA always within thumb reach
2. **Content focused** - No unnecessary chrome, essential information prioritized
3. **Images optimized** - Product-focused, tap to zoom
4. **Forms minimal** - Only required fields, clear labels
5. **Touch-friendly** - Large tap targets, adequate spacing

### Mobile Navigation Pattern

```
[☰]  [DAISY Organic]  [🛒]
   Hero title
   [Explore products]
   
[Overlay menu]
×
01. The collection
02. Our practice
03. Provenance
04. Wholesale
```