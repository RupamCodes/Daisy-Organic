# Daisy Organic — Workspace Protection & Development Protocol

## Project Identity

**Project Name:** Daisy Organic  
**Description:** Unofficial private cosmetics e-commerce demonstration associated with Rupnagar Organics in West Bengal  
**Working Directory:** `/Users/rupamdolui/daisy-organic`  
**Authorized Repository:** `/Users/rupamdolui/daisy-organic`  
**Technology Stack:** Next.js 16, React 19, TypeScript 7, Tailwind CSS 4, GSAP, Motion, Zod, Radix UI, pnpm

## Forbidden Workspaces

Under no circumstances modify these repositories:
- `/Users/rupamdolui/bizflow`
- Personal portfolio repositories
- `/Users/rupamdolui/Project-Recovery/`
- Any unrelated project

## Development Roadmap

- **D03:** Build the Next.js storefront foundation (current task)
  - Workspace protection mechanisms
  - Design token system
  - Typed product domain
  - Cart state management
  - UI component primitives
  - App shell with header/footer
  - Homepage vertical slice

## Mandatory Repository Verification

Before any filesystem or terminal operation, verify:
1. `pwd` must be `/Users/rupamdolui/daisy-organic`
2. `git rev-parse --show-toplevel` must return `/Users/rupamdolui/daisy-organic`
3. `git branch --show-current` must be `main`
4. `git rev-parse HEAD` must match current checkpoint
5. `git status --short` must show clean or relevant uncommitted work

If repository identity is uncertain, STOP immediately.

## Development Server Port

**Port 3019** — This is the required port for the Daisy Organic Next.js development server.

## Current Development Status

- D01 research complete
- D02 design complete
- D03 implementation in progress

## Design Reference Resources

- https://affectui.com/
- https://horizonx.so/
- https://boardui.com/
- https://bencho.dev/
- https://transitions.dev/
- https://beui.dev/
- https://originkit.dev/

## Commercial Restrictions

This is a private unofficial client demonstration:
- No real payments
- No genuine customer orders
- No external analytics
- No transmission of customer personal information
- No production credentials
- No public deployment
- No push to GitHub

## Testing Expectations

- Zod schema validation for all product data
- Cart reducer unit tests
- Type checking with `tsc --noEmit`
- ESLint with Prettier formatting
- Vitest for unit tests
- Playwright for browser tests

## Authorization

This workspace uses Free LLM API on Apple Silicon MacBook Air M2. All commands must use explicit working-directory parameters for verification.

## Workspace Verification Script

Run `scripts/verify-workspace.mjs` before development to confirm identity.