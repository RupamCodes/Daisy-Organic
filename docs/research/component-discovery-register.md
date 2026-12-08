# Component Discovery Register

**Date:** 2026-12-08
**Purpose:** Record component candidates discovered during mandatory UI resource research

---

## 1. Register Structure

Each entry documents:
- **Component Name:** The specific component type
- **Source URL:** Where discovered
- **Intended Daisy Usage:** How it will be applied
- **Adaptation Requirements:** What needs to change
- **Licensing Status:** Usage permissions
- **Dependencies:** Required libraries
- **Accessibility Concerns:** Known issues
- **Performance Implications:** Bundle/rendering impact

---

## 2. Product Discovery Components

### Carousel / Product Showcase

| Field | Details |
|---|---|
| **Source URL** | https://bencho.dev/blocks/carousel |
| **Intended Daisy Usage** | Homepage hero product showcase; PDP gallery navigation |
| **Adaptation Requirements** | Replace GSAP with CSS scroll-snap; adapt to white tube product aesthetics; add product-specific accent coloring |
| **Licensing Status** | MIT license - free for commercial use |
| **Dependencies** | React (for production); vanilla CSS for prototype |
| **Accessibility Concerns** | Ensure keyboard navigation; visible focus indicators; proper alt text |
| **Performance Implications** | Lightweight when using CSS scroll-snap; image lazy-loading required |

### Product Card

| Field | Details |
|---|---|
| **Source URL** | https://boardui.com/ (product card patterns); https://affectui.com/ |
| **Intended Daisy Usage** | Product grid in homepage; shop catalogue; related products in PDP |
| **Adaptation Requirements** | Remove shadow-heavy styling; use editorial grid; integrate product-specific accent colors |
| **Licensing Status** | BoardUI: Free; AffectUI: MIT - both free for commercial use |
| **Dependencies** | None (pure CSS/HTML for prototype) |
| **Accessibility Concerns** | Ensure color contrast with accent colors; clear focus states |
| **Performance Implications** | Very lightweight; CSS-only implementation |

### Image Mask / Reveal

| Field | Details |
|---|---|
| **Source URL** | https://transitions.dev/ (mask patterns); https://www.studiofreight.com/ (inspiration) |
| **Intended Daisy Usage** | Homepage opening hero transition; product pack reveal |
| **Adaptation Requirements** | CSS clip-path for masks; GSAP for expansion animation; ensure static quality without animation |
| **Licensing Status** | Transitions.dev: Free for commercial use |
| **Dependencies** | GSAP for production; CSS for prototype |
| **Accessibility Concerns** | Content must be immediately visible; reduced motion maintains reveal |
| **Performance Implications** | Hardware accelerated; minimal paint thrashing |

---

## 3. Navigation Components

### Mega Menu / Category Navigation

| Field | Details |
|---|---|
| **Source URL** | https://boardui.com/ (navigation patterns); https://www.glossier.com/ (inspiration) |
| **Intended Daisy Usage** | Desktop header navigation; product category browsing |
| **Adaptation Requirements** | Simplify for 5-product range; avoid complex dropdowns; use clean typography |
| **Licensing Status** | BoardUI free for commercial use |
| **Dependencies** | None |
| **Accessibility Concerns** | Keyboard focus navigation; ARIA labels; mobile menu toggle |
| **Performance Implications** | Minimal; CSS-only implementation possible |

### Mobile Navigation

| Field | Details |
|---|---|
| **Source URL** | https://originkit.dev/ (mobile nav); https://www.aesop.com/ (inspiration) |
| **Intended Daisy Usage** | Mobile viewport navigation; hambuerger menu overlay |
| **Adaptation Requirements** | Clean, minimalist style; editorial typography; accent color for active states |
| **Licensing Status** | Reference only - implement natively |
| **Dependencies** | CSS for styling; small JS for toggle |
| **Accessibility Concerns** | Focus trap in overlay; ESC to close; skip link support |
| **Performance Implications** | Very lightweight; SVG icons |

---

## 4. Commerce Components

### Cart Drawer

| Field | Details |
|---|---|
| **Source URL** | https://boardui.com/ (drawer patterns); https://www.glossier.com/ |
| **Intended Daisy Usage** | Quick access to cart; secondary action from any page |
| **Adaptation Requirements** | Porcelain background; editorial ink text; clear subtotal; CTAs with accent colors |
| **Licensing Status** | Reference implementation |
| **Dependencies** | None |
| **Accessibility Concerns** | Focus trap; ESC to close; aria-live for updates |
| **Performance Implications** | Transform-based animation; no layout reflows |

### Add to Cart Feedback

| Field | Details |
|---|---|
| **Source URL** | https://beui.dev/ (notification patterns); https://bencho.dev/blocks/toast |
| **Intended Daisy Usage** | After clicking Add to Cart; persistent in cart header |
| **Adaptation Requirements** | Subtle animation; accent color for success state; persistent cart icon indicator |
| **Licensing Status** | BEUI/Toast free for commercial use |
| **Dependencies** | React transition group or CSS |
| **Accessibility Concerns** | aria-live announcement; keyboard dismissible |
| **Performance Implications** | CSS animation; minimal DOM impact |

### Quantity Selector

| Field | Details |
|---|---|
| **Source URL** | Custom implementation (standard pattern) |
| **Intended Daisy Usage** | PDP quantity selection; cart page |
| **Adaptation Requirements** | Clean, minimal styling; large touch targets; show min/max (MOQ) |
| **Licensing Status** | N/A - standard pattern |
| **Dependencies** | None |
| **Accessibility Concerns** | Increment/decrement buttons; type-ahead for large quantities |
| **Performance Implications** | Minimal; pure button controls |

---

## 5. Interactive Components

### Product Quick View

| Field | Details |
|---|---|
| **Source URL** | https://boardui.com/ (modal patterns); https://affectui.com/ |
| **Intended Daisy Usage** | From product grid; overlay with gallery and add-to-cart |
| **Adaptation Requirements** | Large, focused view; clean close button; product-specific colors |
| **Licensing Status** | Reference implementation |
| **Dependencies** | React portal; CSS |
| **Accessibility Concerns** | Focus trap; ESC close; aria-labelledby; proper roles |
| **Performance Implications** | Preload images; lazy-load off-screen content |

### Animated Tabs

| Field | Details |
|---|---|
| **Source URL** | https://bencho.dev/blocks/tab-bar |
| **Intended Daisy Usage** | Product detail sections: Description, Ingredients, Usage |
| **Adaptation Requirements** | Editorial typography; accent underline; smooth transition |
| **Licensing Status** | MIT license - free for commercial use |
| **Dependencies** | React state; CSS |
| **Accessibility Concerns** | Role="tablist"; keyboard arrow navigation; focus indicators |
| **Performance Implications** | Panel content hidden until active; minimal re-render |

### Accordion

| Field | Details |
|---|---|
| **Source URL** | https://bencho.dev/blocks/faq-accordion |
| **Intended Daisy Usage** | Product details, FAQs, Care information |
| **Adaptation Requirements** | Clean editorial style; show/hide indication; smooth animation |
| **Licensing Status** | MIT license - free for commercial use |
| **Dependencies** | React state; CSS animation |
| **Accessibility Concerns** | button elements; aria-expanded; aria-controls |
| **Performance Implications** | Collapse content with max-height transition |

---

## 6. Motion & Animation Components

### Opening Page Choreography

| Field | Details |
|---|---|
| **Source URL** | https://www.niccolomiranda.com/; https://www.studiofreight.com/ |
| **Intended Daisy Usage** | First visit; brand reveal; hero product entrance |
| **Adaptation Requirements** | CSS animations with JS enhancement; reduced motion fallback; 600-900ms timing |
| **Licensing Status** | Inspiration only |
| **Dependencies** | GSAP for production; CSS for prototype |
| **Accessibility Concerns** | Respect reduced motion; immediate content access |
| **Performance Implications** | Will-change for transforms; no forced synchronous layouts |

### Scroll-triggered Section

| Field | Details |
|---|---|
| **Source URL** | https://transitions.dev/ (scroll patterns); https://www.studiofreight.com/ |
| **Intended Daisy Usage** | Editorial sections; product discovery progression |
| **Adaptation Requirements** | CSS sticky + scroll-behavior; GSAP ScrollTrigger for production; progressive enhancement |
| **Licensing Status** | Reference only |
| **Dependencies** | GSAP ScrollTrigger |
| **Accessibility Concerns** | Content visible in normal flow; no scroll-jacking |
| **Performance Implications** | Intersection Observer; efficient scroll handling |

---

## 7. Form Components

### Contact / Wholesale Inquiry

| Field | Details |
|---|---|
| **Source URL** | https://beui.dev/ (form validation); https://affectui.com/ |
| **Intended Daisy Usage** | Wholesale inquiry form; contact page |
| **Adaptation Requirements** | Simple, clean fields; editorial typography; accent focus state |
| **Licensing Status** | Reference implementation |
| **Dependencies** | Zod for validation; simple React |
| **Accessibility Concerns** | Proper labels; error messaging; focus management |
| **Performance Implications** | Client-side validation only; no external APIs |

---

## 8. Component Adoption Decision Matrix

| Component | Adopt | Adapt | Implement Independently |
|---|---|---|---|
| Carousel | Adapt | ✓ | ✓ |
| Product Card | Implement Independently | ✓ | ✓ |
| Cart Drawer | Implement Independently | ✓ | ✓ |
| Image Mask | Adapt | ✓ | ✓ |
| Animated Tabs | Adapt | ✓ | ✓ |
| Accordion | Adapt | ✓ | ✓ |
| Quick View Modal | Adapt | ✓ | ✓ |
| Mobile Nav | Adapt | ✓ | ✓ |
| Mega Menu | Adapt | ✓ | ✓ |
| Quantity Selector | Implement Independently | ✓ | ✓ |
| Add to Cart Feedback | Adapt | ✓ | ✓ |
| Opening Choreography | Adapt | ✓ | ✓ |
| Scroll Section | Adapt | ✓ | ✓ |
| Form Validation | Adapt | ✓ | ✓ |
| Toast Notification | Adapt | ✓ | ✓ |

---

## 9. Licensing Summary

All inspected component libraries are either:
- **MIT License:** Free for commercial use
- **Reference Only:** Used for pattern study, not code reuse
- **Commercial Platforms:** Studied for interaction patterns

No library will be directly installed or imported into the production codebase. Components will be implemented independently with:
- Tailwind CSS for styling
- React for components
- GSAP for complex animations
- CSS for basic transitions

---

## 10. Implementation Notes for D02 Prototype

For the standalone HTML/CSS/JS visual prototypes:
- Use CSS Grid and Flexbox for layout
- Implement animations with CSS transitions
- Use minimal vanilla JavaScript for interactivity
- Preserve all visual qualities with static fallbacks
- Document reduced motion implementations
- Ensure all components work without JavaScript