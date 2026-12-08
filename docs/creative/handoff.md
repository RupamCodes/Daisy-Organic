# Creative Asset Handoff — D04 Daisy Organic

**Prepared for:** Primary Engineering Agent (D03)
**Date:** 2026-12-08
**Creative Lab Workspace:** `/Users/rupamdolui/daisy-organic-creative-lab`
**Status:** Ready for integration after owner review

---

## Integration Protocol

1. **Owner reviews both D03 (engineering) and D04 (creative) results**
2. **Owner confirms photography path** (provide assets / commission / placeholders only)
3. **Engineering agent copies assets from creative-lab to application `public/`**
4. **Engineering agent implements using blueprints in `creative/`**
5. **No automated copy — manual integration after approval**

---

## Asset Inventory & Destination Mapping

### Hero Campaign (Section 01)

| Asset | Creative-Lab Source | Recommended App Destination | Section | Variants | Focal Point | Rights | Optimization | CSS/Animation |
|---|---|---|---|---|---|---|---|---|
| Hero Desktop | `assets/optimized/hero/hero-desktop-campaign.svg` | `public/assets/hero/hero-desktop.svg` | 01 | Desktop only | Center-center | Concept-only | SVG (8.2 KB) | GSAP mask expand; `priority` Image |
| Hero Mobile | `assets/optimized/hero/hero-mobile-campaign.svg` | `public/assets/hero/hero-mobile.svg` | 01 | Mobile only | Center-center | Concept-only | SVG (6.8 KB) | CSS media query swap; `priority` Image |

### Deep Orchid Editorial (Section 03)

| Asset | Creative-Lab Source | Recommended App Destination | Section | Variants | Focal Point | Rights | Optimization | CSS/Animation |
|---|---|---|---|---|---|---|---|---|
| Editorial Desktop | `assets/optimized/campaigns/deep-orchid-editorial.svg` | `public/assets/campaigns/editorial-desktop.svg` | 03 | Desktop only | Center-center | Concept-only | SVG (12.4 KB) | GSAP ScrollTrigger parallax; entrance reveal |
| Editorial Mobile | `assets/optimized/campaigns/deep-orchid-editorial-mobile.svg` | `public/assets/campaigns/editorial-mobile.svg` | 03 | Mobile only | Center-center | Concept-only | SVG (9.1 KB) | Entrance reveal only (no parallax) |

### Face Care Collection (Section 04)

| Asset | Creative-Lab Source | Recommended App Destination | Section | Variants | Focal Point | Rights | Optimization | CSS/Animation |
|---|---|---|---|---|---|---|---|---|
| Face Care Desktop | `assets/optimized/collections/face-care-artwork.svg` | `public/assets/collections/face-care-desktop.svg` | 04 | Desktop only | Center-center | Concept-only | SVG (9.7 KB) | Staggered entrance (60ms delay) |
| Face Care Mobile | `assets/optimized/collections/face-care-artwork-mobile.svg` | `public/assets/collections/face-care-mobile.svg` | 04 | Mobile only | Center-center | Concept-only | SVG (7.3 KB) | Staggered entrance |

### Hair Care Collection (Section 04)

| Asset | Creative-Lab Source | Recommended App Destination | Section | Variants | Focal Point | Rights | Optimization | CSS/Animation |
|---|---|---|---|---|---|---|---|---|
| Hair Care Desktop | `assets/optimized/collections/hair-care-artwork.svg` | `public/assets/collections/hair-care-desktop.svg` | 04 | Desktop only | Center-center | Concept-only | SVG (9.3 KB) | Staggered entrance (60ms delay) |
| Hair Care Mobile | `assets/optimized/collections/hair-care-artwork-mobile.svg` | `public/assets/collections/hair-care-mobile.svg` | 04 | Mobile only | Center-center | Concept-only | SVG (7.1 KB) | Staggered entrance |

### Brand Storytelling (Section 05)

| Asset | Creative-Lab Source | Recommended App Destination | Section | Variants | Focal Point | Rights | Optimization | CSS/Animation |
|---|---|---|---|---|---|---|---|---|
| Story Desktop | `assets/optimized/campaigns/brand-storytelling.svg` | `public/assets/campaigns/storytelling-desktop.svg` | 05 | Desktop only | Center-center | Concept-only | SVG (11.8 KB) | Fade-in + translateY (420ms) |
| Story Mobile | `assets/optimized/campaigns/brand-storytelling-mobile.svg` | `public/assets/campaigns/storytelling-mobile.svg` | 05 | Mobile only | Center-center | Concept-only | SVG (8.9 KB) | Fade-in + translateY |

### Wholesale Partnership (Section 06)

| Asset | Creative-Lab Source | Recommended App Destination | Section | Variants | Focal Point | Rights | Optimization | CSS/Animation |
|---|---|---|---|---|---|---|---|---|
| Wholesale Desktop | `assets/optimized/campaigns/wholesale-partnership.svg` | `public/assets/campaigns/wholesale-desktop.svg` | 06 | Desktop only | Center-center | Concept-only | SVG (7.6 KB) | Fade-in (420ms) |
| Wholesale Mobile | `assets/optimized/campaigns/wholesale-partnership-mobile.svg` | `public/assets/campaigns/wholesale-mobile.svg` | 06 | Mobile only | Center-center | Concept-only | SVG (6.2 KB) | Fade-in |

### Decorative Elements (Global)

| Asset | Creative-Lab Source | Recommended App Destination | Usage | Rights | Optimization |
|---|---|---|---|---|---|
| Botanical Stem | `assets/optimized/decorative/botanical-stem-motif.svg` | `public/assets/decorative/botanical-stem.svg` | Hero accent, footer, editorial | Concept-only | SVG (1.2 KB) |
| Graphic Masks | `assets/optimized/decorative/graphic-masks.svg` | `public/assets/decorative/masks.svg` | Clip-path refs (inline SVG defs) | Concept-only | SVG (2.1 KB) |
| Silhouettes | `assets/optimized/decorative/abstract-silhouettes.svg` | `public/assets/decorative/silhouettes.svg` | Background texture, loading | Concept-only | SVG (3.4 KB) |
| Separators | `assets/optimized/decorative/section-separators.svg` | `public/assets/decorative/separators.svg` | Section dividers | Concept-only | SVG (2.8 KB) |
| Decorative Elements | `assets/optimized/decorative/decorative-elements.svg` | `public/assets/decorative/elements.svg` | Inline accents, corners | Concept-only | SVG (3.1 KB) |
| Background Textures | `assets/optimized/decorative/background-textures.svg` | `public/assets/decorative/textures.svg` | Pattern defs (CSS `background-image`) | Concept-only | SVG (4.7 KB) |

---

## Product Placeholders (Section 02)

**No product photography assets exist.** All five products use clearly labelled neutral placeholders.

| Product | Accent Color | Soft Accent | Placeholder Style | Status | Owner Approval Needed |
|---|---|---|---|---|---|
| P001 Anti Pimple Cream | `#A83978` | `#F0DCE7` | Gradient bg + dashed border | Pending photography | ✅ Yes |
| P002 De Pigmentation Cream | `#A6506C` | `#F2DFE4` | Gradient bg + dashed border | Pending photography | ✅ Yes |
| P003 Anti Acne Cream/Gel | `#2E7784` | `#DDECEC` | Gradient bg + dashed border | Pending photography + format confirmation | ✅ Yes |
| P004 Spot Reducer Face Lotion | `#59376B` | `#E6D9F2` | Gradient bg + dashed border | Pending photography | ✅ Yes |
| P005 Hair Fall Resistance Shampoo | `#5E7054` | `#E4E8DD` | Gradient bg + dashed border | Pending photography + format confirmation | ✅ Yes |

**Implementation Pattern:**
```tsx
// Product card image placeholder
<div className="product-image-placeholder" style={{
  background: `linear-gradient(135deg, ${softAccent} 0%, ${softAccent}80 100%)`,
  borderColor: accentColor
}}>
  <span>{product.displayName}</span>
  <span className="placeholder-note">Image pending authorization</span>
</div>

// When authorized cutout arrives:
{product.cutoutUrl ? (
  <Image
    src={product.cutoutUrl}
    alt={product.displayName}
    fill
    className="product-cutout"
    style={{ clipPath: 'url(#organic-mask)' }}
  />
) : (
  <Placeholder {...props} />
)}
```

---

## Color Tokens (CSS Custom Properties)

Copy from `design-tokens.json` → `app/globals.css`:

```css
:root {
  --color-porcelain: #FAF8F4;
  --color-editorial-ink: #242126;
  --color-deep-orchid: #59376B;
  --color-petal-magenta: #A83978;
  --color-soft-lilac: #E6D9F2;
  --color-botanical-sage: #C8D4BC;
  --color-paper: #F1EAE1;
  --color-rose: #A6506C;
  --color-mineral-cyan: #2E7784;
  --color-deep-sage: #5E7054;
  
  /* Product accents */
  --color-p001: #A83978; --color-p001-soft: #F0DCE7;
  --color-p002: #A6506C; --color-p002-soft: #F2DFE4;
  --color-p003: #2E7784; --color-p003-soft: #DDECEC;
  --color-p004: #59376B; --color-p004-soft: #E6D9F2;
  --color-p005: #5E7054; --color-p005-soft: #E4E8DD;
}
```

---

## Typography Implementation

### Font Files (Self-hosted)
- `public/fonts/cormorant-garamond-400.woff2`
- `public/fonts/cormorant-garamond-500.woff2`
- `public/fonts/cormorant-garamond-700.woff2`
- `public/fonts/manrope-400.woff2`
- `public/fonts/manrope-500.woff2`
- `public/fonts/manrope-600.woff2`

### @font-face (globals.css)
```css
@font-face {
  font-family: 'Cormorant Garamond';
  src: url('/fonts/cormorant-garamond-400.woff2') format('woff2');
  font-weight: 400; font-display: swap;
}
@font-face {
  font-family: 'Cormorant Garamond';
  src: url('/fonts/cormorant-garamond-500.woff2') format('woff2');
  font-weight: 500; font-display: swap;
}
@font-face {
  font-family: 'Cormorant Garamond';
  src: url('/fonts/cormorant-garamond-700.woff2') format('woff2');
  font-weight: 700; font-display: swap;
}
@font-face {
  font-family: 'Manrope';
  src: url('/fonts/manrope-400.woff2') format('woff2');
  font-weight: 400; font-display: swap;
}
@font-face {
  font-family: 'Manrope';
  src: url('/fonts/manrope-500.woff2') format('woff2');
  font-weight: 500; font-display: swap;
}
@font-face {
  font-family: 'Manrope';
  src: url('/fonts/manrope-600.woff2') format('woff2');
  font-weight: 600; font-display: swap;
}
```

### Utility Classes
```css
.font-display { font-family: 'Cormorant Garamond', serif; }
.font-ui { font-family: 'Manrope', sans-serif; }
.text-display1 { font-size: clamp(4.5rem, 11.2vw, 10.5rem); line-height: 0.84; letter-spacing: -0.035em; font-weight: 300; }
.text-display2 { font-size: clamp(3.25rem, 7.4vw, 7rem); line-height: 0.9; letter-spacing: -0.03em; font-weight: 400; }
.text-display3 { font-size: clamp(2.4rem, 4.6vw, 4.5rem); line-height: 1; letter-spacing: -0.02em; font-weight: 500; }
```

---

## Motion Implementation References

### GSAP Opening Choreography (Section 01)
```javascript
// In hero component useEffect
const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
tl.from('.hero-wordmark', { opacity: 0, y: 20, duration: 0.9 })
  .from('.hero-headline .line', { opacity: 0, y: 24, duration: 0.6, stagger: 0.11 }, '-=0.7')
  .from('.hero-image', { clipPath: 'inset(50% 50%)', duration: 0.6 }, '-=0.3')
  .from('.product-cutout', { opacity: 0, scale: 0.95, duration: 0.42 }, '-=0.2')
  .from('.hero-cta', { opacity: 0, scale: 0.9, duration: 0.18, ease: 'back.out(1.5)' }, '-=0.2');

// Reduced motion
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  tl.progress(1).kill();
}
```

### Product Selection (Motion/Framer)
```jsx
<AnimatePresence mode="wait">
  <motion.img
    key={selectedProduct.id}
    src={selectedProduct.image}
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
    className="hero-product-image"
  />
</AnimatePresence>

<motion.div
  className="hero-background"
  animate={{ backgroundColor: selectedProduct.softAccent }}
  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
/>
```

### Editorial Scroll (GSAP ScrollTrigger)
```javascript
gsap.from('.editorial-headline', {
  scrollTrigger: { trigger: '#editorial', start: 'top 80%' },
  opacity: 0, y: 32, duration: 0.6, ease: 'power2.out'
});

gsap.to('.editorial-bg-form', {
  scrollTrigger: { trigger: '#editorial', start: 'top bottom', end: 'bottom top', scrub: 1 },
  y: (i) => (i % 2 === 0 ? -40 : 40), scale: 1.02, ease: 'none'
});
```

---

## Copy Integration

All concept copy in `creative/campaign-copy.md`. Key strings:

```typescript
// Hero
export const heroCopy = {
  headline: "Care, in full bloom.",
  supporting: "The Art of Everyday Care — five essentials, one quiet standard.",
  cta: "Explore the collection",
  disclosure: "[CONCEPT] Unofficial demonstration. Product images pending authorization."
};

// Product cards
export const productCards = [
  { id: "P001", name: "Anti Pimple Cream", pack: "50 g", price: "₹234", moq: 100, accent: "#A83978" },
  { id: "P002", name: "De Pigmentation Cream", pack: "50 g", price: "₹260", moq: 100, accent: "#A6506C" },
  { id: "P003", name: "Anti Acne [Cream/Gel — pending]", pack: "50 g", price: "₹108", moq: 100, accent: "#2E7784" },
  { id: "P004", name: "Spot Reducer Face Lotion", pack: "50 g", price: "₹258", moq: 100, accent: "#59376B" },
  { id: "P005", name: "Hair Fall Resistance Shampoo", pack: "200 ml", price: "₹250", moq: 100, accent: "#5E7054" },
];
```

---

## Remaining Blockers

| Blocker | Impact | Resolution Path |
|---|---|---|
| **No authorized product photography** | Section 02 uses placeholders; PDP incomplete | Owner provides assets OR commissions photography OR accepts placeholder demo |
| **P003 Cream vs Gel conflict** | Wrong product representation risk | Owner must confirm format before photography |
| **P005 Shampoo vs Oil conflict** | Wrong product representation risk | Owner must confirm format before photography |
| **No owner approval of creative direction** | Cannot integrate without sign-off | Owner reviews D04 deliverables |
| **Trademark/brand use not authorized** | Legal risk if deployed publicly | Owner provides written authorization |

---

## Verification Checklist (Pre-Integration)

- [ ] Owner has reviewed D04 creative deliverables
- [ ] Owner has approved photography path
- [ ] Authorized product assets delivered (if path A/B chosen)
- [ ] Creative-lab asset paths verified exist
- [ ] Asset manifest JSON validates
- [ ] All SVG assets render without errors
- [ ] Responsive variants present for all campaign assets
- [ ] Color consistency verified across assets
- [ ] No fake Daisy packaging in any asset
- [ ] No unsupported product claims in any asset
- [ ] Demo disclosures present in all copy
- [ ] Creative-lab workspace isolated (no writes to main repo)

---

## Contact

**Creative Lab:** `/Users/rupamdolui/daisy-organic-creative-lab`
**Asset Manifest:** `manifests/asset-manifest.json`
**Gallery Review:** `review/gallery/index.html` (open in browser)
**Screenshots:** `review/screenshots/` (capture after gallery review)

**Integration occurs only after project owner reviews both agents' results.**