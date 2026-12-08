# Photography Acquisition Plan — D04 Daisy Organic

**Status:** Research complete — Authorization pending
**Date:** 2026-12-08
**Reference:** D02 photography-art-direction.md, asset-production-plan.md, product-catalogue.json

---

## Current State

**No authorized product photography exists for Daisy Organic.**

All five products have supplier images on TradeIndia that are:
- Inaccessible (TLS verification failures)
- Unlicensed for republication
- Not independently re-inspected

---

## Product Photography Requirements

### Per Product (P001–P005)

| Shot Code | Description | Aspect Ratio | Priority | Use Case |
|---|---|---|---|---|
| P01 | Front packshot — label square | 1:1, 4:5 | **Required** | Product grid, PDP hero |
| P02 | Three-quarter view — depth, cap, label wrap | 4:5, 1:1 | **Required** | PDP gallery, quick view |
| P03 | Back label — legible at 200% zoom | 1:1, 4:5 | **Required** | PDP ingredients/directions |
| P04 | Top-down — closure, opening | 1:1 | **Required** | PDP detail, texture reference |
| P05 | Scale shot — with hand or familiar object | 4:5 | **Required** | PDP context, size reference |
| P06 | Pack in carton — if actual packaging available | 4:5 | Optional | Wholesale section, provenance |
| P07 | Range group — all 5 products | 16:9, 4:5 | **Required** | Collection hero, shop page |
| P08 | Detail/close-up — label texture, embossing | 1:1 macro | Optional | Craft/detail module |
| P09 | Side profile — tube depth, label wrap | 4:5, 1:1 | Optional | PDP 360° reference |
| P10 | Cap closure — open and closed | 1:1 macro | Optional | PDP detail |

### Transparent Cutouts (Required for All Products)
- Clean PNG/WebP with alpha channel
- No clipped shadow, no fake reflection
- Maintain original aspect ratio
- Used for: hero overlay, quick view, animated transitions

---

## Technical Specifications

### Resolution
| Purpose | Minimum Long Edge | Recommended |
|---|---|---|
| Product shots | 3000px | 4000px |
| Hero/group shots | 4000px | 6000px |
| Thumbnails | 800px | 1200px |
| Thumbnails @2x | 1600px | 2400px |

### Colour Management
- **Delivery:** sRGB (web)
- **Master:** Adobe RGB (if available)
- **Reference:** Colour-checker in first frame of each setup
- **Compression:** JPEG quality 85–90, WebP for modern browsers

### File Naming Convention
```
daisy_{productId}_{shotCode}_{variant}_{YYYY-MM-DD}_{version}
```
Example: `daisy_p001_p01_front_2026-12-08_v01.jpg`

### Delivery Structure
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

## Legal Prerequisites (MUST BE SATISFIED BEFORE PRODUCTION)

1. **Written Owner Authorization** for:
   - Reproducing products in photography
   - Commercial photography of products
   - Modification rights (cropping, colour correction, animation)
   - Web display in private demonstration
   - Territory and duration scope

2. **Photographer Agreement** covering:
   - Copyright/licensing (work-for-hire or licensed)
   - Model releases (if people in frame)
   - Product usage rights

3. **Trademark/Brand Use Approval** for any visible text on packaging

4. **Claim Review** for any text that appears on-frame in photography

5. **Sample Verification** confirming actual pack appearance matches observations

---

## Product-Specific Unknowns Requiring Owner Confirmation

### P001 — Anti Pimple Cream
- [ ] Current pack/label design and image rights
- [ ] Full INCI and directions
- [ ] Approved claims (remove unverified efficacy claims)
- [ ] Consumer MRP vs wholesale price

### P002 — De Pigmentation Cream
- [ ] Current pack/label design and image rights
- [ ] Full INCI including Vitamin C concentration
- [ ] Directions
- [ ] Approved claims (REMOVE fairness/safety claims)
- [ ] Consumer MRP vs wholesale price

### P003 — Anti Acne Cream/Gel — **CRITICAL CONFLICT**
- [ ] **Resolve: Cream vs Gel** (listing says Cream; prior photo shows Gel)
- [ ] Current pack/label design and image rights
- [ ] Full INCI and directions
- [ ] Approved claims
- [ ] Consumer MRP vs wholesale price
- [ ] Clarify: Seller colour code "Black" vs observed white tube with cyan-blue graphics

### P004 — Spot Reducer Face Lotion
- [ ] Confirm: Lotion vs Face Cream (title uses both)
- [ ] Current pack/label design and image rights
- [ ] Full INCI and shelf life
- [ ] Directions
- [ ] Approved claims (REMOVE OTC-medication language)
- [ ] Consumer MRP vs wholesale price
- [ ] Resolve: Two conflicting ingredient sentences in listing

### P005 — Hair Fall Resistance Shampoo — **CRITICAL CONFLICT**
- [ ] **Resolve: Shampoo vs Oil** (name says Shampoo; Form field says Oil)
- [ ] Current pack/label design and image rights
- [ ] Full INCI and meaning of "Black Oil"
- [ ] Directions
- [ ] Approved claims
- [ ] Consumer MRP vs wholesale price
- [ ] **No packaging observation exists** — physical sample required

---

## Editorial Campaign Photography (Optional but Recommended)

| Shot | Description | Use |
|---|---|---|
| E01 | Wide still life with pack + botanical element | Homepage hero (Section 01) |
| E02 | Vertical portrait with negative space | Mobile hero |
| E03 | Overhead arrangement | Story section (Section 05) |
| E04 | Label detail close-up | Craft/detail module |
| E05 | Pack in shipping context | Wholesale section (Section 06) |
| E06 | Empty/neutral space | Motion background |

---

## Production Options

### Option A: Owner Provides Authorized Packshots
- **Cost:** ₹0 (if existing assets)
- **Timeline:** Immediate upon receipt
- **Requirements:** Written permission, assets meet specs

### Option B: Commission Professional Photography (India-based)
- **Estimated Cost:** ₹1,50,000 – 2,50,000 (~$2,000 – $3,300 USD)
- **Breakdown:**
  - Photographer + assistant day rate: ₹35,000 – 50,000
  - Studio rental (day): ₹15,000 – 25,000
  - Post-production (per image): ₹2,000 – 5,000
  - ~50–60 images total (5 products × 10 shots + editorial)
- **Timeline:** 11–18 days (subject to owner availability)
- **Location:** Kolkata/West Bengal recommended (proximity to manufacturer)

### Option C: Commissioned Illustration (Lower Cost Alternative)
- **Estimated Cost:** ₹80,000 – 1,50,000
- **Style:** Accurate technical illustration matching observed packaging
- **Pros:** No physical samples needed, consistent style, lower cost
- **Cons:** Not photography — may not satisfy "commercial credibility" goal

### Option D: Placeholder-Only Demonstration (Current State)
- **Cost:** ₹0
- **Status:** Active — all product imagery uses clearly labelled neutral placeholders
- **Limitations:** Reduced commercial credibility, cannot demonstrate product detail pages fully

---

## Recommended Path

**Immediate (D04):** Continue with placeholder strategy. Creative asset package includes:
- Original campaign artwork (A01–A07) — no product photography needed
- Product-specific accent colours derived from pack observations
- Clearly labelled placeholder zones in all compositions
- Asset pipeline ready for cutout integration

**Short-term (Pre-D05):** Owner decision on:
1. Providing existing authorized packshots, OR
2. Funding commissioned photography (Option B), OR
3. Approving placeholder-only demonstration for portfolio use

**Integration Trigger:** Creative assets integrate into application only after:
- Owner reviews both D03 (engineering) and D04 (creative) results
- Photography path confirmed
- Authorized assets delivered or placeholder strategy formally accepted

---

## Metadata Requirements Per Asset

```
copyright: [Photographer Name] / [Year]
photographer: [Photographer Name]
license: Private demo use only / Commercial license terms
usage: Web display in Daisy Organic demonstration
territory: Worldwide (private use)
expiry: None / [Date if temporary]
productId: P001–P005
shotCode: P01–P10, E01–E06
variant: front, back, three-quarter, top, scale, cutout, etc.
captureDate: YYYY-MM-DD
version: v01, v02, etc.
colourSpace: sRGB / Adobe RGB
colourChecker: [Reference image filename]
```

---

## Integration Checklist (for Engineering Agent)

Before any product image enters production:
- [ ] Owner authorization documented
- [ ] Photographer contracted (if commissioned)
- [ ] Shot list confirmed with owner
- [ ] Colour reference captured (colour-checker)
- [ ] Physical sample verified against listing
- [ ] Initial selects reviewed by stakeholder
- [ ] Final files delivered with complete metadata
- [ ] License recorded in asset register
- [ ] Responsive variants generated (1:1, 4:5, 16:9, 9:16)
- [ ] Cutouts produced (PNG + WebP)
- [ ] Files named per convention
- [ ] Integrated via Next.js `<Image>` with proper `srcSet`

---

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Owner cannot provide physical samples | High | Blocks photography | Option C (illustration) or Option D (placeholders) |
| Owner delays authorization | High | Delays integration | Placeholder pipeline ready; integrate when available |
| Supplier images are only available assets | Medium | Legal risk | Do not use — maintain placeholder strategy |
| P003/P005 format conflicts unresolvable | Medium | Wrong product shown | Clear "Format unconfirmed" labels; await owner |
| Commissioned photography exceeds budget | Low | Scope reduction | Prioritize P01, P02, P03, P07, cutouts |
| Colour mismatch between packs and digital | Low | Brand inconsistency | Colour-checker mandatory; sRGB delivery |

---

## Next Actions

1. **Project Owner:** Review this plan and creative asset package (D04)
2. **Project Owner:** Decide on photography path (A/B/C/D)
3. **If B:** Engage photographer, schedule shoot, provide samples
4. **If A:** Deliver authorized assets with metadata
5. **Engineering Agent:** Integrate creative package after owner review
6. **Both Agents:** Replace placeholders with authorized assets when delivered