# Technology research

**Research date:** 2026-12-08

**Purpose:** establish a stable, compatible starting point for D02 without installing or building anything in D01.

**Verification boundary:** versions and declared requirements were read from the npm registry and official documentation. No package was installed, no lockfile was created, no build or test was run, and no application was scaffolded. “Compatible” below means declared engine/peer ranges and official guidance align — not that this exact combination has been build-tested here.

## 1. Recommended baseline

| Layer | Choice | Version | Evidence / note |
|---|---|---:|---|
| Runtime | Node.js 24 LTS | **24.23.0** arm64 | Official release index; latest Node 24 LTS, released 2026-11-30; Maintenance LTS. Node 26.14.0 is the current active LTS alternative |
| Package manager | pnpm | **12.26.0** | npm registry; macOS arm64 binaries documented. Not installed locally |
| Framework | Next.js | **16.5.1** | npm `latest`; released 2026-12-07; requires Node >=20.9.0 |
| UI runtime | React / React DOM | **19.3.1** | npm `latest`; matching React DOM peer |
| Language | TypeScript | **7.0.2** | npm `latest`; Next documentation explicitly supports TypeScript 7 with caveats |
| Styling | Tailwind CSS | **4.3.5** | npm `latest`; CSS-first v4 integration via `@tailwindcss/postcss` |
| Animation | GSAP + ScrollTrigger | **3.15.1** | ScrollTrigger ships inside `gsap`; no separate package |
| React GSAP helper | `@gsap/react` | **2.1.2** | Peers `gsap ^3.12.5`, `react >=17` |
| UI motion | Motion | **15.0.2** | npm `latest`; React 19 peer range supported |
| Primitives | `radix-ui` umbrella | **1.8.4** | Official recommended starting point; tree-shakeable |
| Validation | Zod | **4.6.7** | npm `latest`; no peer/engine constraints |
| Unit tests | Vitest | **5.1.2** | Requires Vite 8.x; Node 22.12+/24+ |
| Test bundler | Vite | **8.4.2** | Required peer of Vitest; pinned explicitly |
| Browser tests | `@playwright/test` | **1.65.2** | Node >=20; Chromium/Firefox/WebKit browsers are a separate download |
| Types | `@types/node` / `@types/react` / `@types/react-dom` | 24.19.4 / 19.3.3 / 19.3.0 | Match Node 24 and React 19 lines |

Supporting packages:

- `@tailwindcss/postcss` **4.3.5**
- `postcss` **8.5.34**

## 2. Version and requirement evidence

| Package | Registry `latest` | Released (UTC) | Declared requirement relevant to this project |
|---|---:|---:|---|
| [next](https://registry.npmjs.org/next) | 16.5.1 | 2026-12-07 | Node `>=20.9.0`; React peer `^18.2.0 || 19.0.0-rc... || ^19.0.0` |
| [react](https://registry.npmjs.org/react) | 19.3.1 | 2026-10-14 | Node `>=0.10.0` (not a meaningful browser support statement) |
| [react-dom](https://registry.npmjs.org/react-dom) | 19.3.1 | 2026-10-14 | Peer `react: ^19.3.1` |
| [typescript](https://registry.npmjs.org/typescript) | 7.0.2 | 2026-07-08 | Node `>=16.20.0`; native compiler platform packages |
| [tailwindcss](https://registry.npmjs.org/tailwindcss) | 4.3.5 | 2026-11-06 | No engine declared |
| [@tailwindcss/postcss](https://registry.npmjs.org/@tailwindcss%2Fpostcss) | 4.3.5 | 2026-11-06 | Depends on `tailwindcss 4.3.5`; `postcss ^8.5.25`; oxide native package requires Node >=20 |
| [postcss](https://registry.npmjs.org/postcss) | 8.5.34 | 2026-11-27 | Node `^10 || ^12 || >=14` |
| [gsap](https://registry.npmjs.org/gsap) | 3.15.1 | 2026-11-04 | No engine/peer requirements declared |
| [@gsap/react](https://registry.npmjs.org/@gsap%2Freact) | 2.1.2 | 2025-01-15 | Peers `gsap ^3.12.5`, `react >=17` |
| [motion](https://registry.npmjs.org/motion) | 15.0.2 | 2026-12-08 | Optional React peers `^18 || ^19`; React 19.3.1 satisfies |
| [radix-ui](https://registry.npmjs.org/radix-ui) | 1.8.4 | 2026-12-07 | React/DOM `^16.8 || ^17 || ^18 || ^19` |
| [zod](https://registry.npmjs.org/zod) | 4.6.7 | 2026-10-12 | No engine/peer requirements |
| [vitest](https://registry.npmjs.org/vitest) | 5.1.2 | 2026-11-25 | Node `^22.12 || ^24 || >=26`; Vite peer `^6.4 || ^7 || ^8` |
| [vite](https://registry.npmjs.org/vite) | 8.4.2 | 2026-12-08 | Node `^20.19 || >=22.12` |
| [@playwright/test](https://registry.npmjs.org/@playwright%2Ftest) | 1.65.2 | 2026-12-01 | Node >=20; depends on exact `playwright 1.65.2` |
| [pnpm](https://registry.npmjs.org/pnpm) | 12.26.0 | 2026-12-02 | npm package engine Node >=18; standalone native binary behaves differently |

`radix-ui` 1.8.4 currently resolves, among others, Dialog 1.3.4, Accordion 1.3.4, Tabs 1.2.4, Dropdown Menu 2.2.4, Select 2.4.4 and Slot 1.5.3. Use the umbrella package unless a specific primitive needs a direct pin.

## 3. Runtime choice: Node 24 vs Node 26

Official sources:

- https://nodejs.org/dist/index.json
- https://nodejs.org/en/about/previous-releases
- https://nodejs.org/en/blog/release/v24.23.0
- https://nodejs.org/en/blog/release/v26.14.0

Findings:

- **Node 26.14.0 “Lithium”** is the current active LTS, released 2026-11-30.
- **Node 24.23.0 “Krypton”** is the latest Node 24 LTS, also released 2026-11-30, in Maintenance LTS.
- Node 20 is end-of-life. Do not start a new demo on it even though some package manifests still allow it.
- Vitest 5’s engine range excludes Node 20, 23 and 25.
- Playwright’s current system requirements list Node 22.x, 24.x or 26.x and macOS 14+.

**Recommendation:** use **Node 24.23.0 arm64** for conservative library compatibility and `@types/node` 24.19.4. Node 26.14.0 with `@types/node` 26.6.11 is valid if the newest active LTS is preferred. Choose one and pin it in `.nvmrc`/`.node-version` and `engines`; do not drift between machines.

The machine used for D01 has Node **26.4.0** and no pnpm on `PATH`. That is an environment observation, not the recommended target. D02 must verify the chosen runtime before installing.

## 4. Compatibility notes

### Next.js, React and TypeScript

- Next 16.5.1 supports React 19.3.1 and React DOM 19.3.1. The React DOM peer exactly matches React.
- Next’s installation docs require Node 20.9+ and TypeScript 5.1+; TypeScript 7.0.2 is above that floor and explicitly discussed in current Next TypeScript docs.
- TypeScript 7 no longer exposes the older JavaScript compiler API. Next uses the project-local `tsc` CLI; some Next-specific error formatting is not available. Keep `strict: true` and do not set `typescript.ignoreBuildErrors`.
- Since Next 16, `next build` no longer runs linting automatically. Type checking and linting are separate CI steps.
- Use the App Router. Do not add a Pages Router or a second framework.

Sources:

- https://nextjs.org/docs/app/getting-started/installation
- https://nextjs.org/docs/app/api-reference/config/typescript
- https://nextjs.org/docs/app/guides/testing/vitest

### Tailwind CSS 4

- Use `@tailwindcss/postcss` in `postcss.config.mjs` and `@import "tailwindcss";` in the global stylesheet.
- Tailwind 4 is CSS-first; a `tailwind.config.js` is not required for the basic setup.
- Core browser targets are Chrome 111+, Safari 16.4+, Firefox 128+. Do not combine Tailwind with Sass/Less/Stylus.
- Keep design tokens in CSS custom properties or the `@theme` block so the visual system is inspectable and themeable.

Sources:

- https://tailwindcss.com/docs/installation/framework-guides/nextjs
- https://tailwindcss.com/docs/compatibility

### GSAP, ScrollTrigger and Motion

- `@gsap/react` 2.1.2 accepts GSAP 3.15.1 and React 19.3.1.
- `useGSAP` is SSR-safe **inside a Client Component**. Animation modules need `"use client"`.
- ScrollTrigger is imported from `gsap/ScrollTrigger`; there is no separate npm package.
- Use scoped refs, `useGSAP` cleanup and `contextSafe` for delayed/event-created animations.
- Motion supports the Next App Router. Use `motion/react` in Client Components; `motion/react-client` can reduce client JavaScript for simple cases.
- Do not animate the same element’s transforms with both GSAP and Motion.
- Use `gsap.matchMedia()` and Motion’s reduced-motion utilities. Under `prefers-reduced-motion: reduce`, remove pins/scrubbing and leave content in normal flow.

Sources:

- https://gsap.com/resources/React/
- https://gsap.com/resources/a11y/
- https://motion.dev/docs/react-installation

### Vitest and Playwright

- Vitest 5 requires Vite; pin Vite 8.4.2 explicitly.
- Next’s Vitest guide states that async Server Components are **not currently supported by Vitest**. Test pure domain logic with Vitest and async RSC/browser flows with Playwright.
- Playwright browser binaries are separate downloads. Install only `@playwright/test`; `playwright` and `playwright-core` follow at the same version.
- Start locally with Chromium only; add WebKit/Firefox in CI/release checks. Playwright WebKit is not a substitute for a real Safari pass.
- Keep test boundaries explicit: Vitest includes `src/**/*.test.ts(x)` and excludes `e2e/**`; Playwright `testDir` is `./e2e`.

### Apple Silicon (M2 MacBook Air)

Native arm64 artifacts exist for the important native pieces:

- Node 24.23.0 `osx-arm64` tarball
- `@next/swc-darwin-arm64` 16.5.1
- `@typescript/typescript-darwin-arm64` 7.0.2
- `@tailwindcss/oxide-darwin-arm64` 4.3.5
- `@rolldown/binding-darwin-arm64` 1.4.0 (Vite/Rolldown)
- pnpm 12 macOS arm64 executable

Recommendations:

1. Use native arm64 Node, not Rosetta/x64.
2. Do not disable optional dependencies; platform binaries arrive through them.
3. Run Chromium locally; add other browsers in CI.
4. Limit local E2E workers to ~2 on lower-memory Air configurations.
5. Require macOS 14+ for current Playwright.

## 5. Proposed pinned manifest

This is a recommendation, not a file that was written:

```json
{
  "packageManager": "pnpm@12.26.0",
  "engines": {
    "node": "24.23.0"
  },
  "dependencies": {
    "@gsap/react": "2.1.2",
    "gsap": "3.15.1",
    "motion": "15.0.2",
    "next": "16.5.1",
    "radix-ui": "1.8.4",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "zod": "4.6.7"
  },
  "devDependencies": {
    "@playwright/test": "1.65.2",
    "@tailwindcss/postcss": "4.3.5",
    "@types/node": "24.19.4",
    "@types/react": "19.3.3",
    "@types/react-dom": "19.3.0",
    "postcss": "8.5.34",
    "tailwindcss": "4.3.5",
    "typescript": "7.0.2",
    "vite": "8.4.2",
    "vitest": "5.1.2"
  }
}
```

Rationale:

- Exact pins avoid a moving `latest` target. Commit the generated `pnpm-lock.yaml` in D02.
- The umbrella `radix-ui` package is officially recommended and tree-shakeable.
- Vite is a test-runner dependency only; Next continues to use its own Turbopack/SWC build.
- No global state library, database, payment SDK, CMS, jsdom or React Testing Library is needed for the initial demo.
- If coverage is added, `@vitest/coverage-v8` must match Vitest exactly (5.1.2 at this snapshot).

## 6. Open compatibility checks for D02

Before writing application code:

1. Verify the chosen Node version with `node -v` and `pnpm -v`.
2. Confirm native arm64 packages install without `--force` or Rosetta.
3. Run `tsc --noEmit`, the Vitest smoke test and a production Next build on the pinned set.
4. Verify Tailwind 4 output in the target browsers, especially Safari 16.4+.
5. Verify GSAP/ScrollTrigger cleanup under React Strict Mode and route changes.
6. Verify Playwright Chromium launch and a trivial reduced-motion test.
7. Record actual build/test results; registry compatibility is not a substitute.
