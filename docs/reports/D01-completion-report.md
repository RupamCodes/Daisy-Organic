# D01 completion report

**Project:** Daisy Organic — unofficial, private commerce demonstration

**Phase:** D01 — research, product verification and project definition

**Report date:** 2026-12-08

**Status:** D01 complete after the local checkpoint; **D02 not started**

**Repository:** independent local Git repository at `/Users/rupamdolui/daisy-organic`

**Application:** none created; no dependencies installed

This report is the evidence record for D01. It states what was observed, what was supplied as prior research, what was inferred and what remains unknown. It does not claim owner authorization, legal clearance or official affiliation.

## 1. Workspace path and isolation

| Check | Result |
|---|---|
| Working directory | `/Users/rupamdolui/daisy-organic` |
| Directory before work | Empty and not previously a Git repository |
| Git root | `/Users/rupamdolui/daisy-organic` |
| Existing repositories modified | None |
| BizFlow / personal portfolio / unrelated repository access | None required; no files modified outside this workspace |
| Remote configured | None |
| Push / deploy / domain registration | None |

The repository is dedicated to this project. It is not nested inside BizFlow or the portfolio, and it has no Git remote.

## 2. Git repository status

- Initialised on branch `main`.
- All D01 files were new and untracked before the checkpoint.
- One local checkpoint is created with the message **`docs: establish Daisy Organic research and project foundation`**.
- The checkpoint hash is the single commit on `main`; it is printed in the final handoff and can be re-read with `git log -1 --format=%H`.
- Nothing was pushed, deployed or registered.
- No `.gitignore` exception was used to commit secrets, supplier images or application artifacts.

## 3. Research findings

### 3.1 Business identity

The subject is the **Daisy Organic product line listed by Rupnagar Organics**, Basudebpur More, Post+P.S.- Arambagh, Hooghly, West Bengal 712601. The TradeIndia seller profile lists **Mr. Sushovan Chakraborty** as proprietor, “Registered in 2018”, and six products. These are marketplace/seller statements, not a company-registry, GST or manufacturing-licence verification.

A secondary QuickCompany record describes **DAISY**, application **3132732**, Class **3**, status **Registered**, filed **2015-12-21**, valid to **2035-12-21**, proprietor **Rupnagar Organics**. The official IP India search could not be completed because it requires email/mobile OTP and captcha. The secondary record is a lead, not a legal clearance. The D01 brief’s mention of **Mousumi Banerjee** in historical IP records was not independently investigated; no relationship between individuals is assumed or asserted.

`shopdaisyorganics.com` (USD Shopify retailer) and `daisyorganicstore.com` (Chennai/Daisy Hospital-associated INR store) are unrelated name collisions unless a relationship is independently established. Neither is included.

### 3.2 Product and pricing evidence

Five seller-listed product records were captured:

| ID | Listing identity | Format as listed | Pack | Wholesale listing price | MOQ |
|---|---|---|---|---:|---:|
| P001 | Daisy Organic Anti Pimple Cream | Cream | 50 g | INR 234 | 100 |
| P002 | Daisy Organic De Pigmentation Cream | Cream | 50 g | INR 260 | 100 |
| P003 | Daisy Organic Anti Acne Cream | Cream (prior photo says Gel) | 50 g | INR 108 | 100 |
| P004 | Daisy Organic Spot Reducer Face Lotion | Lotion | 50 g | INR 258 | 100 |
| P005 | Daisy Organic Hair Fall Resistance Shampoo | Shampoo (Form field says Oil) | 200 ml | INR 250 | 100 |

All five listings said **In Stock**, supply ability **1,000 per week**, packaging **carton boxes**, main domestic market **West Bengal**, and shelf life **1 year** except P004, which had no shelf-life field. These are seller/marketplace labels and were not audited. **Prices are wholesale listing prices, not consumer MRP.**

The seller descriptions claim clary sage, aloe vera, rosehip, chamomile, lavender, calendula, green tea, witch hazel, eucalyptus, rosemary and Vitamin C across the range. No full INCI, directions, batch data, certification, clinical evidence or consumer price list was available.

### 3.3 Packaging evidence

The D01 brief supplied prior observations:

- P001: 50 g white tube with purple-magenta graphics.
- P002: 50 g white tube with pink butterfly graphics.
- P003: 50 g white tube with cyan-blue graphics; the photograph identifies **Anti Acne Gel**.
- P004: 50 g white tube with dark purple dotted graphics.
- P005: no packaging appearance supplied.

These are **requester-supplied prior observations**, not fresh D01 verification. Direct re-inspection failed because `tiimg.tistatic.com` returned `ERR_SSL_PROTOCOL_ERROR (-107)` in the browser and a TLS alert in `curl`. The failure was not bypassed. The seller “Colour Code” fields are unreliable as design evidence: P003 is coded **black** but was observed as a **white/cyan tube**.

### 3.4 Additional products and exclusions

- **Daisy Organic Hair Fall Resistance Shampoo, 200 ml:** included as P005 with a shampoo-vs-oil conflict.
- **Daisy Anti Dandruff and Hair Fall Control Shampoo, referenced as 250 ml:** the only candidate is the SKYELLA-branded listing (S07), which conflicts internally on 200 vs 250 ml and has a 1-month shelf life. No Daisy relationship was established. **Excluded**; do not present it as a Daisy product.
- **Daisy Body Oil:** no verified listing found. The seller’s generic mention of “Body Lotions” is not evidence. **No catalogue entry.**
- **Other products:** the seller’s generic range copy mentions conditioners, body lotions and face wash, but no additional Daisy listing was observed. No product was invented.
- SKYELLA, `shopdaisyorganics.com` and `daisyorganicstore.com` are recorded only as exclusion evidence.

### 3.5 Design references

Eight references were visually inspected on 2026-12-08: Rhode, Aesop, Glossier, The Ordinary, Typology, BYOMA, Forest Essentials and Minimalist. Four motion/editorial candidates (Niccolo Miranda, Luke Baffait, Studio Freight, Ordinary Folk) were **not** inspected and are not claimed as visual evidence. Inspection used a desktop Chromium-family window at 649 × 778 or 1000 × 700 CSS pixels — **not canonical mobile emulation**, not a real device, not a screen-reader or performance audit. Screenshots are indexed in [review/references/README.md](../../review/references/README.md).

Key findings are recorded in [competitor analysis](../research/competitor-analysis.md). The short version:

- Editorial references (Rhode, Aesop, Typology) embed commerce in art direction and treat product information as part of the brand.
- Clinical references (The Ordinary, BYOMA, Minimalist) show information density but rely on authority or claims Daisy cannot evidence.
- Indian luxury (Forest Essentials) has strong heritage codes, but copying brown/gold ritual luxury would contradict the observed white/purple/pink/cyan packs.
- Useful patterns: concern-led discovery for a short range, a real PDP information system, inline quick-buy, cart drawer plus cart page, honest empty/sold-out states, restrained motion with reduced-motion alternatives.
- Patterns to avoid: tiny low-contrast text, stacked modals, fake reviews/scarcity/certification, scroll-jacking, and copying a competitor’s distinctive type/colour/layout combination.

## 4. Verified product count

**Independently verified consumer products: 0.**

**Researched seller-listed product records: 5** — four primary face products (P001–P004) plus one additional shampoo (P005).

**Pending/unknown products: 1** — body oil (no listing).

**Excluded product observations: 1** — the SKYELLA 250 ml candidate.

“Researched” means identity, source URL, listed pack, wholesale price and seller claims are recorded. It does **not** mean the manufacturer, formula, availability, image rights or consumer price are verified. This distinction is deliberate.

## 5. Original product image sources

No supplier image was downloaded, modified or bundled in the application/repository. These URLs are retained for internal research only:

| Product | Original image URL | Current access |
|---|---|---|
| P001 | https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-organic-anti-pimple-cream-for-all-skin-type--986.jpg | TLS failure; image broken in listing |
| P002 | https://tiimg.tistatic.com/fp/1/007/758/daisy-organic-de-pigmentation-cream-for-all-skin-type--668.jpg | TLS failure |
| P003 | https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-daisy-organic-anti-acne-cream-for-all-skin-type--919.jpg | TLS failure |
| P004 | https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-daisy-organic-spot-reducer-face-lotion-for-all-skin-type--828.jpg | TLS failure |
| P005 | https://tiimg.tistatic.com/fp/1/007/758/daisy-organic-hair-fall-resistance-shampoo-pack-of-200ml-for-all-type-hair--735.jpg | TLS failure |
| SKYELLA (excluded) | https://tiimg.tistatic.com/fp/1/007/758/250-ml-pack-size-anti-dandruff-and-hair-fall-control-daisy-hair-shampoo-567.jpg | TLS failure; relationship unverified |

The host failure prevented image dimensions, format, resolution, colour profile and cutout suitability from being measured in D01. [Asset register](../research/asset-register.md) records the limitation and permission needs. [Photography shot list](../research/photography-shot-list.md) is the replacement-asset brief.

## 6. Product information discrepancies

| ID | Discrepancy | Handling |
|---|---|---|
| P003 | Listing title/specification says **Cream**; prior photograph identifies **Anti Acne Gel** | Preserved as one identity with a format conflict. No silent choice. Owner must resolve cream/gel before display |
| P003 | Seller colour code says **Black**; prior observation says **white tube with cyan-blue graphics** | Treat the colour field as unreliable metadata; use the prior observation, still unverified |
| P002 | Specification says **Minerals**; description claims a **high percentage of Vitamin C** | No full INCI. Do not publish either as a complete formula |
| P004 | One description names aloe vera, chamomile, calendula, green tea and witch hazel; a second names aloe vera, eucalyptus, rosemary and lavender | Two conflicting seller lists; no INCI |
| P004 | Title says **Lotion** and also **Face Cream** | Category ambiguity; format field says Lotion |
| P004 | No shelf-life field | Unknown (`null` in JSON) |
| P005 | Product name/type says **Shampoo**; Form field says **Oil** | Format conflict. “Black Oil” remains undefined |
| SKYELLA | Title/body says 200 ml; volume field/image filename say 250 ml; shelf life 1 month | Excluded; no Daisy relationship established |
| All | Wholesale listing price vs consumer MRP | Never present the listing price as current MRP or a struck-through retail price |
| All | “In Stock”, supply ability, delivery time and claims are seller/marketplace labels | Preserved as unverified; do not publish as current fact |

The catalogue JSON records these as `conflictingInformation` and `verification` fields rather than resolving them in code.

## 7. Asset rights limitations

- **No supplier or marketplace image is licensed for reuse.** Public accessibility is not a licence.
- The supplier image host failed TLS; bypassing certificate verification or using a third-party mirror was rejected.
- No logo, font file, packaging dieline, product cutout, stock photograph, video, 3D model or certification badge is present.
- The only images in the repository are **third-party design-reference screenshots** under `review/references/`. They are private research excerpts, not Daisy assets, not licensed for redistribution, and must not enter `public/`, a production bundle, a pitch deck or an official brand document.
- The preferred D02 path is commissioned/licensed photography using the [shot list](../research/photography-shot-list.md). If unavailable, use clearly labelled neutral placeholders — never generated counterfeit Daisy packaging.
- Required permissions: private hosted preview, resizing/cropping/cutout, compositing/animation, duration, territory, credit, revocation and takedown.

## 8. Competitor research findings

Inspection method and all per-reference notes are in [competitor analysis](../research/competitor-analysis.md). Screenshot evidence is indexed in [review/references/README.md](../../review/references/README.md).

| Reference | Positioning / pattern observed | Transferable principle | Do not copy |
|---|---|---|---|
| Rhode | Editorial DTC, oversized imagery, shoppable campaign modules, Swiss/Rektorat type | Confidence of scale; commerce inside storytelling | Narrow-width crowding; licensed type; unsupported brand world |
| Aesop | Restrained luxury, story-led grids, information-rich PDP, SuisseIntl/Zapf-Humanist | Product information as brand | Heritage authority Daisy has not earned; wholly muted palette |
| Glossier | Culture-led beauty, dense recommendations, Apercu type, bag drawer | Product as social object; drawer commerce | Recommendation overload, tiny text, fabricated community |
| The Ordinary | Clinical white packshots, Raleway, high-density utility | Product-first clarity; price transparency | Clinical authority without evidence; category-default minimalism |
| Typology | Parisian minimal, diagnostic prompt, percentage naming, Post Grotesk/Lettera | Diagnostic-led routine building; editorial product pages | Unsupported efficacy percentages; medical-diagnosis implication |
| BYOMA | Saturated colour-block system, Cera Pro, bundles, honest sold-out states | Joyful colour and bundle education | Brand-owned colour system; clinical claims; sale density |
| Forest Essentials | Indian luxury Ayurveda, brown/gold, Calluna/Aboreto, ritual language | Specific Indian context through place/material | Invented heritage; palette conflict with observed packs; high-price anchoring |
| Minimalist | Indian mass-premium, white/orange, active-ingredient naming, review rail | Honest ingredient naming and affordability | Percentage claims without formula; review-count theatre |

## 9. Proposed creative direction

Full reasoning and two alternatives are in [creative direction](../design/creative-direction.md).

**Recommendation: Direction A — “The Art of Everyday Care”, refined.** The campaign line **“Care, in full bloom.”** is retained as unofficial concept copy.

The initial palette was evaluated against the observed packs rather than replaced for novelty:

| Token | Hex | Role | Evidence / contrast |
|---|---|---|---|
| Porcelain | `#FAF8F4` | Page surface | White tube stock; Ink contrast 14.99:1 |
| Soft Lilac | `#E6D9F2` | Tint panels | Supports purple family; Ink contrast 11.79:1 |
| Deep Orchid | `#59376B` | Primary accent, links, dark panels | P001/P004 purple graphics; 9.07:1 on Porcelain |
| Botanical Sage | `#C8D4BC` | Botanical secondary | Seller botanical vocabulary; decorative only |
| Petal Magenta | `#A83978` | Campaign accent | P001/P002 pink/magenta graphics; 5.62:1 on Porcelain |
| Editorial Ink | `#242126` | Body/UI text | Functional anchor; 14.99:1 on Porcelain |

**Typography:** Cormorant Garamond for display, Manrope for commerce UI. Cormorant’s fine contrast suits the butterfly/dotted pack graphics but is restricted to 32 px+; Manrope carries prices, pack sizes, forms, cart and disclosures. This is a design recommendation, not a font licence.

The alternatives were **Direction B — “Daisy Index”** (Instrument Serif/Geist/mono; chalk/carbon/yellow; strong information discipline, but yellow has no pack evidence) and **Direction C — “Daisy Herbarium”** (Bodoni Moda/DM Sans; ivory/neem/marigold/oxblood; distinctive but conflicts with observed packs and risks invented heritage). Direction A is recommended because it is the only direction grounded in the white tubes with purple-magenta, pink, cyan and dark-purple graphics; B’s information discipline should be borrowed as a subsystem, not its palette.

## 10. Recommended technology stack and researched versions

Research is in [technology research](../research/technology-research.md); architecture is in [technical architecture](../architecture/technical-architecture.md). Nothing was installed or built. Versions were read from the npm registry/official documentation on 2026-12-08.

| Layer | Choice | Version |
|---|---|---:|
| Runtime | Node.js 24 LTS (arm64) | 24.23.0 |
| Package manager | pnpm | 12.26.0 |
| Framework | Next.js App Router | 16.5.1 |
| UI | React / React DOM | 19.3.1 |
| Language | TypeScript (strict) | 7.0.2 |
| Styling | Tailwind CSS | 4.3.5 |
| Animation | GSAP + ScrollTrigger | 3.15.1 |
| React GSAP bridge | `@gsap/react` | 2.1.2 |
| UI motion | Motion | 15.0.2 |
| Primitives | `radix-ui` umbrella | 1.8.4 |
| Validation | Zod | 4.6.7 |
| Unit tests | Vitest | 5.1.2 |
| Test bundler | Vite | 8.4.2 |
| Browser tests | `@playwright/test` | 1.65.2 |

Supporting pins: `@tailwindcss/postcss` 4.3.5, `postcss` 8.5.34, `@types/node` 24.19.4, `@types/react` 19.3.3, `@types/react-dom` 19.3.0. Node 26.14.0 is a valid newer active-LTS alternative, but Node 24 is recommended for conservative library compatibility. The D01 machine had Node 26.4.0 and no pnpm on `PATH`; that is an environment observation, not the target.

Caveats: TypeScript 7 removed the older JS compiler API and Next-specific error formatting; `next build` no longer runs linting since Next 16; Vitest does not currently test async Server Components; Playwright browsers are separate downloads; Tailwind 4 is CSS-first and targets Chrome 111+/Safari 16.4+/Firefox 128+. Registry compatibility is not a build test.

## 11. Files created

```text
daisy-organic/
├── README.md
├── .gitignore
├── docs/
│   ├── research/
│   │   ├── brand-research.md
│   │   ├── source-register.md
│   │   ├── product-research.md
│   │   ├── product-catalogue.json
│   │   ├── asset-register.md
│   │   ├── photography-shot-list.md
│   │   ├── competitor-analysis.md
│   │   └── technology-research.md
│   ├── design/
│   │   └── creative-direction.md
│   ├── architecture/
│   │   └── technical-architecture.md
│   ├── project/
│   │   ├── requirements.md
│   │   ├── roadmap.md
│   │   ├── owner-confirmation-checklist.md
│   │   └── acceptance-criteria.md
│   └── reports/
│       └── D01-completion-report.md
└── review/
    └── references/
        ├── README.md
        └── 12 × JPEG screenshots (2026-12-08)
```

No `package.json`, lockfile, `node_modules`, `app/`, `src/`, Next.js scaffold, database, authentication, payment SDK or deployment configuration exists.

## 12. Verification commands and actual results

All commands were run in `/Users/rupamdolui/daisy-organic`.

### 12.1 JSON validation and catalogue invariants

Command: `node` parse of `docs/research/product-catalogue.json` plus required-field and null-state checks.

Actual result:

```text
JSON parse: OK
Products: 5 | IDs: P001,P002,P003,P004,P005
Researched records: 5 | Independently verified: 0
Pending research items: 4 | Excluded observations: 3
All catalogue field/invariant checks passed
```

Checked: all required fields present; unique IDs/slugs; expected wholesale amounts; `mrp` null; `directions` null; `certifications` null; `fullInci` null; `publishable` false; TradeIndia source URLs; original image URLs; unlicensed/blocked image status; research date; unverified packaging observations.

### 12.2 Internal links

Command: recursive relative-link resolution across all Markdown files.

Actual result after this report was created:

```text
Markdown files: 16 | Relative links checked: 59
All relative links resolve
```

The exact count is re-checked after the final edit; the pass condition is **0 broken links**. External links were checked separately.

### 12.3 Source URL checks

Business/product URLs checked with `curl -sS -L --max-time 25 -o /dev/null -w '%{http_code}'`:

| URL group | Result |
|---|---|
| TradeIndia seller profile | HTTP 200 |
| TradeIndia P001–P005 listing pages | HTTP 200 (all five) |
| TradeIndia SKYELLA listing | HTTP 200 |
| TradeIndia seller products page | HTTP 200 on re-check (earlier browser retrieval failed; contents not re-enumerated) |
| QuickCompany trademark record | HTTP 200 |
| IP India public search landing | HTTP 200; search requires OTP/captcha |
| shopdaisyorganics.com / daisyorganicstore.com | HTTP 200 |
| Supplier image host (P001 example) | **TLS failure:** `LibreSSL ... tlsv1 alert internal error` |

Key-term checks confirmed each listing page still contained its product name, ID and listed price (P001 234, P002 260, P003 108, P004 258, P005 250). The seller profile contained “Rupnagar Organics” and “Sushovan”; the QuickCompany page contained “3132732”, “DAISY” and “Rupnagar”.

Design-reference re-checks with a browser user agent: 8 × HTTP 200, 3 × HTTP 403 (Aesop home/PDP, Forest Essentials), 2 × HTTP 429 (Rhode PDP, BYOMA PDP). These are bot/rate-limit responses from command-line re-checks, not evidence that the pages are dead; all eight references had already been visually inspected in the browser. No visual claim is made for the four uninspected candidates.

### 12.4 Assets, secrets and application audit

Actual result:

```text
Application artifacts: none
Application directories: none
Secret-like files: none
Secret-like content: none
Reference files: 13 (12 JPEG + README index)
Repository size: 1.8M
```

The screenshots are third-party research excerpts only. No supplier image was downloaded. No `.env`, key, token, certificate or credential was found.

### 12.5 Git review

Actual result before staging:

```text
Branch: main
Status: untracked D01 files only
Remote: none
```

After staging, `git diff --cached --check` is run to catch whitespace errors; the staged file list is reviewed against the intended structure; then the single D01 commit is created. Nothing is pushed.

## 13. Git commit hash

The D01 checkpoint is the single commit on `main`:

```text
docs: establish Daisy Organic research and project foundation
```

Hash: printed in the final handoff; re-read with `git log -1 --format=%H`.

Remote: none. Push/deploy: none.

## 14. Remaining blockers

1. **No owner authorization.** The demonstration is unofficial and private; written permission and a named approver are required before any public/official use.
2. **Trademark verification pending.** QuickCompany is a secondary mirror; official IP India verification (OTP/captcha) or a professional search is outstanding.
3. **P003 format unresolved.** Cream vs Gel; the prior photo says Gel, the listing says Cream.
4. **P005 format unresolved.** Shampoo vs Oil; “Black Oil” undefined.
5. **Body oil unresolved.** No listing; do not add one.
6. **SKYELLA relationship unresolved.** The 250 ml anti-dandruff candidate is excluded; the 200/250 ml and 1-month shelf-life conflicts remain.
7. **Packaging cannot be re-inspected.** TLS failure on the supplier image host; all fresh image claims are withheld.
8. **No licensed product imagery.** Supplier images are unlicensed; reference screenshots are not reusable.
9. **No full INCI, directions, warnings, batch data, certifications, consumer MRP or verified stock.**
10. **High-risk seller claims.** “Fairer”, “no side effects”, “100% natural and organic”, “OTC acne medication” and similar language must be removed or substantiated.
11. **Access control undecided.** Any hosted preview needs real access control; `noindex` is not access control.
12. **Research coverage is bounded.** Canonical mobile emulation, real-device testing, full accessibility/performance audits and four motion references were not completed. Search-engine access was unreliable during the window.
13. **No install/build test.** Deliberate in D01; D02 must record actual install, type-check, test and build results.

## 15. Owner confirmation requirements

The full severity/evidence checklist is in [owner confirmation checklist](../project/owner-confirmation-checklist.md). The minimum unblock set for a credible D02 is:

- **Authorization:** written permission for a concept demo (A05), correct legal entity (A02), brand approver (A04), official trademark status (A08).
- **Product truth:** resolve P003 Cream/Gel (B01), P005 Shampoo/Oil (B02), full INCI (B05), directions/warnings (B06), shelf life/PAO (B07), current pack/label photos (B10), current product status (B11).
- **Claims:** approved claims matrix (C01), organic certification evidence or removal (C02), clinical/dermatologist evidence or removal (C03), regulatory classification especially P004’s “OTC medication” language (C04), fairness/safety claim review (C05/C06).
- **Assets:** written image licence (D01/D02), photography/sample access (D03/D04), logo/brand files (D05).
- **Commerce data:** confirm wholesale vs retail price (E01), consumer MRP or no-price policy (E02), current stock (E04), shipping/tax/returns (E05), whether wholesale prices may be shown (E08).
- **Privacy/access:** local-only vs private-hosted (F01), real access control (F02), synthetic-data rules (F04), no tracking (F05).
- **Design:** approve/revise Direction A (G01), campaign copy (G02), font licensing (G03), palette after pack photos (G04), disclosure wording (G06).

If these are unavailable, D02 may build only a **neutral, clearly labelled demonstration** with placeholders and research-gated fields. It must not present itself as official Daisy Organic commerce.

## 16. Recommendation for D02

**Do not begin D02 until explicitly instructed.** When authorized:

1. **Resolve or gate the product conflicts first.** P003 and P005 need owner confirmation; body oil stays out until evidenced. If unresolved, display an explicit research-only state or omit the field/product.
2. **Choose the asset path before scaffolding.** Licensed pack photography is preferred; neutral placeholders are the fallback. No supplier image or reference screenshot enters the app.
3. **Decide access control before any hosting.** Local-only or genuine authentication/SSO/VPN; `noindex` alone is prohibited.
4. **Pin and verify the stack.** Node 24.23.0, pnpm 12.26.0, the exact versions in section 10; install with native arm64 artifacts; record `tsc --noEmit`, Vitest, `next build` and Playwright results.
5. **Build the foundation, not the whole site:** typed product domain with Zod parsing, validated local catalogue with explicit unknown states, design tokens from Direction A, accessible primitives, cart domain functions, commerce adapter interface and isolated motion policy.
6. **Keep the private/concept disclosure visible** in the header/footer and at checkout; the confirmation must state that no order, payment or transmission occurred.
7. **Run the D02 entry checklist** in [technical architecture](../architecture/technical-architecture.md#14-d02-entry-checklist) and the P0 acceptance criteria before expanding into page-level implementation.

**D01 stops here.** No application, dependency installation, deployment, domain registration, business contact or D02 work has begun.
