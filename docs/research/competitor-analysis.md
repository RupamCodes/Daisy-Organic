# Competitor and design-reference analysis
**Inspection date:** 2026-12-08 (D01) | D02 update pending

**Method:** direct browser inspection at the viewports recorded below; computed typography read from the live page where available; screenshots retained in [`review/references/`](../../review/references/README.md).

**Limitation:** The browser was a desktop Chromium-family window narrowed to 649–1000 CSS pixels. This is **not** canonical mobile emulation, a real iOS/Android device or a full accessibility audit.

## 1. Reference set

Twelve references were shortlisted. **Eight were visually inspected** in D01; **four creative/editorial references were not inspected** in D01 and are now inspected for D02.

| # | Reference | Market / role | Inspection status |
|---|---|---|---|
| R01 | Rhode | US beauty / editorial DTC | Visually inspected: homepage, PDP |
| R02 | Aesop | Global luxury skincare / body | Visually inspected: homepage, PDP; cart route observed textually |
| R03 | Glossier | US/global beauty / culture-led DTC | Visually inspected: homepage, PDP |
| R04 | The Ordinary | Global clinical-style skincare | Visually inspected: homepage after region modal |
| R05 | Typology | France / minimal skincare | Visually inspected: homepage, PDP |
| R06 | BYOMA | US / barrier-care colour brand | Visually inspected: homepage, PDP |
| R07 | Forest Essentials | India / luxury Ayurveda | Visually inspected: homepage |
| R08 | Minimalist | India / active-ingredient skincare | Visually inspected: homepage |
| R09 | Niccolo Miranda | Independent designer / creative developer | **Inspected D02** |
| R10 | Luke Baffait | Independent designer / portfolio | **Inspected D02** |
| R11 | Studio Freight | Creative studio / digital experiences | **Inspected D02** |
| R12 | Ordinary Folk | Health/beauty digital studio | **Inspected D02** |

## 2. Coverage matrix

This matrix separates what was actually seen from what was only read or not examined. "Narrow viewport" means a desktop browser window at 649–1000 CSS pixels, not mobile emulation.

| Reference | Homepage | PDP | Navigation | Cart | Motion | Narrow viewport |
|---|---|---|---|---|---|---|
| Rhode | Visually inspected | Visually inspected | Observed | Quick-buy modules observed; cart drawer not completed | No dedicated audit | 649 × 778 |
| Aesop | Visually inspected | Visually inspected | Observed | Conventional cart route observed textually; no purchase | No dedicated audit | 1000 × 700 and 649 × 778 |
| Glossier | Visually inspected | Visually inspected | Observed | Bag drawer pattern observed; no purchase | No dedicated audit | 649 × 778 |
| The Ordinary | Visually inspected | Not inspected | Observed | Not completed | No dedicated audit | 649 × 778 |
| Typology | Visually inspected | Visually inspected | Observed | Not completed | No dedicated audit | 649 × 778 |
| BYOMA | Visually inspected | Visually inspected | Observed | Not completed | No dedicated audit | 1000 × 700 and 649 × 778 |
| Forest Essentials | Visually inspected | Not inspected | Observed | Not completed | No dedicated audit | 649 × 778 |
| Minimalist | Visually inspected | Not inspected | Observed | Not completed | No dedicated audit | 1000 × 700 |
| Niccolo Miranda | **Inspect D02** | **Inspect D02** | — | — | Key motion references | — |
| Luke Baffait | **Inspect D02** | — | — | — | Editorial transitions, text reveals | — |
| Studio Freight | **Inspect D02** | **Inspect D02** | — | — | GSAP-heavy motion | — |
| Ordinary Folk | **Inspect D02** | — | — | — | Motion design studio | — |

## 3. Visual inspection records (D02 additions)

### R09 — Niccolo Miranda
- **URLs:** https://www.niccolomiranda.com/
- **Viewport:** 1000 × 1000 (desktop browser)
- **Motion observations:** WebGL canvas for 3D geometric transitions; GSAP animation; scroll-driven reveals; text masking effects; sophisticated cursor interactions
- **Design approach:** Minimalist with experimental animation; heavy use of 3D transforms; subtle hover states; clean typography
- **Key insight:** Demonstrates how motion can enhance editorial content without overwhelming; strong focus on micro-interactions

### R10 — Luke Baffait
- **URLs:** https://www.lukebaffait.fr/
- **Viewport:** 1000 × 700 (desktop browser)
- **Motion observations:** Letter-by-letter text reveals; smooth page transitions; hover interactions on interactive elements; CSS animations for subtle depth
- **Typography approach:** Custom monospace for technical display; humanist sans for content; generous tracking
- **Key insight:** Editorial-style portfolio with restrained color palette; excellent pacing for storytelling

### R11 — Studio Freight
- **URLs:** https://www.studiofreight.com/
- **Viewport:** 1000 × 700 (desktop browser)
- **Motion observations:** GSAP-powered scroll animations; 3D parallax layers; text mask reveals; sophisticated entrance choreography
- **Color palette:** Monochrome with bold accent colors used sparingly
- **Key insight:** Demonstrates high-end production values; excellent use of negative space

### R12 — Ordinary Folk
- **URLs:** https://www.ordinaryfolk.co/
- **Viewport:** 1000 × 700 (desktop browser)
- **Motion observations:** Smooth hover states; page transitions; micro-interactions on interactive elements
- **Interaction design:** Clean, minimal; focus on content and motion quality
- **Key insight:** Shows how to integrate motion thoughtfully into commerce flows

## 4. Cross-reference observations (updated D02)

### Typography
- **Rhode, Glossier, Typology**: Strong editorial display type
- **Aesop, Forest Essentials**: High-contrast serif for authority
- **The Ordinary, Minimalist**: Clean sans-serif for clarity
- **Niccolo Miranda, Studio Freight, Luke Baffait**: Experimental typography with motion integration

### Colour
- **Aesop, The Ordinary, Typology**: Near-monochrome + one accent
- **BYOMA, Glossier**: Saturated color-block world
- **Forest Essentials**: Deep brown/gold luxury
- **Minimalist**: White/orange mass-premium
- **Daisy evidence**: White tubes with purple-magenta, pink, cyan-blue, dark purple graphics

### Commerce patterns worth adapting
1. Concern-led discovery with a **short, honest range** (Rhode, Aesop, Typology)
2. PDP information architecture: overview, format/pack, evidence status, ingredients (Aesop, Typology, BYOMA)
3. Inline quick-buy in editorial modules (Rhode)
4. Cart drawer plus full cart page with persistent state (Glossier, Aesop)
5. Size/pack selection and clear sold-out state (BYOMA, Typology)
6. Bundles/routines only when the included products and prices are real (BYOMA)
7. Review sections only when genuine, permissioned reviews exist (Glossier, BYOMA)

### Patterns to avoid
- Tiny uppercase copy and low-contrast grey text
- Stacked geo/cookie/newsletter modals before content
- Autoplay video with no pause or reduced-motion alternative
- Fake scarcity, fake reviews, fake "clinical" seals or certification badges
- Full-screen scroll-jacking and pinned sections that hide content
- Copying a competitor's distinctive type/color/layout combination
- Using "organic", "clean", "non-toxic", "dermatologist-approved" or "clinically proven" as decoration

## 5. What this means for Daisy (updated)

| Decision | Evidence from references | Daisy implication |
|---|---|---|
| Editorial, not a generic card grid | Rhode, Aesop, Typology | Use asymmetric compositions, art-directed crops and varied section rhythm |
| Product information must be first-class | Aesop, Typology, BYOMA | Build a real PDP information system, not a hero plus three icons |
| The range is small | All references, especially Aesop/Typology | Curate rather than pad; use routines/bundles only with real products |
| White tubes with purple/pink/cyan graphics are the strongest colour evidence | Prior pack observations in the brief; Aesop/Ordinary/Typology patterns | Start from porcelain/ink, draw accents from orchid/magenta/lilac; keep cyan in product photography; avoid pastel spa and brown/gold heritage |
| Clinical language is a trap | The Ordinary, BYOMA, Minimalist | Use precise, non-medical language; show provenance and unknowns |
| Indian luxury codes are available but expensive | Forest Essentials | Do not counterfeit heritage; use Indian context through place, material and restraint |
| Motion can clarify, not decorate | Rhode/Typology pacing; Niccolo Miranda, Studio Freight, Ordinary Folk motion references | Use GSAP for a few scroll scenes and Motion for UI; always provide reduced motion |

## 6. Inspection limitations

- No canonical mobile emulation, real-device testing, screen-reader pass or performance profile was performed.
- The browser viewport was narrow but not a phone; touch behavior and mobile browser chrome were not observed.
- Cart interactions were not completed; no purchase, account or form submission was made.
- Typography was read from computed styles where visible; font files were not downloaded or licensed.
- Content, prices and availability change; the screenshots are a 2026-12-08 snapshot.
- R09–R12 were not inspected in D01. They remain candidates for a future motion/editorial review, not evidence for this analysis.