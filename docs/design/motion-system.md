# Motion System

**Version:** D02 provisional
**Status:** Not owner-approved

---

## 1. Motion Philosophy

Motion serves three purposes in this system:
1. **Clarity** - Guide user attention and indicate system state
2. **Delight** - Subtle enhancements, not decoration
3. **Navigation** - Help users understand spatial relationships

**Principles:**
- Motion must never be required to complete a task
- Always provide a reduced-motion alternative
- Keep performance impact minimal
- Respect user preferences

---

## 2. Duration Scale

| Purpose | Duration | Use Cases |
|---|---|---|
| **Instant** | 0ms | Focus states, immediate feedback |
| **Fast** | 180ms | Button states, toggle switches |
| **Base** | 420ms | Modal open/close, panel transitions |
| **Editorial** | 600ms | Section reveals, content transitions |
| **Hero** | 900ms | Homepage hero, major visual reveals |
| **Cinematic** | 1400ms | Opening page choreography |

---

## 3. Easing Functions

### Standard (Entrance)
```
cubic-bezier(0, 0, 0.2, 1)
```
Use for: Modals, drawers, content appearing

### Inward (Exit)
```
cubic-bezier(0.4, 0, 1, 1)
```
Use for: Content disappearing, overlay closing

### In-Out (Smooth)
```
cubic-bezier(0.65, 0, 0.35, 1)
```
Use for: Tab transitions, page changes

### Bounce (Decorative)
```
cubic-bezier(0.34, 1.56, 0.64, 1)
```
Use for: Non-critical decorative effects only

---

## 4. Animation Taxonomy

### A. Opening Choreography

**Brand Reveal**
- Trigger: Page load
- Animated elements: Brand wordmark, hero headline
- Starting state: Opacity 0, translateY(20px)
- Ending state: Opacity 1, translateY(0)
- Duration: 900ms
- Easing: ease-out
- Stagger: Line-based (110ms)

**Image Mask Expansion**
- Trigger: After brand reveal
- Animated elements: Product image container
- Starting state: clip-path polygon(50% 50%, 50% 50%)
- Ending state: clip-path polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)
- Duration: 600ms
- Easing: ease-out

**CTA Emphasis**
- Trigger: Last animation completes
- Animated elements: Primary CTA button
- Starting state: scale(0.9), opacity 0
- Ending state: scale(1), opacity 1
- Duration: 180ms
- Easing: cubic-bezier(0.34, 1.56, 0.64, 1)

### B. Scroll-Driven Storytelling

**Product Composition Progression**
- Trigger: Section enters viewport
- Animated elements: Product image, product metadata
- Starting state: Opacity 0, translateY(20px)
- Ending state: Opacity 1, translateY(0)
- Duration: 420ms
- Easing: ease-out

**Layered Movement**
- Trigger: Scroll position
- Animated elements: Background elements (parallax)
- Behavior: Subtle translateZ(-20px) for depth illusion
- Performance: Use transform3d for hardware acceleration

### C. Product Showcase

**Selection Transitions**
- Trigger: User selects different product
- Animated elements: Main image, product info, background
- Starting state: Current state opacity 1
- Ending state: New state opacity 1
- Pattern: Cross-fade with scale(0.95) → scale(1)

**Product-Specific Color Changes**
- Trigger: Product change
- Animated elements: Accent elements
- Starting state: Current accent
- Ending state: New accent
- Duration: 180ms
- Easing: ease-out

### D. Shopping Interactions

**Product Quick View**
- Trigger: Click quick-view button
- Animated elements: Modal backdrop, content
- Starting state: Opacity 0, scale(0.95)
- Ending state: Opacity 1, scale(1)
- Duration: 240ms
- Easing: ease-out

**Cart Drawer**
- Trigger: Click cart icon
- Animated elements: Drawer panel
- Starting state: translateX(100%)
- Ending state: translateX(0)
- Duration: 240ms
- Easing: ease-out

**Add-to-Cart Feedback**
- Trigger: Click add-to-cart
- Animated elements: Cart icon, toast notification
- Duration: 180ms (icon), 300ms (toast)
- Pattern: Brief bounce on icon, fade-in toast

**Accordion Transitions**
- Trigger: Click header
- Animated elements: Content panel
- Starting state: max-height 0, opacity 0
- Ending state: max-height [content], opacity 1
- Duration: 300ms
- Easing: ease-out

### E. Navigation

**Menu Reveal**
- Trigger: Click hamburger
- Animated elements: Menu items, backdrop
- Duration: 240ms
- Stagger: 60ms

---

## 5. Reduced Motion Implementation

### CSS Media Query
```css
@media (prefers-reduced-motion: reduce) {
  /* Remove all non-essential animations */
  .animate-on-load {
    animation: none;
    opacity: 1;
    transform: none;
  }
  
  .transition {
    transition: none;
  }
  
  .pinned-section {
    position: relative;
    transform: none;
  }
}
```

### JavaScript Detection
```javascript
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (prefersReducedMotion) {
  // Disable ScrollTrigger pins
  // Enable static fallbacks
}
```

---

## 6. Performance Guidelines

### Hardware Acceleration
```css
.transform-element {
  will-change: transform;
  transform: translateZ(0); /* Create new stacking context */
}
```

### Avoid
- Animating layout properties (width, height, margin, padding)
- Box-shadow animations on many elements
- Large transforms on scroll handlers
- Forced synchronous layouts

### Optimize
- Use `transform` and `opacity` only
- Debounce scroll handlers
- Use `requestIdleCallback` for non-critical animations
- Animate in batches

---

## 7. GSAP Configuration (Production)

```javascript
// Motion presets
const motionPresets = {
  ui: { duration: 0.18, ease: 'power2.out' },
  modal: { duration: 0.24, ease: 'power2.out' },
  editorial: { duration: 0.6, ease: 'power2.out' },
  hero: { duration: 0.9, ease: 'power2.out' }
};

// Reduced motion check
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.globalTimeline.timeScale(0);
}
```

---

## 8. Motion State Examples

### Loading State

```css
@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-spinner {
  animation: spin 1s linear infinite;
}
```

### Success State

```css
@keyframes successCheck {
  0% { transform: scale(0); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.success-check {
  animation: successCheck 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

### Button Press

```css
@keyframes press {
  0% { transform: scale(1); }
  50% { transform: scale(0.95); }
  100% { transform: scale(1); }
}

.btn:active {
  animation: press 0.18s ease-out;
}
```

---

## 9. Motion Checklist

Before implementing any animation:

- [ ] Is the motion essential or decorative?
- [ ] Does it respect `prefers-reduced-motion`?
- [ ] Is it hardware-accelerated?
- [ ] Does it have a proper end state?
- [ ] Is the timing appropriate for the interaction?
- [ ] Have I tested on mobile?

---

## 10. D02 Prototype Implementation

For the standalone prototypes:

```css
/* Use CSS transitions for simple interactions */
.product-card {
  transition: border-color 180ms ease-out, transform 180ms ease-out;
}

.product-card:hover {
  transform: translateY(-2px);
}

/* Use keyframes for entrance animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-on-load {
  animation: fadeInUp 600ms ease-out;
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  .animate-on-load,
  .product-card {
    animation: none;
    transition: none;
  }
}
```