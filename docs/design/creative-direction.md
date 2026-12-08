# Creative direction

**Decision status:** D01 recommendation; not final brand identity and not owner-approved

**Recommended direction:** **A — “The Art of Everyday Care”, refined**

**Campaign line:** “Care, in full bloom.” (unofficial concept copy)

**Evidence date:** 2026-12-08

## 1. Packaging evidence and its limits

Two kinds of packaging evidence exist, and they must not be conflated.

| Evidence | Status | What it shows |
|---|---|---|
| Prior package observations supplied in the D01 brief | **Requester-supplied; not independently re-inspected on 2026-12-08** | P001: 50 g white tube with purple-magenta graphics. P002: 50 g white tube with pink butterfly graphics. P003: 50 g white tube with cyan-blue graphics; the photograph identifies the product as **Anti Acne Gel**. P004: 50 g white tube with dark purple dotted graphics |
| TradeIndia specification fields | Seller-reported marketplace metadata | Pack sizes 50 g / 200 ml; “Colour Code” white for P001 and P004, black for P003, absent for P002; all packaging listed as “carton boxes” |
| Direct re-inspection of supplier images | **Blocked** | `tiimg.tistatic.com` failed TLS negotiation in the browser and with `curl`; no fresh image, label copy, dimensions or print detail could be verified |

The prior observations are the strongest available evidence about the actual packs. They point to a coherent family: **white tubes with one saturated graphic language per product** — purple-magenta, pink, cyan-blue and dark purple.

The seller “Colour Code” fields are less reliable than they look. P003 is coded **black** but was observed as a **white tube with cyan-blue graphics**. P001 and P004 are coded white, which matches the tube body but says nothing about the graphics. The field may describe a cap, label code, product colour or something else; its meaning is undocumented. It must not drive the palette.

**Consequence:** the visual system should start from **porcelain white, deep purple and magenta**, with lilac and sage as supporting tints. That is consistent with the observed packs and with the botanical vocabulary in the seller descriptions. It is still provisional until authorized pack photography is available; if the current packs differ, the direction must be re-tested rather than forced.

## 2. Evaluation of the proposed palette

The brief proposed Porcelain, Soft Lilac, Deep Orchid, Botanical Sage, Petal Magenta and Editorial Ink. Measured against the pack observations:

| Token | Hex | Proposed role | Contrast / assessment |
|---|---|---|---|
| Porcelain | `#FAF8F4` | Page surface, packaging-neutral backdrop | Warmer and softer than pure white; white tubes separate from it with a subtle edge. Editorial Ink on Porcelain measures **14.99:1** |
| Soft Lilac | `#E6D9F2` | Tint panels, quiet section backgrounds, selected states | Ink on Lilac measures **11.79:1**. Do not place Petal Magenta small text on Lilac: **4.42:1** fails normal-text AA |
| Deep Orchid | `#59376B` | Primary brand accent, links, section rules, dark panels | **9.07:1** on Porcelain; safe for normal text. Resonates with the P001/P004 purple graphics without matching them literally |
| Botanical Sage | `#C8D4BC` | Botanical secondary, illustration washes, quiet tags | Ink on Sage measures **10.30:1**. Botanical claim support, not certification colour; use sparingly |
| Petal Magenta | `#A83978` | Campaign accent, selected highlights, editorial punctuation | **5.62:1** on Porcelain, passes AA for normal text. Ink on Magenta is only **2.67:1**; never use that pairing for text |
| Editorial Ink | `#242126` | Body text, headings, commerce UI | Near-black with warmth; **14.99:1** on Porcelain. The functional anchor |

**Assessment:** the palette is credible and better grounded than a generic sage-and-cream spa palette. Porcelain/Ink carry commerce legibility; Orchid and Magenta carry the product-family character; Lilac and Sage are supporting tints only. P003’s cyan-blue is deliberately left to the product image rather than becoming a fourth UI accent. Do not use green to imply organic certification, and do not use magenta for error/danger states.

## 3. Evaluation of the proposed typography

**Cormorant Garamond + Manrope** is a defensible pairing for this packaging family:

- Cormorant Garamond’s high-contrast, calligraphic detail echoes the fine butterfly, dotted and botanical graphics on the tubes. It gives the concept editorial beauty without turning it into a clinical or heritage house.
- Manrope’s geometric-humanist clarity suits prices, pack sizes, forms, cart controls and disclosures. Its tabular numerals are useful for commerce.
- The contrast between the two is legible as a deliberate system: **display emotion, functional precision**.

Risks and rules:

1. Cormorant is fragile below roughly 32 px, especially at weight 300. Use weights 400–500 and reserve it for display, pull quotes and section titles.
2. Never set prices, pack sizes, form labels or legal copy in Cormorant.
3. Manrope must remain the only functional typeface; do not add a third face for “natural” or “clinical” flavour.
4. Check the actual font licences and self-hosting terms before D02; the names are not a licence.
5. Test fallback metrics and 200% zoom. If Cormorant loses hierarchy at small sizes, reduce its range rather than increasing weight everywhere.

**Verdict:** keep the pairing as proposed, with stricter role separation than a typical beauty site.

## 4. Direction A — “The Art of Everyday Care” (recommended, refined)

### Idea

A quiet editorial world for everyday treatment, not a fake heritage house and not a clinical lab. Daisy is a **small, precise mark of care**: one bloom, one gesture, one moment of relief inside an otherwise rigorous product experience. The design should feel like a well-made printed object — paper, ink, generous margins, exact captions — with a living botanical element that appears only where it earns its place.

### Palette

Use the proposed palette, disciplined:

- **Porcelain** for the page and product backdrop.
- **Editorial Ink** for all functional text and commerce UI.
- **Deep Orchid** for primary links, rules and dark editorial panels.
- **Petal Magenta** for campaign punctuation and selected states; on Porcelain only for text.
- **Soft Lilac** for quiet panels and selected rows.
- **Botanical Sage** for botanical illustration washes and secondary tags; never as a certification signal.

### Layout

- 12-column editorial grid with deliberate asymmetry: a 7/5 or 8/4 split, not repeated 50/50 cards.
- Generous white space and hairline rules; product cards sit on Porcelain without heavy shadows.
- Large display type may overlap an image edge, but never obscure product identification or price.
- Product detail follows a strict “label + evidence” rhythm: identity, pack, price context, quantity, disclosure, then story.
- One botanical gesture per viewport: a shadow, a single stem, a circular crop, a pressed-flower scan. Not a wallpaper of leaves.
- Use a small “concept / research” caption system, not fake certification seals or award badges.
- Let the product tubes supply the cyan-blue and butterfly detail; do not repaint the UI to match every pack.

### Motion

- **GSAP + ScrollTrigger:** one or two substantial scenes — a bloom/unfurl mask on the homepage, a product-focus sequence on the range story. Animate children inside a pinned section, not the pinned element itself.
- **Motion:** drawer, quick-view, accordion, hover and route transitions.
- **Reduced motion:** remove pins, scrubs, parallax and autoplay; keep content in normal flow and preserve final states.
- **Performance:** no WebGL, no video-first hero, no scroll-jacking. Motion must never be required to find a product or complete checkout.

### Voice

- Plain, warm, precise. Short sentences. No medical certainty.
- “Care, in full bloom.” is a campaign line, not a clinical claim.
- “The Art of Everyday Care” describes the concept, not the company’s history.
- Use “seller-listed” / “owner confirmation pending” in internal research views; in the public demo, use “demonstration only” disclosures and publish only approved copy.
- Replace “fairer”, “no side effects”, “100% natural”, “OTC medication” and “clinically proven” with either verified language or omission.

### Evidence fit

| Criterion | Assessment |
|---|---|
| Compatible with observed white tubes and purple/pink/cyan graphics | **Strong:** Porcelain/Ink with Orchid and Magenta pulls directly from the pack family |
| Compatible with a small five-product range | **Strong:** curatorial, not grid-filling |
| Supports Cormorant Garamond + Manrope | **Strong:** editorial display plus precise commerce UI |
| Differentiates from The Ordinary/Minimalist | **Medium–strong:** warmth and editorial pacing, not clinical density |
| Differentiates from Forest Essentials | **Medium–strong:** avoids brown/gold heritage luxury and ritual claims |
| Risks | Floral pastel drift; delicate serif losing authority; implied “natural”/organic claims; fake heritage; magenta overuse |

**Verdict:** recommended. The palette now has actual packaging evidence, not just seller colour codes. The direction remains provisional because the packs were not re-inspected in D01.

## 5. Direction B — “Daisy Index”

### Idea

A treatment index for a small, evidence-first range. The site feels like a printed formulary or a well-designed archive: exact labels, tabular comparisons, provenance notes, one bold accent, almost no decoration. The brand is warm only through photography and copy; the interface is precise.

### Palette and type

- `chalk` `#F7F6F2`, `carbon` `#101010`, `daisy` `#E9C84A`, `ash` `#C9C8C2`
- Display: Instrument Serif 400
- UI/body: Geist 400/500/600
- Metadata: IBM Plex Mono 400/500

### Strengths

- Strong fit with a treatment-led range and with honest “unknown” states.
- Makes provenance, pack size, P003’s format conflict and evidence status visually natural.
- Resists spa clichés and is easy to make accessible.
- Scales cleanly to filters, comparison and wholesale information.

### Risks

- Yellow has **no packaging evidence**; it would be an arbitrary accent.
- Can feel like a design-system demo or a clinical assay; “index” must not become “lab”.
- Instrument Serif + mono is a familiar editorial-tech combination; less emotionally warm.
- A five-product range may look thin inside a highly structured index unless the editorial content is strong.

**Verdict:** strongest runner-up. Borrow its information discipline as a subsystem inside Direction A, not its palette or all-over austerity.

## 6. Direction C — “Daisy Herbarium”

### Idea

An Indian botanical modernism: pressed specimens, field notes, marigold and neem, Bengali material references, large botanical plates and a sense of place. The site feels grown rather than manufactured.

### Palette and type

- `ivory` `#F1E8D7`, `neem` `#1E3A2B`, `marigold` `#D99A2B`, `oxblood` `#6E2F2F`
- Display: Bodoni Moda 400/500
- UI/body: DM Sans 400/500/600

### Strengths

- Most distinctive and most locally specific.
- Connects to Hooghly/West Bengal without claiming a heritage that is not documented.
- Rich storytelling potential for ingredients, process and place.

### Risks

- Deep green, marigold and oxblood **conflict with the observed white/purple/magenta/cyan pack family**.
- Highest risk of invented heritage, “ancient wisdom” clichés and implied organic certification.
- Requires commissioned illustration and photography; hard to execute well with neutral placeholders.
- Could make a small treatment range look like a lifestyle brand with unverified claims.

**Verdict:** keep as a future campaign or editorial layer only if the owner supplies place, process and ingredient evidence. Not the default for D02.

## 7. Recommendation

**Choose Direction A, refined.** It is the only option that:

1. starts from the observed white tubes and their purple, pink, cyan and dark-purple graphics;
2. uses the proposed palette for a reason rather than as decoration;
3. gives a small treatment range an editorial, non-generic presence;
4. supports Cormorant Garamond and Manrope with clear display/UI roles;
5. can degrade gracefully to neutral placeholders while authorized photography is pending.

Borrow **Direction B’s information discipline** for provenance, pack data, unknown states and accessibility — not its all-over clinical austerity. Borrow **Direction C’s specificity** only when real place/ingredient evidence exists, not as decorative “Indian-ness”.

### Conditions of approval

- Re-test the palette and type against authorized pack photography in D02.
- Confirm whether the current tubes match the prior observations (white tube, purple-magenta / pink butterfly / cyan-blue / dark purple dotted).
- Do not use Sage as a claim of organic or botanical certification.
- Do not call the brand “heritage”, “luxury”, “clinical”, “dermatologist-approved” or “clean”.
- Keep the demonstration disclosure visible.
- Obtain owner approval for any public or official use.
- Verify font licences before shipping.

## 8. Design tokens to carry into D02

| Token group | Proposed values |
|---|---|
| Colour | `porcelain` `#FAF8F4`, `lilac` `#E6D9F2`, `orchid` `#59376B`, `sage` `#C8D4BC`, `magenta` `#A83978`, `ink` `#242126`; semantic `surface`, `text`, `muted`, `accent`, `focus`, `danger`, `success` |
| Type | Display: Cormorant Garamond 400/500; body/UI: Manrope 400/500/600; tabular numerals for prices |
| Scale | 12 / 14 / 16 / 18 / 24 / 32 / 48 / 64 / 96 px, fluid only where tested |
| Space | 4 px base; 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 |
| Radius | 0 or 2 px for editorial surfaces; 999 px only for pills/tags if used |
| Border | 1 px hairline in ink at 12–20% opacity; no heavy card shadows |
| Motion | 180–240 ms UI; 600–900 ms editorial reveals; ease-out; reduced-motion fallback |
| Grid | 12 columns, max 1440 px content, 24 px mobile gutters, 48–64 px desktop gutters |

## 9. What would change the recommendation

The recommendation should be reopened if:

- authorized pack photography shows a different colour or label system from the prior observations;
- the owner confirms a different brand name, logo or heritage story;
- the range is much larger or includes categories beyond face/hair;
- the owner rejects the unofficial/concept framing;
- accessibility testing shows the serif/sans pairing cannot meet the required hierarchy at target sizes;
- the font licences prohibit the intended use.
