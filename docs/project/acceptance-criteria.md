# Acceptance criteria

**Defined:** 2026-12-08

## A. D01 completion gate

D01 passes only when each item has inspectable evidence.

| ID | Criterion | Evidence |
|---|---|---|
| D01-01 | Workspace is dedicated to Daisy Organic and isolated from BizFlow, the personal portfolio and unrelated repositories | Initial directory inspection; independent Git root; final status/repository-path checks |
| D01-02 | No Next.js application or application dependencies are created; nothing is pushed, deployed or registered | Final file list and Git diff; absence of `package.json`, lockfiles and application directories |
| D01-03 | Business evidence distinguishes independent records, third-party listings and unverified assumptions | [Brand research](../research/brand-research.md) and [source register](../research/source-register.md) |
| D01-04 | Four primary product identities, original image URLs, listed prices and the P003 gel/cream conflict are recorded | [Product research](../research/product-research.md) and valid [catalogue JSON](../research/product-catalogue.json) |
| D01-05 | Additional products are included only where association evidence exists; unrelated Daisy businesses and unsupported SKYELLA links are excluded | Product research/source register |
| D01-06 | Every product field supports unknown/null/pending states; no missing ingredients, directions, claims, stock or current MRP are invented | Product research and JSON validation |
| D01-07 | Asset technical observations and rights limitations are recorded; no unlicensed supplier imagery is incorporated | [Asset register](../research/asset-register.md), repository asset audit |
| D01-08 | A manufacturer photography brief covers all requested views and formula/cutout requirements | [Photography shot list](../research/photography-shot-list.md) |
| D01-09 | Current design references are investigated with truthful inspection-method and access limitations | [Competitor analysis](../research/competitor-analysis.md) and reference index |
| D01-10 | Three creative directions are considered and one is recommended against actual packaging evidence | [Creative direction](../design/creative-direction.md) |
| D01-11 | Proposed stable technology versions and compatibility are researched from registries/official documentation; nothing is installed | [Technical architecture](../architecture/technical-architecture.md) |
| D01-12 | P0, P1 and exclusions are specific and testable | [Requirements](requirements.md) |
| D01-13 | Owner confirmations, legal/trust boundaries and future stage gates are explicit | [Owner checklist](owner-confirmation-checklist.md), [roadmap](roadmap.md) |
| D01-14 | JSON parses, internal Markdown links resolve, available source URLs are checked, Git diff is reviewed and no secrets/unauthorized assets are present | Commands and actual outputs in [D01 completion report](../reports/D01-completion-report.md) |
| D01-15 | Safe documentation is committed locally with `docs: establish Daisy Organic research and project foundation` | Local commit hash; no remote/push |

## B. Future P0 demonstration gate

These criteria define later implementation work; they are **not claims that functionality now exists**.

### Discovery and content

- [ ] Homepage, shop, collections, product detail, about, contact and wholesale routes render at all target widths without broken links.
- [ ] Every published product has an approved display record, approved imagery and source/owner-reviewed claims.
- [ ] Unknown research fields remain unpublished or visibly pending; none become fabricated storefront copy.
- [ ] Search finds approved names and aliases; P003's naming conflict has an intentional tested display policy.
- [ ] Filtering and sorting are deterministic, keyboard usable and have empty/reset states.
- [ ] Quick view traps focus correctly, closes by Escape and explicit control, returns focus and supports add-to-cart.

### Cart and simulated checkout

- [ ] Add, update, remove, subtotal, persistence and empty states agree between cart drawer and cart page.
- [ ] Invalid quantities, missing prices and malformed local data fail safely without displaying a misleading total.
- [ ] Wholesale source prices are never presented as verified current retail MRP.
- [ ] Checkout validates locally, uses synthetic test data and sends nothing to a business, payment processor or analytics service.
- [ ] Confirmation clearly states that no payment or real order occurred and shows a demonstration-only reference.
- [ ] Wholesale/contact flows cannot silently transmit or retain genuine personal information.

### Accessibility and responsive behavior

- [ ] Core flows pass keyboard-only and screen-reader smoke review with semantic headings, labels, errors, focus and announcements.
- [ ] Automated accessibility checks report no serious/critical violations on P0 routes; manual checks cover dialogs, drawers and forms.
- [ ] Layout works at 320, 390, 768, 1024 and 1440 CSS pixels, 200% zoom and with long product names.
- [ ] Interactive targets are touch usable; hover is never the only way to reveal essential information.
- [ ] Text/background and control-state contrast meet WCAG 2.2 AA.

### Motion and resilience

- [ ] `prefers-reduced-motion: reduce` removes nonessential motion without hiding or reordering content.
- [ ] GSAP contexts, ScrollTriggers and listeners are cleaned up on unmount/route changes.
- [ ] Browser back/forward, refresh and direct product URLs preserve usable state.
- [ ] No essential commerce flow requires animation, WebGL or a high-powered device.
- [ ] No uncaught console errors or failed first-party assets occur in core flows.

### Trust and delivery

- [ ] Unofficial demonstration and simulated-commerce disclosures are visible before and during checkout.
- [ ] No certification, clinical, dermatologist, safety, ingredient, direction, review, stock, MRP or brand-history claim lacks evidence and approval.
- [ ] Every hosted preview uses genuine access control; `noindex` is never the sole control.
- [ ] No secrets, genuine customer data, unlicensed assets or production credentials are included.
- [ ] Unit tests cover schemas/cart; browser tests cover search, quick view, cart and simulated checkout; results are recorded.
- [ ] Final asset, copy, legal and private-access review is complete before demonstration handoff.

## C. P1 acceptance additions

- [ ] All dashboard records and metrics are clearly marked synthetic and cannot be mistaken for actual business activity.
- [ ] Mock product/inventory/order/enquiry mutations do not imply persistence in a real business system.
- [ ] P1 adds no real customer data, production credentials, hidden tracking or payment capability.
- [ ] P0 remains fully usable and visually coherent if the entire optional dashboard is excluded.
