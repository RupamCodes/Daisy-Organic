# Technical architecture

**Status:** proposed architecture for D02+; nothing in this document is implemented

**Baseline:** [technology research](../research/technology-research.md)

**Scope:** unofficial, private, synthetic-commerce demonstration with no live payments, fulfilment or customer-data collection

## 1. Architectural goals

1. Keep research evidence separate from storefront content.
2. Render the catalogue and product pages on the server by default.
3. Keep cart, pricing, validation and checkout logic pure and testable.
4. Isolate animation so it cannot block commerce or accessibility.
5. Make a future commerce backend replaceable through one adapter interface.
6. Make “unknown”, “seller-reported” and “owner-confirmed” first-class states, not comments in code.
7. Keep the private/synthetic nature visible in the UI and impossible to mistake for a real transaction.

## 2. Proposed route map

| Route | Rendering | Purpose |
|---|---|---|
| `/` | RSC | Editorial homepage, concept disclosure, featured range |
| `/shop` | RSC | Full confirmed catalogue; research-only products excluded or visibly gated |
| `/collections/[slug]` | RSC + `generateStaticParams` | Concern/category collections backed by typed fields |
| `/products/[slug]` | RSC + `generateStaticParams` | Product detail, pack, price context, evidence/claims, add-to-cart |
| `/search` | Client shell + server data | Search approved names/aliases; P003 format handling |
| `/cart` | Client state + RSC shell | Editable cart, totals, demonstration notice |
| `/checkout` | Client form + server action/route | Validated synthetic checkout, review step |
| `/checkout/confirmation` | RSC/client hybrid | Synthetic receipt; explicit no-order/no-payment message |
| `/about` | RSC | Concept and supported business context only |
| `/contact` | RSC + client form | Synthetic/non-transmitted contact experience |
| `/wholesale` | RSC + client form | MOQ/source context and synthetic enquiry |
| `/legal/disclosure` | RSC | Demonstration, privacy and asset boundaries |
| `not-found`, `error` | RSC/client | Safe recovery, no fabricated content |

No customer account, login, admin dashboard or payment route in P0.

## 3. Proposed source structure

```text
src/
  app/
    (shop)/
      page.tsx
      shop/page.tsx
      collections/[slug]/page.tsx
      products/[slug]/page.tsx
      search/page.tsx
    cart/page.tsx
    checkout/
      page.tsx
      confirmation/page.tsx
    about/page.tsx
    contact/page.tsx
    wholesale/page.tsx
    legal/disclosure/page.tsx
    api/
      checkout/route.ts          # only if a Route Handler is chosen over a Server Action
    layout.tsx
    globals.css
  domain/
    product.ts                  # Zod schema + inferred types
    cart.ts                     # pure reducer/domain functions
    checkout.ts                 # synthetic order schema + repricing
    money.ts                    # integer minor units
  data/
    products.ts                 # typed local catalogue, parsed once
    provenance.ts               # source/claim status helpers
  commerce/
    adapter.ts                  # interface
    local-adapter.ts            # local implementation
    contract.test.ts            # shared contract tests
  content/
    site.ts
    home.ts
    faq.ts
    disclosure.ts
  components/
    ui/                         # Radix wrappers, buttons, fields, dialogs
    commerce/                   # product card, price, pack, quick view
    cart/                       # drawer, line item, summary
    editorial/                  # hero, story, botanical modules
    animation/                  # isolated GSAP/Motion islands
    trust/                      # disclosure, provenance, claim status
  lib/
    format.ts
    storage.ts
    ids.ts
    clock.ts
  styles/
    tokens.css
e2e/
  discovery.spec.ts
  cart.spec.ts
  checkout.spec.ts
  accessibility.spec.ts
```

Keep `src/domain`, `src/commerce` and `src/data` free of React, Next and animation imports.

## 4. Domain model

### Product

```ts
type EvidenceStatus = "verified" | "seller-reported" | "unverified" | "pending" | "excluded";

interface Money {
  amountMinor: number;      // integer, e.g. 23400 = INR 234.00
  currency: "INR";          // demo currency; no floating point
}

interface Product {
  id: string;               // stable internal ID, e.g. "P001"
  slug: string;             // unique URL slug
  displayName: string;      // approved display name only
  listingTitle: string;     // research provenance, not storefront copy
  aliases: string[];
  category: "face-treatment" | "hair-care";
  concerns: string[];
  format: {
    listed: string;
    observed: string | null;
    conflict: boolean;
    note: string | null;
  };
  packSize: { value: number; unit: "g" | "ml" } | null;
  price: {
    amountMinor: number;
    currency: "INR";
    type: "wholesale-listing" | "demo-retail";
    mrp: Money | null;
    moq: number | null;
    availability: "in-stock-label" | "unknown" | "unavailable";
  };
  sourceUrl: string;
  observedPackagingName: string | null;
  packagingAppearance: {
    description: string;
    source: string;
    verified: boolean;
    note: string;
  };
  verification: {
    ingredients: EvidenceStatus | "seller-reported-unverified" | "unknown";
    directions: EvidenceStatus | "unknown";
    claims: EvidenceStatus | "seller-reported-unverified";
    availability: "marketplace-label-unverified";
    packagingAppearance: "prior-observation-unverified" | "unknown";
    imageRights: "unlicensed" | "licensed";
  };
  claims: Array<{ text: string; type: string; verified: boolean }>;
  ingredients: { sellerReported: string[]; fullInci: string[] | null; verified: boolean };
  directions: string[] | null;
  certifications: string[] | null;
  conflictingInformation: string[];
  researchConfidence: {
    level: "high" | "medium" | "low";
    rationale: string;
  };
  ownerConfirmationRequired: string[];
  image: { url: string; alt: string; rights: "unlicensed" | "licensed" | "placeholder" } | null;
  provenance: { sourceId: string; retrieved: string };
  publishable: boolean;
}
```

Do **not** model missing numbers as `0`. Use `null`. Do not use `satisfies` as a substitute for runtime parsing; parse the local catalogue with Zod at the module boundary.

### Cart

```ts
interface CartLine {
  productId: string;
  quantity: number;
}

interface PersistedCartV1 {
  version: 1;
  lines: CartLine[];
}
```

Rules:

- Quantities are integers within `1..maxPerLine` (proposed 99; confirm in D02).
- Adding an existing product merges lines deterministically.
- Removing the last line empties the cart; no negative totals.
- Totals are derived from the current catalogue, never trusted from localStorage.
- Persist only product IDs and quantities; never persist prices, names or images.
- Parse localStorage with Zod after mount; malformed/version-mismatched data is discarded or migrated safely.
- Cart provider is a small Client Component using `useReducer`; no global state library.
- Drawer and page share one provider and one set of pure functions.

### Synthetic checkout

```ts
interface CheckoutInput {
  customer: { name: string; email: string; city: string; postcode: string };
  lines: CartLine[];
  demoConsent: true;
}

interface SyntheticOrder {
  reference: string;
  createdAt: string;
  lines: Array<{ productId: string; quantity: number; unitPriceMinor: number; lineTotalMinor: number }>;
  subtotalMinor: number;
  currency: "INR";
  status: "synthetic-not-placed";
}
```

Server rules:

1. Re-validate the payload with Zod.
2. Look up every product server-side.
3. Recalculate all prices and totals; reject client-supplied prices.
4. Enforce quantity limits and reject unknown/unpublishable products.
5. Inject a clock and ID generator for deterministic tests.
6. Return a synthetic reference and explicit `synthetic-not-placed` status.
7. Do not write to a database or send email/webhooks/analytics.

## 5. Commerce adapter

```ts
interface CommerceAdapter {
  listProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | null>;
  createSyntheticOrder(input: CheckoutInput): Promise<SyntheticOrder>;
}
```

`local-adapter.ts` is the only implementation in the demo. A future Shopify/custom backend must satisfy the same contract tests. UI components depend on domain types, not on a vendor SDK.

## 6. Rendering and client boundaries

- Catalogue, collections and product detail are **RSC by default**.
- `generateStaticParams` uses local slugs; no runtime CMS dependency.
- Client Components are limited to:
  - cart provider/drawer;
  - quantity controls and add-to-cart;
  - quick-view dialog;
  - search input/results if interactive;
  - checkout form;
  - Radix interaction wrappers;
  - animation islands.
- Use `import type` in client modules that only need domain types, so Zod schemas do not leak into the browser bundle.
- Keep editorial content in `content/`; do not hard-code long copy inside components.
- Use semantic landmarks and server-rendered product information so the page remains useful without hydration.

## 7. Visual-system implementation

- CSS-first Tailwind 4 tokens; define semantic variables (`--surface`, `--text`, `--accent`, `--focus`) rather than raw hex in components.
- Cormorant Garamond only for display roles; Manrope for all functional text.
- Provide font fallbacks and `font-display: swap`.
- Test long product names, 200% zoom and 320 px width.
- Use a skip link, visible `:focus-visible`, logical heading order and 44 × 44 px touch targets.
- Product price context must show “wholesale listing price / not consumer MRP” in research views; in the demo, use an explicit **synthetic price** label if no retail price is approved.
- Never render a certification, clinical seal or review star unless the data exists and is approved.

## 8. Motion architecture

- `components/animation/` is the only place GSAP/ScrollTrigger is imported.
- Each scene is a Client Component with a scoped ref and `useGSAP`.
- Use `gsap.matchMedia()` for motion preferences and breakpoints.
- Clean up contexts, ScrollTriggers, listeners and delayed calls on unmount/route change.
- Animate children inside pinned containers; never pin the element being transformed.
- Refresh ScrollTrigger after fonts/images/layout changes.
- Motion handles drawers, dialogs, accordions, toasts and simple route transitions.
- Do not animate the same transform twice with two libraries.
- Reduced motion: no pins/scrubs/parallax/autoplay; content remains in normal flow and final state.

## 9. Testing strategy

### Vitest (pure/domain)

- Product schema acceptance/rejection and malformed catalogue fixtures.
- Unique IDs/slugs; every referenced product exists.
- Money parsing/formatting in integer minor units.
- Cart add/merge/update/remove/limits/totals/empty state.
- Corrupt/migrated persisted carts.
- Adapter contract tests.
- Checkout validation, server repricing, unknown product, invalid quantity, deterministic receipt, failure paths.

### Playwright (browser/RSC)

- Home → shop → product → add to cart.
- Cart drawer/page consistency and reload persistence.
- Quick-view focus trap, Escape, focus return.
- Empty cart and invalid quantity.
- Synthetic checkout and visible no-payment/no-order message.
- Server rejection of tampered totals/product IDs.
- Search, filters, empty/reset states.
- P003 conflict display policy (when implemented).
- 320/390/768/1024/1440 widths, no horizontal overflow.
- Reduced motion: content readable, no scroll traps, no required animation.
- Keyboard-only and screen-reader smoke checks; automated axe scan.

Keep Vitest and Playwright test globs disjoint. Do not test async Server Components in Vitest.

### CI order

1. `tsc --noEmit`
2. `vitest run`
3. `next build`
4. Playwright against the production build
5. lint command once ESLint/Biome is chosen

## 10. Performance and resilience

Proposed D02 budgets (to be measured, not assumed):

- LCP ≤ 2.5 s on a mid-range mobile profile for the homepage and PDP.
- CLS ≤ 0.1; explicit image dimensions everywhere.
- Initial client JS kept small; animation libraries loaded only in their islands.
- No video/WebGL by default; responsive images with `srcset`/`sizes`.
- Font subsetting and self-hosting after licence review.
- Route-level error boundaries and empty/loading states.
- No third-party analytics or tracking in the private demo.
- No service worker or offline complexity in P0.

## 11. Security, privacy and trust

- No real payment fields, card data, UPI credentials or payment SDK.
- No real order transmission, email delivery, webhook or database.
- Collect the minimum synthetic form data; label it clearly; do not persist beyond the session unless explicitly synthetic and local.
- Any hosted preview requires real access control (SSO/basic auth/VPN or equivalent). `noindex` is not access control.
- Add `noindex` as defense in depth, not as the only control.
- Content Security Policy and standard security headers once hosting is chosen.
- Dependency audit and lockfile review in D02.
- Secrets never committed; `.env*` ignored; no production credentials.
- A visible disclosure appears in the header/footer and at checkout; confirmation states no order was placed, paid or transmitted.
- Do not imply affiliation with Rupnagar Organics or any referenced brand.

## 12. Future commerce integration (not committed)

A later backend could be Shopify, a custom API or a headless CMS plus commerce service. The adapter boundary allows that, but the project does **not** choose one now. Before integration:

- define product/content ownership and sync direction;
- decide whether prices are wholesale, retail or synthetic;
- define tax/shipping/returns responsibilities;
- review payment/PCI scope and consumer-law requirements;
- define consent, privacy, retention and analytics;
- obtain owner authorization and brand approval.

## 13. Architecture decisions and risks

| Decision | Reason | Risk / mitigation |
|---|---|---|
| Next App Router + RSC | Server-first catalogue, minimal client JS | Async RSC testing gap; cover with Playwright |
| Local typed catalogue + Zod | No CMS/database in demo; runtime validation | Manual content updates; document ownership |
| Commerce adapter | Prevent vendor lock-in | Over-abstraction; keep interface small |
| Client cart provider | Simple, persistent, testable | Hydration/localStorage bugs; parse after mount, test corruption |
| Server-side synthetic repricing | Prevent tampered totals | Must duplicate domain rules server-side; share pure functions |
| GSAP + Motion | Editorial scenes + UI transitions | Bundle weight/cleanup conflicts; isolate and set budgets |
| No real checkout | Safety and scope | Demo may feel less “real”; make the simulation explicit and polished |
| Third-party reference screenshots only | Rights caution | Cannot ship them; replace with owned assets |

## 14. D02 entry checklist

- [ ] Explicit instruction to begin D02.
- [ ] Creative direction approved or revised.
- [ ] Asset strategy selected; no unlicensed image enters the app.
- [ ] Access-control approach agreed before hosting.
- [ ] P003/P005 conflicts and body-oil status resolved or explicitly gated.
- [ ] Node/pnpm versions pinned and verified.
- [ ] Dependency install/build test recorded.
- [ ] Domain schema and catalogue parsing tests pass.
- [ ] Baseline accessibility and reduced-motion checks pass.
