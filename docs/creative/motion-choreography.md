# Motion Choreography Specification — D04 Daisy Organic

**Status:** Implementation-ready motion design
**Date:** 2026-12-08
**Reference:** D02 motion-system.md, design-tokens.json
**Engineering Context:** GSAP + Motion infrastructure established by D03 agent

---

## Motion Principles

1. **Content First:** Essential content visible by default. Animation enhances, never gates.
2. **Respect Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables pins, scrubs, parallax — content remains in flow.
3. **Performance:** Transform + opacity only. No layout thrashing. `will-change` scoped.
4. **Interruption Safe:** All animations handle rapid re-trigger, route change, resize.
5. **Mobile Adapted:** Reduced stagger, simpler transforms, no hover-only states.

---

## Duration & Easing Tokens (from design-tokens.json)

| Token | Value | Use Case |
|---|---|---|
| `--motion-duration-instant` | 0ms | Focus, immediate feedback |
| `--motion-duration-fast` | 180ms | Button states, toggles, accent transitions |
| `--motion-duration-base` | 420ms | Modal/drawer, panel transitions, card entrance |
| `--motion-duration-editorial` | 600ms | Section reveals, content transitions |
| `--motion-duration-hero` | 900ms | Homepage hero, major visual reveals |
| `--motion-duration-cinematic` | 1400ms | Opening page choreography |

| Easing | Cubic-Bezier | Use Case |
|---|---|---|
| `--motion-ease-standard` | [0.22, 1, 0.36, 1] | Entrances, standard |
| `--motion-ease-in-out` | [0.65, 0, 0.35, 1] | Tab transitions, page changes |
| `--motion-ease-exit` | [0.4, 0, 1, 1] | Exits, overlay closing |

| Stagger | Value | Use Case |
|---|---|---|
| `--motion-stagger-line` | 110ms | Headline line reveals |
| `--motion-stagger-item` | 60ms | Grid item reveals |

---

## Sequence 1 — Opening Choreography (Homepage Load)

### Trigger
- Page load / initial hydration complete
- `document.readyState === 'complete'` or `next/router` ready event

### Timeline (Total: ~1400ms)

| Step | Element | Trigger | Duration | Easing | From | To | Stagger |
|---|---|---|---|---|---|---|---|
| 1 | Brand wordmark (footer-style, hero) | Load | 900ms | standard | opacity: 0, translateY: 20px | opacity: 1, translateY: 0 | — |
| 2 | Hero headline (line 1) | Step 1 @ 200ms | 600ms | standard | opacity: 0, translateY: 24px | opacity: 1, translateY: 0 | — |
| 3 | Hero headline (line 2) | Step 2 | 600ms | standard | opacity: 0, translateY: 24px | opacity: 1, translateY: 0 | 110ms |
| 4 | Campaign image mask | Step 2 @ 300ms | 600ms | standard | clip-path: inset(50% 50%) | clip-path: inset(0%) | — |
| 5 | Product cutout (if available) | Step 4 @ 200ms | 420ms | standard | opacity: 0, scale: 0.95 | opacity: 1, scale: 1 | — |
| 6 | Supporting line | Step 3 @ 200ms | 420ms | standard | opacity: 0, translateY: 16px | opacity: 1, translateY: 0 | — |
| 7 | CTA button | Step 6 | 180ms | [0.34, 1.56, 0.64, 1] | opacity: 0, scale: 0.9 | opacity: 1, scale: 1 | — |

### Layering
- Wordmark: z-index 40 (above header)
- Headline: z-index 30
- Campaign image: z-index 10 (background)
- Product cutout: z-index 20 (above image, below text)
- CTA: z-index 30

### GSAP Implementation (Production)
```javascript
const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

tl.from('.hero-wordmark', { opacity: 0, y: 20, duration: 0.9 })
  .from('.hero-headline .line-1', { opacity: 0, y: 24, duration: 0.6 }, '-=0.7')
  .from('.hero-headline .line-2', { opacity: 0, y: 24, duration: 0.6 }, '-=0.49') // 110ms stagger
  .from('.hero-image', { 
    clipPath: 'inset(50% 50%)', 
    duration: 0.6 
  }, '-=0.3')
  .from('.product-cutout', { opacity: 0, scale: 0.95, duration: 0.42 }, '-=0.2')
  .from('.hero-supporting', { opacity: 0, y: 16, duration: 0.42 }, '-=0.2')
  .from('.hero-cta', { opacity: 0, scale: 0.9, duration: 0.18, ease: 'back.out(1.5)' }, '-=0.2');
```

### Motion (Next.js) Implementation (Prototype)
```jsx
// Framer Motion variants
const heroVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};
const lineVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};
const imageVariants = {
  hidden: { clipPath: 'inset(50% 50%)' },
  visible: { clipPath: 'inset(0%)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};
```

### Mobile Adaptation
- Reduced total duration: ~1000ms
- Wordmark: smaller, less translateY (12px)
- Headline: 2 lines max, tighter stagger (80ms)
- Image mask: simpler clip-path (circle → full)
- No product cutout animation on mobile (static)

### Reduced Motion Alternative
```css
@media (prefers-reduced-motion: reduce) {
  .hero-wordmark,
  .hero-headline .line,
  .hero-image,
  .product-cutout,
  .hero-supporting,
  .hero-cta {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    clip-path: none !important;
  }
}
```

### Interruption Handling
- Route change: `tl.kill()` on cleanup
- Rapid reload: Idempotent — timeline recreates
- Tab background: `tl.pause()` on `visibilitychange`, resume on focus

---

## Sequence 2 — Product Selection Transition

### Trigger
- User clicks/selects different product in Section 02 grid
- Radio group change event / click handler

### Animated Properties
| Element | Property | From | To | Duration | Easing |
|---|---|---|---|---|---|
| Hero product image | opacity | 1 | 0 → 1 (cross-fade) | 180ms | standard |
| Hero product image | scale | 1 | 0.95 → 1 | 180ms | standard |
| Section 01 background accent | background-color | current accent | new accent | 180ms | standard |
| Product name (hero) | opacity | 1 | 0 → 1 | 180ms | standard |
| Product metadata (size, price) | opacity | 1 | 0 → 1 | 180ms | standard |
| Selected card border | border-color | subtle | strong accent | 180ms | standard |
| Previously selected card | border-color | strong accent | subtle | 180ms | standard |

### Layering
- Outgoing image: z-index 20, fading out
- Incoming image: z-index 25, fading in
- Background accent: z-index 5 (behind image)
- Product info: z-index 30

### GSAP Implementation
```javascript
function selectProduct(productId) {
  const accent = getProductAccent(productId);
  const softAccent = getProductSoftAccent(productId);
  
  gsap.to('.hero-product-image', {
    opacity: 0,
    scale: 0.95,
    duration: 0.09,
    ease: 'power2.in',
    onComplete: () => {
      // Swap src
      document.querySelector('.hero-product-image').src = getProductImage(productId);
      gsap.to('.hero-product-image', {
        opacity: 1,
        scale: 1,
        duration: 0.09,
        ease: 'power2.out'
      });
    }
  });
  
  gsap.to('.hero-background', {
    backgroundColor: softAccent,
    duration: 0.18,
    ease: 'power2.out'
  });
  
  gsap.to('.hero-product-name', {
    opacity: 0,
    duration: 0.09,
    onComplete: () => {
      document.querySelector('.hero-product-name').textContent = getProductName(productId);
      gsap.to('.hero-product-name', { opacity: 1, duration: 0.09 });
    }
  });
  
  // Card borders
  gsap.to(`[data-product="${productId}"]`, { borderColor: accent, duration: 0.18 });
  gsap.to('.product-card.selected:not([data-product="' + productId + '"])', { 
    borderColor: 'rgba(36,33,38,0.16)', 
    duration: 0.18 
  });
}
```

### Motion Implementation
```jsx
// AnimatePresence for cross-fade
<AnimatePresence mode="wait">
  <motion.img
    key={selectedProduct.id}
    src={selectedProduct.image}
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
    className="hero-product-image"
  />
</AnimatePresence>

// Background accent transition
<motion.div
  className="hero-background"
  animate={{ backgroundColor: selectedProduct.softAccent }}
  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
/>
```

### Mobile Adaptation
- Same timing, no hover states
- Touch feedback: active scale(0.98) on card press
- Swipe gesture on hero image to cycle products (optional enhancement)

### Reduced Motion
- Instant swap: no cross-fade, no scale, immediate background colour change
- Card border: immediate change

### Interruption Handling
- Rapid clicks: Debounce 100ms or queue last selection
- Route change during animation: Cleanup completes gracefully
- Image load failure: Show placeholder, retain layout

---

## Sequence 3 — Editorial Scrolling Sequence (Section 03)

### Trigger
- Section 03 enters viewport (IntersectionObserver threshold 0.15)
- Scroll position drives parallax/reveal

### Animated Properties

| Element | Property | Behavior | Duration | Easing |
|---|---|---|---|---|
| Section 03 background forms | translateY | Parallax: -20px to +20px over scroll | Continuous | Linear (scroll-linked) |
| Section 03 background forms | scale | 1.0 → 1.02 → 1.0 | Continuous | Linear |
| Headline | opacity, translateY | 0, 32px → 1, 0 | 600ms | standard |
| Supporting line | opacity, translateY | 0, 24px → 1, 0 | 600ms | standard (delay 110ms) |
| Floral details | opacity | 0 → 1 | 800ms | standard (stagger 60ms each) |

### Layering
- Background forms: z-index 1 (deep)
- Floral details: z-index 5
- Typography: z-index 20

### GSAP ScrollTrigger (Production)
```javascript
// Entrance reveal
gsap.from('.editorial-headline', {
  scrollTrigger: {
    trigger: '#editorial-campaign',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  y: 32,
  duration: 0.6,
  ease: 'power2.out'
});

gsap.from('.editorial-supporting', {
  scrollTrigger: { trigger: '#editorial-campaign', start: 'top 80%' },
  opacity: 0,
  y: 24,
  duration: 0.6,
  ease: 'power2.out',
  delay: 0.11
});

// Parallax on background forms
gsap.to('.editorial-bg-form', {
  scrollTrigger: {
    trigger: '#editorial-campaign',
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1
  },
  y: (i, target) => (i % 2 === 0 ? -40 : 40),
  scale: 1.02,
  ease: 'none'
});

// Floral details stagger
gsap.from('.editorial-floral', {
  scrollTrigger: { trigger: '#editorial-campaign', start: 'top 70%' },
  opacity: 0,
  duration: 0.8,
  ease: 'power2.out',
  stagger: 0.06
});
```

### CSS/IntersectionObserver (Prototype)
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -100px 0px' });

observer.observe(document.querySelector('#editorial-campaign'));

// Parallax on scroll (throttled)
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const section = document.querySelector('#editorial-campaign');
      const rect = section.getBoundingClientRect();
      const progress = 1 - rect.top / (rect.height + window.innerHeight);
      if (progress > 0 && progress < 1) {
        document.querySelectorAll('.editorial-bg-form').forEach((el, i) => {
          const direction = i % 2 === 0 ? -1 : 1;
          el.style.transform = `translateY(${direction * 40 * progress}px) scale(${1 + 0.02 * progress})`;
        });
      }
      ticking = false;
    });
    ticking = true;
  }
});
```

### Mobile Adaptation
- No parallax (performance)
- Entrance only: fade-in + translateY (420ms)
- Floral details: simultaneous fade-in (no stagger)
- Background forms: static

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  .editorial-bg-form {
    transform: none !important;
  }
  .editorial-headline,
  .editorial-supporting,
  .editorial-floral {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
```

### Interruption Handling
- Scroll direction change: Scrub reverses naturally (GSAP) / progress recalculates (CSS)
- Fast scroll: `scrub: 1` smooths; CSS uses requestAnimationFrame
- Section unmount: Observer disconnects cleanly

---

## Sequence 4 — Navigation & Shopping Motion

### 4.1 Mobile Menu Overlay

| Property | Value |
|---|---|
| **Trigger** | Hamburger button click |
| **Animated Elements** | Overlay backdrop, menu panel, nav items |
| **Duration** | 240ms |
| **Easing** | standard (enter), exit (leave) |
| **Stagger** | 60ms per nav item |
| **From** | opacity: 0, translateX: 100% (panel); opacity: 0 (backdrop) |
| **To** | opacity: 1, translateX: 0; opacity: 0.58 (backdrop) |
| **Focus Trap** | Required — first nav item on open |
| **ESC Close** | Required |
| **Reduced Motion** | Instant show/hide, no stagger |

### 4.2 Cart Drawer

| Property | Value |
|---|---|
| **Trigger** | Cart icon click |
| **Animated Elements** | Drawer panel, backdrop, cart items |
| **Duration** | 240ms |
| **Easing** | standard |
| **From** | translateX: 100% |
| **To** | translateX: 0 |
| **Items Stagger** | 60ms (enter), 0ms (exit — simultaneous) |
| **Focus Trap** | Required — close button first |
| **Reduced Motion** | Instant slide |

### 4.3 Quick View Modal

| Property | Value |
|---|---|
| **Trigger** | "Quick view" button on product card |
| **Animated Elements** | Backdrop, modal container, content |
| **Duration** | 240ms |
| **Easing** | standard |
| **From** | opacity: 0, scale: 0.95 |
| **To** | opacity: 1, scale: 1 |
| **Focus Trap** | Required — close button first |
| **Reduced Motion** | Instant, no scale |

### 4.4 Product Gallery (PDP)

| Property | Value |
|---|---|
| **Trigger** | Thumbnail click / swipe |
| **Animated Elements** | Main image, thumbnail indicator |
| **Duration** | 180ms |
| **Easing** | standard |
| **Transition** | Cross-fade (opacity 0→1) |
| **Swipe** | CSS scroll-snap, no JS animation |
| **Reduced Motion** | Instant swap |

### 4.5 Page Transitions (Route Change)

| Property | Value |
|---|---|
| **Trigger** | Next.js route change (app router) |
| **Animated Elements** | Outgoing page, incoming page |
| **Duration** | 240ms |
| **Easing** | in-out |
| **Pattern** | Cross-fade + slight scale (0.98→1) |
| **Shared Element** | Product image (if navigating from grid to PDP) — optional enhancement |
| **Reduced Motion** | Instant, no transition |

### 4.6 Button Feedback

| State | Animation |
|---|---|
| **Hover (desktop)** | Background colour transition (180ms), no transform |
| **Press (all)** | scale(0.98) 90ms ease-out → scale(1) 90ms ease-out |
| **Focus-visible** | 2px ring Petal Magenta + 2px offset Porcelain (instant) |
| **Disabled** | Opacity 0.5, no animation |
| **Loading** | Spinner 1s linear infinite (respects reduced motion) |

---

## Sequence 5 — Add to Cart Feedback

### Trigger
- "Add to cart" button click

### Animation
| Element | Animation |
|---|---|
| **Cart icon** | Bounce: scale(1) → scale(1.3) → scale(1) in 300ms, ease: back.out(2) |
| **Toast notification** | Slide in from top: translateY(-100%) → 0, fade in, 300ms standard |
| **Cart count badge** | Scale pulse: 1 → 1.2 → 1 in 180ms |
| **Button text** | "Added" → checkmark icon, 180ms cross-fade |
| **Reset** | After 2000ms: button returns to "Add to cart" |

### Reduced Motion
- No bounce, no slide — instant badge update, toast appears without animation

---

## Performance Considerations

| Concern | Mitigation |
|---|---|
| **Layout thrashing** | Animate `transform`/`opacity` only; never width/height/margin |
| **Paint cost** | `will-change: transform, opacity` on animated elements only; remove after |
| **Main thread** | GSAP runs on main thread — keep timelines lightweight; use `requestIdleCallback` for non-critical setup |
| **Scroll handlers** | Throttle with `requestAnimationFrame`; use IntersectionObserver for triggers |
| **Image loading** | Preload hero; lazy-load others; use `decoding="async"` |
| **Reduced motion** | Global `prefers-reduced-motion` check at app init; set `gsap.globalTimeline.timeScale(0)` or disable Framer Motion `reducedMotion` prop |

---

## GSAP vs Motion Recommendation

| Scenario | Recommended |
|---|---|
| Opening choreography (complex timeline) | **GSAP** — precise sequencing, stagger control |
| Scroll-triggered (parallax, scrub) | **GSAP ScrollTrigger** — performant, robust |
| Product selection (state-driven) | **Motion (Framer)** — React-friendly, AnimatePresence |
| Modal/drawer/overlay | **Motion** — AnimatePresence, focus trap integration |
| Page transitions | **Motion** — Layout animations, shared layout |
| Button/toggle micro-interactions | **CSS transitions** — zero JS, fastest |
| Toast/notifications | **Motion** — AnimatePresence for exit |

**Hybrid Approach:** GSAP for cinematic sequences (hero, editorial scroll), Motion for UI state (modals, drawers, selection), CSS for micro-interactions.

---

## Implementation Checklist

- [ ] Opening choreography timeline implemented (GSAP)
- [ ] Product selection cross-fade + accent transition (Motion)
- [ ] Editorial scroll entrance + parallax (GSAP ScrollTrigger)
- [ ] Mobile menu overlay (Motion)
- [ ] Cart drawer (Motion)
- [ ] Quick view modal (Motion)
- [ ] Product gallery (CSS scroll-snap)
- [ ] Page transitions (Motion layout)
- [ ] Button press/tap feedback (CSS)
- [ ] Add-to-cart feedback (Motion + GSAP)
- [ ] Reduced motion media query implemented globally
- [ ] All animations respect `prefers-reduced-motion`
- [ ] Focus management on all overlays
- [ ] Interruption handling tested (route change, rapid clicks)
- [ ] Performance profiled (no layout shift, 60fps)