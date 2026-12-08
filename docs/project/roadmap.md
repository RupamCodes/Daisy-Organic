# Project roadmap

**Planning date:** 2026-12-08

**Current stage:** D01 only

This roadmap is a sequence of gates, not authorization to implement later stages automatically.

## D01 — Research, verification and definition

- Isolate the workspace and initialize a local repository.
- Research business/product evidence and preserve conflicts and unknowns.
- Record original asset URLs without treating access as reuse permission.
- Inspect current design references and document inspection methods.
- Compare three creative directions using actual packaging evidence.
- Research a compatible technology stack without installing it.
- Define P0/P1 scope, legal boundaries, acceptance criteria and owner questions.
- Validate documentation and create one local Git checkpoint.

**Exit evidence:** requested documents, valid JSON, recorded verification results and a local commit.

**Status:** completion evidence is recorded in [D01 completion report](../reports/D01-completion-report.md).

## D02 — Foundation and authorized design system

**Entry gate:** explicit instruction to begin D02; review of owner/asset blockers.

- Confirm the selected creative direction without treating concept branding as official.
- Establish access-control and private-preview requirements before any hosting.
- Initialize the approved application and pin verified compatible dependencies.
- Define strict TypeScript domain schemas, research-to-storefront mapping and local content structure.
- Build design tokens, typography, base accessibility primitives and motion policy.
- Create an authorized asset pipeline or clearly labeled neutral placeholders; never generate counterfeit packaging.
- Establish unit and browser-test harnesses.

**Exit evidence:** responsive component foundation, validated domain models, accessible primitives and tested reduced-motion behavior. No real commerce integration.

## D03 — Editorial storefront and product discovery

- Implement responsive navigation, homepage, shop, collections and product detail routes.
- Add search, evidence-safe filters/sorting and accessible quick view.
- Integrate only approved product content and assets.
- Develop isolated GSAP/ScrollTrigger scenes with cleanup and reduced-motion alternatives.
- Test mobile navigation, keyboard use, loading/empty/error states and route-level metadata.

**Exit evidence:** complete product discovery on real device sizes with no unsupported product claims.

## D04 — Local commerce demonstration

- Implement the commerce adapter and persistent local cart.
- Build cart drawer/page, deterministic totals and quantity rules.
- Implement validated synthetic checkout and clearly labeled demonstration confirmation.
- Implement contact and wholesale experiences without sending real enquiries.
- Add unit and end-to-end coverage for commerce behavior and disclosure.

**Exit evidence:** a visitor cannot reasonably mistake a simulation for a paid or transmitted order; no real customer data leaves the demo.

## D05 — Optional synthetic owner experience

**Entry gate:** P0 accepted and P1 explicitly requested.

- Add synthetic dashboard, orders, inventory, product-management and enquiry previews.
- Keep mock data obviously fictional and segregated from product research evidence.
- Ensure P1 cannot be confused with a live business administration system.

## D06 — Private review and handoff

- Run accessibility, responsive, reduced-motion, performance and browser verification.
- Audit every public-facing claim, asset license, internal link and disclosure.
- Verify real access control on any hosted preview; never rely on `noindex`.
- Prepare the developer's presentation and handoff notes.
- Seek owner approval separately for any future public, official or transactional use.

## Deferred production decisions

Shopify versus custom backend, live payments, fulfillment, customer accounts, analytics, production data handling, deployment and domain registration remain undecided. They require a separate brief, controller/processor responsibilities, security review, commercial agreement and owner authorization.
