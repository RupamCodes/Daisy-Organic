# Photography & Art Direction

**Status:** D02 concept direction — asset acquisition pending

---

## 1. Art Direction Philosophy

### Visual Language

The photography strategy for Daisy Organic must:
1. Reflect observed packaging aesthetics (white tube with colored graphics)
2. Maintain commercial credibility without clinical claims
3. Support editorial storytelling without lifestyle pressure
4. Work equally well with or without actual product images

### Style Guidelines

**Do:**
- Clean, minimal backgrounds (white, very light gray, or botanical washes)
- Natural, documentary lighting
- Product as protagonist, not backdrop
- Space for typography overlay
- Subtle botanical elements as accents

**Don't:**
- Heavy lifestyle staging
- Clinical or laboratory imagery
- "Before/after" implications
- Certification badges
- Artificial textures or props

---

## 2. Product Photography Specifications

### Required Compositions

| Shot Code | Description | Format | Notes |
|---|---|---|---|
| P01 | Front packshot | 1:1, 4:5 | Label square, no props |
| P02 | Three-quarter view | 4:5, 1:1 | Shows depth, cap, label wrap |
| P03 | Back label | 1:1, 4:5 | Legible at 200% zoom |
| P04 | Top-down | 1:1 | Closure, opening |
| P05 | Scale shot | 4:5 | With hand or familiar object |
| P06 | Pack in carton | 4:5 | Only if actual packaging available |
| P07 | Range group | 16:9, 4:5 | All 5 products, no SKYELLA |
| P08 | Detail/close-up | 1:1 macro | Label texture, embossing |
| P09 | Side profile | 4:5, 1:1 | Tube depth, label wrap |
| P10 | Cap closure | 1:1 macro | Open and closed views |

### Transparent Cutouts

Required formats:
- PNG with alpha channel
- WebP for web optimization
- Clean edges (no shadow, no fake reflection)
- Maintain original aspect ratio

---

## 3. Technical Specifications

### Resolution & Dimensions

| Purpose | Minimum Long Edge | Recommended |
|---|---|---|
| Product shots | 3000px | 4000px |
| Hero images | 4000px | 6000px |
| Thumbnails | 800px | 1200px |
| Thumbnails @2x | 1600px | 2400px |

### Color Management

- **Colour space:** sRGB (for web)
- **Master files:** Adobe RGB (if available)
- **Reference:** Colour-checker in first frame of each setup
- **Compression:** JPEG quality 85-90, WebP for modern browsers

### Aspect Ratios Required

- 1:1 (Instagram, product thumbnails)
- 4:5 (Pinterest, product detail)
- 16:9 (Hero, desktop hero)
- 9:16 (Mobile hero, stories)
- Custom crops allowed if composition works

---

## 4. Background Standards

### Acceptable Backgrounds

1. **Pure white** (#FFFFFF)
2. **Warm-neutral** (referenced in palette)
3. **Matte white** (non-reflective, consistent)

### Prohibited Backgrounds

- Dark backgrounds (unless product is dark)
- Reflective surfaces
- Patterned textures
- Color matching product (reduces separation)

---

## 5. Formula & Texture Photography

**Only after verified:**

| Shot | Description | Use |
|---|---|---|
| T01 | Cream/gel dollop | Product detail, texture story |
| T02 | Thin smear | Texture comparison |
| T03 | Close macro | Editorial background |
| T04 | On skin/hand | Application context |
| T05 | Shampoo rinse | Hair-care detail |

**Important:** Texture shots require actual, in-date product samples with approved formulas.

---

## 6. Editorial Campaign Photography

| Shot | Description | Use |
|---|---|---|
| E01 | Wide still life | Homepage hero or collection header |
| E02 | Vertical portrait | Mobile hero with negative space |
| E03 | Everyday arrangement | Story section background |
| E04 | Label detail | Craft/detail module |
| E05 | Shipping context | Wholesale section |
| E06 | Empty/neutral | Motion background |

---

## 7. File Naming Convention

`daisy_{productId}_{shotCode}_{variant}_{YYYY-MM-DD}_{version}`

Example: `daisy_p001_p01_front_2026-12-08_v01`

### Component Parts

- `daisy`: Brand identifier
- `p001`: Product ID
- `p01`: Shot code
- `front`: Variant (front, back, detail)
- `2026-12-08`: Capture date
- `v01`: Version number

---

## 8. Asset Delivery Structure

```
/products/
  p001_anti-pimple/
    packshots/
      daisy_p001_p01_front_2026-12-08_v01.jpg
      daisy_p001_p01_front_2026-12-08_v01.png
    cutouts/
      daisy_p001_p01_cutout_2026-12-08_v01.png
    details/
      daisy_p001_p08_cream-texture_2026-12-08_v01.jpg
  p002_de-pigmentation/
  p003_anti-acne/
  p004_spot-reducer/
  p005_shampoo/
/editorial/
  e01_still-life_2026-12-08_v01.jpg
  e02_portrait_2026-12-08_v01.jpg
```

---

## 9. Licensing & Metadata

### Required Information Per Asset

1. **Source authorization** (written permission)
2. **Usage scope** (private demo, web use, territory)
3. **Credit requirements** (photographer, studio)
4. **Expiry date** (if applicable)
5. **Modification rights** (cropping, colour correction, animation)

### Metadata Fields

```
copyright: Photographer Name / Year
photographer: Photographer Name
license: Private demo use only
usage: Web display in Daisy Organic demonstration
territory: Worldwide (private use)
expiry: None / Date if temporary
```

---

## 10. Current Status: AUTHORIZATION PENDING

### What We Have

- Observed reference to white tube packaging with colored graphics
- Seller-listed product identities and prices
- No actual packshots available
- Supplier image host inaccessible (TLS errors)
- No product photography licensed for reuse

### Placeholder Strategy

For D02 prototype, use **clearly labelled neutral placeholders**:

```
[Product Image]
P001: Anti Pimple Cream
Image pending authorization
50g • Wholesale: ₹234
```

### Visual Placeholder Styling

```css
.product-placeholder {
  background: linear-gradient(135deg, #F0DCE7 0%, #E6D9F2 100%);
  border: 2px dashed #A83978;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #59376B;
  font-family: Manrope, sans-serif;
  font-size: 0.875rem;
  text-align: center;
  padding: 24px;
}
```

---

## 11. Production Plan

### Phase 1: Research (D01-D02)
- [x] Document packaging observations
- [x] Establish color palette from pack graphics
- [x] Define photography specifications
- [ ] Request packshots from owner (pending)

### Phase 2: Authorization
- [ ] Written permission for photography
- [ ] Clear scope of usage
- [ ] Photographer agreement
- [ ] Model releases (if applicable)

### Phase 3: Production
- [ ] Photograph actual products
- [ ] Process and deliver assets
- [ ] Generate responsive variants
- [ ] Create cutouts

### Phase 4: Integration
- [ ] Implement in prototype
- [ ] Verify color management
- [ ] Test responsive behavior
- [ ] Document in asset register

---

## 12. Asset Acquisition Status

| Product | Packshot Available | Cutout Available | Status |
|---|---|---|---|
| P001 | No | No | Pending owner provision |
| P002 | No | No | Pending owner provision |
| P003 | No | No | Pending owner provision |
| P004 | No | No | Pending owner provision |
| P005 | No | No | Pending owner provision |

**Conclusion:** All product imagery must be commissioned or provided by owner before any public representation. D02 prototype uses clearly labelled neutral placeholders.