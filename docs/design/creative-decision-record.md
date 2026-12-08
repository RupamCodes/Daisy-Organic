# Creative Decision Record

**D02 — Daisy Organic Design Direction**

---

## 1. Creative Concepts Evaluated

### Direction A: "The Art of Everyday Care" ✅ SELECTED

**Core Idea:** A quiet editorial world for everyday treatment, not a fake heritage house and not a clinical lab. Daisy is a small, precise mark of care.

**Visual Foundation:**
- White tube packaging with purple-magenta, pink butterfly, cyan-blue, dark purple dotted graphics
- Porcelain/ink base with orchid/magenta accents from pack family
- Editorial typography (Cormorant Garamond + Manrope)

**Strengths:**
- Grounded in observed packaging evidence
- Works well for small product range
- Premium feel without generic template
- Strong editorial quality

**Risks:**
- Floral pastel drifting
- Delicate serif losing authority
- Imagined heritage claims

**Decision:** Selected and refined for D02 prototype

---

### Direction B: "Daisy Index"

**Core Idea:** Treatment index for a small, evidence-first range. Feels like a printed formulary or well-designed archive.

**Palette:** `#F7F6F2`, `#101010`, `#E9C84A`, `#C9C8C2`

**Strengths:**
- Strong fit for treatment-led range
- Information discipline for unknowns
- Accessible, non-cliché

**Risks:**
- Yellow has **no packaging evidence**
- Can feel like design-system demo
- Less emotionally warm

**Decision:** Borrowed informational discipline from Direction B as subsystem within Direction A

---

### Direction C: "Daisy Herbarium"

**Core Idea:** Indian botanical modernism: pressed specimens, field notes, marigold and neem.

**Palette:** `#F1E8D7`, `#1E3A2B`, `#D99A2B`, `#6E2F2F`

**Strengths:**
- Most distinctive
- Locally specific
- Rich storytelling potential

**Risks:**
- **Conflicts with observed purple/magenta/cyan pack graphics**
- Highest risk of invented heritage
- Requires commissioned illustration

**Decision:** Rejected for D02. Reserved for future campaign if owner supplies place/ingredient evidence

---

## 2. Homepage Composition Explorations

### Exploration A: Editorial Hero (SELECTED)

```
[Hero Title]               [Product Image]
  Care, in full bloom.

  [CTA Button]
  [Image Mask Reveal]
```

**Why Selected:**
- Distinctive opening sequence
- Showcases typography system
- Creates memorable first impression
- Scales to small 5-product range
- Allows for motion choreography

### Exploration B: Collection Story (REJECTED)

**Reason for Rejection:**
- Less distinctive than expected
- Relies on carousel pattern (common)
- Lacks editorial voice
- Would require actual product images to work

---

## 3. Color System Decisions

### Primary Palette (Inherited from D01, refined)

| Token | Hex | Role | Evidence |
|---|---|---|---|
| `--color-surface` | `#FAF8F4` | Page background | Observed white tube stock |
| `--color-text-primary` | `#242126` | Body, headings | D01 palette |
| `--color-accent` | `#59376B` | Primary accent | D01, purple graphics |
| `--color-campaign` | `#A83978` | Campaign accent | P001/P004 purple-magenta |

### Product-Specific Accents

| Product | Color | CSS | Evidence Status |
|---|---|---|---|
| P001 | Magenta `#A83978` | `--accent-p001` | Prior observation |
| P002 | Rose `#A6506C` | `--accent-p002` | Prior observation (pink butterfly) |
| P003 | Cyan `#2E7784` | `--accent-p003` | Prior observation |
| P004 | Orchid `#59376B` | `--accent-p004` | Prior observation |
| P005 | Sage `#5E7054` | `--accent-p005` | Speculative (no pack shot) |

### Contrast Validation

| Combination | Ratio | WCAG | Usage |
|---|---|---|---|
| Ink on Porcelain | 14.99:1 | AAA | Primary text |
| Ink on Soft Lilac | 11.79:1 | AAA | Text on selected states |
| Ink on Paper | 13.33:1 | AAA | Secondary surfaces |
| Magenta on Porcelain | 5.62:1 | AA | Campaign text |

---

## 4. Typography Decisions

### Selected Pairing: Cormorant Garamond + Manrope

**Rationale:**
- Cormorant's calligraphic detail echoes butterfly, dotted, and botanical graphics on tubes
- Manrope's geometric-humanist clarity suits commerce UI
- High contrast between display and functional

**Usage Rules:**
- Cormorant: Display 32px+, headings, editorial titles only
- Manrope: All commerce UI, body copy, captions
- Never use Cormorant for body text or product names under 32px

**Rejected Alternatives:**
- Instrument Serif: Too strong, yellow accent unproven
- Bodoni Moda: Heritage association conflict
- Inter: Too generic for editorial beauty

---

## 5. Motion System Decisions

### Animation Philosophy

Motion clarifies, not decorates. Selected patterns:

1. **Hero Reveal** (900ms) - Brand name line reveals, product mask expansion
2. **Editorial Transitions** (600ms) - Section entrances with staggered reveals
3. **UI Feedback** (180-240ms) - Button states, drawer transitions
4. **Product Selection** (240ms) - Tab changes, gallery transitions

### Technology Selection

- **GSAP**: Production for editorial scenes and coordinated animations
- **CSS**: Prototype for UI transitions and fallbacks
- **Motion.dev**: Reference for React implementation

### Reduced Motion

All animations respect `prefers-reduced-motion` and degrade gracefully to:
- Static positioning
- Opacity changes only
- Normal document flow
- Final states preserved

---

## 6. Layout Decisions

### Grid System
- 12-column editorial grid
- Asymmetric layouts (7/5, 8/4 splits)
- 48-64px desktop gutters
- 24px mobile gutters

### Composition Rules
1. One botanical gesture per viewport
2. Image masks over photography
3. Product tubes as hero elements
4. Text over imagery
5. Negative space as hierarchy

---

## 7. Content Strategy

### Tone
- Plain, warm, precise
- Short sentences
- No medical certainty

### Copy Guidelines
- "Seller-listed" for marketplace data
- "Owner confirmation pending" for unknowns
- "Demonstration only" disclosure prominent
- No invented heritage or certification claims

---

## 8. Status: UNAPPROVED CONCEPT

**Important:** This creative decision record is for a private design concept. Before any public or commercial use:

1. Owner must provide authorized pack photography
2. Product information must be verified
3. Brand identity must be confirmed
4. Legal clearance must be obtained

---

## 9. Next Steps

1. Implement visual prototype with selected composition
2. Verify typography and color against actual pack photography
3. Test motion system with reduced-motion alternatives
4. Document all components for potential D03 handoff