# Demonstration requirements

**Project:** Daisy Organic — private commerce demonstration

**Phase defined:** 2026-12-08 (D01)

**Status:** Proposed requirements; no application implemented

## 1. Product outcome

Build a visually distinctive, mobile-first beauty commerce demonstration that combines editorial storytelling, authentic approved product assets, restrained botanical art direction and purposeful motion. The experience must make catalogue, product discovery, cart and simulated checkout genuinely usable rather than a sequence of static promotional sections.

The demonstration is a business-development artifact for Rupam Dolui. It is not an official Daisy Organic service and must not be presented as one.

## 2. Experience principles

1. **Evidence before persuasion.** Distinguish observed packaging, seller-reported descriptions and owner-confirmed facts. Research records are not automatically publishable copy.
2. **Commerce before spectacle.** Product identification, price context, quantity controls, cart recovery and checkout completion remain understandable without animation.
3. **Editorial, not templated.** Use deliberate asymmetry, art-directed product cropping, meaningful typography and varied compositions. Avoid generic card grids, stock shadcn dashboards and repeated AI-style hero/feature/testimonial sections.
4. **Motion with intent.** GSAP should clarify sequence, spatial relationships and product focus. No interaction may depend on scroll-jacking, hidden content or motion.
5. **Private and synthetic.** All orders, customers, inventory and dashboard metrics are explicitly fictional demonstration data.

## 3. P0 — essential demonstration functionality

| Area | Required behavior | Important constraints |
|---|---|---|
| Homepage | Editorial introduction, product/collection discovery, campaign message and clear routes into shopping | Concept copy labeled unofficial; no unsupported history or efficacy claims |
| Shop | Complete browsable catalogue using approved local structured data | Products with inadequate evidence remain unpublished or visibly research-only |
| Product detail | Packaging/listing name where needed, approved imagery, pack size, price context, quantity, add-to-cart, verified details and disclosure | No invented ingredients, directions, reviews, MRP, stock or claims; supplier wholesale price must not be represented as current consumer MRP |
| Collections | Curated category/concern collections backed by typed catalogue fields | Concern labels must not become clinical promises |
| Search | Search confirmed display names and safe aliases | P003 cream/gel conflict handled explicitly rather than silently normalized |
| Filtering/sorting | Category and other evidence-backed filters; deterministic name/price sorting | Unknown values excluded or labeled, never coerced to zero |
| Quick view | Accessible dialog with core product information and working add-to-cart | Focus management, Escape close and route to full detail |
| Cart drawer | Add, remove, increment/decrement, subtotal, empty state and persistence | Clearly synthetic pricing; no shipping/tax fabrication |
| Cart page | Editable line items, order summary and route to simulated checkout | Consistent state with drawer |
| Simulated checkout | Validated synthetic form, explicit demonstration notice, review step and local simulated submission | No payment fields that could collect real card data; no transmission to a business or third party |
| Order confirmation | Generated demonstration reference and synthetic order summary | Clearly states no order was placed, paid or transmitted; no real fulfillment promise |
| About | Explains the concept and only supported brand context | No invented founder story, certifications or manufacturing credentials |
| Contact | Demonstration contact experience using non-submitted or explicitly synthetic data | No silent genuine customer-data collection |
| Wholesale | MOQ/enquiry explanation and validated synthetic enquiry flow | Seller MOQ shown only with source/date context; enquiry is not sent |
| Responsive navigation | Keyboard- and touch-usable header, menu, search and cart access | Test narrow mobile, tablet, desktop and large text |
| Reduced motion | Honors `prefers-reduced-motion`; content remains complete with animation disabled | Also provide safe behavior for GSAP cleanup and route transitions |
| Demonstration disclosure | Persistent, visible unofficial/private/simulated-commerce disclosure | Access control required for any hosted demo; `noindex` alone is prohibited as protection |

## 4. P1 — optional owner demonstration

P1 begins only after P0 is stable and separately authorized. Every screen must be marked **synthetic demonstration data**.

- Synthetic owner dashboard with explicitly fictional KPIs.
- Synthetic orders and order-detail previews.
- Inventory preview without claims of real stock.
- Product-management preview using local mock mutations, not a production CMS.
- Enquiry-management preview using local mock enquiries.
- No authentication unless needed solely to protect a hosted private demo; no role system or customer accounts for the synthetic dashboard.

## 5. Explicit exclusions

- Live payments, card processing, UPI collection or payment-gateway credentials.
- Real order placement, fulfillment, invoices presented as genuine, shipping quotes or tax calculations.
- Genuine customer reviews, testimonials, before/after results or analytics.
- Real customer-data collection, marketing consent capture or production lead delivery.
- Production database, production authentication, production payment infrastructure, deployment or domain work in D01.
- Claims of organic certification, clinical testing, dermatologist approval, safety guarantees or product efficacy without suitable evidence and owner approval.
- SKYELLA products or unrelated Daisy businesses without independently established relationships.
- Generated fictional Daisy packaging or unlicensed supplier imagery in the application.

## 6. Data and integration requirements

- One typed product domain separates research provenance from storefront presentation.
- Research-only values support `null`/explicit pending states; missing numeric data is never defaulted to zero.
- Wholesale observations retain currency, price type, source and research date.
- A commerce adapter isolates local demonstration behavior from a future Shopify or custom backend.
- Cart operations are deterministic and tested; checkout produces only a synthetic local result.
- Future integration is optional and not a commitment to Shopify or a custom backend.

## 7. Accessibility, quality and performance targets

- Target WCAG 2.2 AA for the demonstration's core flows.
- Semantic landmarks, visible focus, logical heading order, labeled controls, keyboard-operable dialogs/drawers and meaningful alternative text.
- Minimum 44 × 44 CSS-pixel touch targets where practical and no horizontal page overflow at 320 CSS pixels.
- Responsive checks at minimum 320, 390, 768, 1024 and 1440 CSS-pixel widths, plus 200% zoom and reduced motion.
- No critical keyboard traps, console errors, broken internal routes or inaccessible form errors in P0.
- Performance budgets are set in D02 against real approved assets; avoid video/WebGL by default and lazy-load noncritical media.
- Automated unit tests cover catalogue parsing and cart calculations; browser tests cover discovery, quick view, cart and simulated checkout.

## 8. Release gate

A shareable demonstration requires all P0 acceptance criteria, approved assets/copy, visible disclosures, synthetic-data safeguards and actual access control. Public launch, live commerce or use of official brand identity is outside this demonstration's authorization.
