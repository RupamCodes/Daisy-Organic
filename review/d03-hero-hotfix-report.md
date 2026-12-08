# P0 Hotfix — Invisible Homepage Content & Animation Failure

**Date:** 2026-12-08
**Workspace:** `/Users/rupamdolui/daisy-organic` (branch `main`, verified)
**Server:** http://127.0.0.1:3019/ (kept running, PID 29325)
**Status:** Fixed & verified. D03 not declared complete.

---

## 1. Actual root cause

Every block of essential homepage content was wrapped in `framer-motion`
`motion.div` elements whose hidden start state was `initial={{ opacity: 0 }}`.
In the running browser, framer-motion applied that hidden state (writing an
inline `style="opacity:0.001; …"` to the element) but **the tween to the visible
state never advanced** — not on load, not on scroll, not under reduced-motion,
and with **zero JavaScript errors**. The animation engine stalled just past the
initial frame (opacity stuck at `0.001`), so all motion-wrapped content stayed
invisible while plain (non-motion) elements rendered normally.

This is why the screenshot showed the sage banner, porcelain background, DAISY
wordmark, hamburger, bag icon, and decorative circles — all plain DOM — while
the hero headline, supporting copy, CTA, product heading, and all 5 product
cards were blank.

## 2. Affected components & files

| File | Offending state |
|---|---|
| `app/components/sections/hero-section.tsx` | `motion.div initial={{ opacity: 0, y: 30 }}` and nested CTA `initial={{ opacity: 0, scale: 0.95 }}` |
| `app/components/sections/product-discovery-section.tsx` | heading `initial={{ opacity: 0 }}` + grid `initial="hidden"`/item `hidden: { opacity: 0, y: 20 }` |
| `app/components/ui/product-card.tsx` | outer `motion.div initial={{ opacity: 0, y: 20 }}` |
| `app/shop/page.tsx` | same `opacity: 0` opacity-gating on heading/grid/cards |

## 3. Offending CSS property / animation state

Inline `opacity: 0.001` (a stalled opacity-0 initial) on:
- hero content wrapper: `style="opacity:0.001;transform:translateY(30px)"`
- hero CTA wrapper: `style="opacity:0.001;transform:scale(0.95)"`
- product grid + each card wrapper: `style="opacity:0.001;transform:translateY(20px)"`

Computed `opacity` of the `<h1>`/`<button>`/`<a>` themselves read `1` — the
opacity was on the **ancestor** motion wrappers, so the text elements had
nonzero computed opacity but were still invisible.

## 4. Browser console findings

- `pageerror`: **none**.
- Console errors: only HMR WebSocket retries —
  `WebSocket connection to 'ws://127.0.0.1:3019/_next/hmr' failed: ERR_INVALID_HTTP_RESPONSE`
  (a dev-server cross-origin artifact, unrelated to the render bug).
- Verified: content stayed `opacity:0.001` after scrolling into view, under
  `prefers-reduced-motion: reduce`, and after a hard reload.

## 5. Exact code corrections

**Fix strategy:** content is **visible by default** (progressive
enhancement). Entrance/scroll animation is a transform-only, library-agnostic
CSS reveal — it does not depend on framer-motion and never gates essential
content behind an opacity:0 or an intersection event.

- **NEW** `app/components/animation/reveal.tsx` — `Reveal` component:
  - visible by default; entrance is a subtle `transform` slide, never opacity:0;
  - `prefers-reduced-motion: reduce` → renders fully static;
  - JS-disabled → CSS default leaves content readable;
  - `trigger="view"` uses IntersectionObserver with a no-JS/IO-missing fallback
    that reveals immediately (no re-hiding).
- `hero-section.tsx` — hero + CTA now wrapped in `Reveal` (transform-only,
  visible-by-default).
- `product-discovery-section.tsx` — heading + each card wrapped in `Reveal`;
  grid no longer opacity-gated.
- `product-card.tsx` — outer `motion.div` (opacity-gated) replaced with a plain
  `<div>`; card is always visible.
- `shop/page.tsx` — same de-risking via `Reveal`.
- `globals.css` — added `.daisy-reveal` / `.daisy-reveal-revealed`
  (opacity stays 1; transform-only; reduced-motion disables the transform).
- `playwright.config.ts` + `tests/e2e/hero-visible.spec.ts` — **NEW** browser
  regression suite that fails if the hero is invisible.
- `.gitignore` — ignore `*.tsbuildinfo` build artifact.

## 6. Before / after screenshots (`review/screenshots/d03/`)

Before: `emergency-*.jpg` (hero blank).
After (all confirmed):
- `fixed-hero-desktop.png` — headline + CTA visible at 1440×900
- `fixed-hero-mobile.png` — headline + CTA visible at 390×844
- `static-homepage.png` — full page: hero, product discovery, all 5 cards, footer
- `reduced-motion-homepage.png` — static, fully visible under reduced motion
- `fixed-product-discovery.png` — all 5 cards visible

## 7. Browser regression results

- `playwright test` (desktop + mobile): **6 passed** (hero render, in-viewport,
  reduced-motion, on both viewports).
- Verified via Playwright/Chromium: normal render, reduced-motion, **JS-disabled**
  (hero + CTA + all 5 products + footer all visible), `?utm_source=chatgpt.com`,
  hard refresh, mobile 390×844, desktop 1440×900.
- Computed-style checks: hero `<h1>` opacity `1`, in initial viewport (y≈304).
- `tsc --noEmit`: PASS. `vitest run`: 26 unit tests PASS.

## 8. Final localhost URL

http://127.0.0.1:3019/

---

### Not done (per instructions)
- Did **not** start D04, did **not** integrate creative assets, did **not**
  push/deploy. Working server kept on port 3019.
- Pre-existing ESLint 9 config mismatch (project ships `.eslintrc.json`)
  remains — out of scope, left untouched.
