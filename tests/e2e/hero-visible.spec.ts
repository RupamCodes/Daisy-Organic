import { test, expect } from '@playwright/test';

/**
 * Regression test: the homepage hero must be visually rendered, not merely
 * present in the DOM. The previous bug left every motion-wrapped block frozen
 * at opacity:0.001, so the heading/CTA/cards existed in the DOM but were
 * invisible. These assertions check computed opacity + visible bounding boxes.
 */
test('hero heading, CTA, product grid and footer are visually rendered', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  // Give any entrance animation a moment to settle.
  await page.waitForTimeout(1000);

  const state = await page.evaluate(() => {
    const rectVisible = (el: Element | null) => {
      if (!el) return false;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const effectiveOpacity = (() => {
        let o = 1;
        let p: Element | null = el;
        while (p) {
          o *= parseFloat(getComputedStyle(p).opacity);
          if (o <= 0) break;
          p = p.parentElement;
        }
        return o;
      })();
      return (
        r.width > 0 &&
        r.height > 0 &&
        effectiveOpacity > 0.5 &&
        cs.visibility !== 'hidden'
      );
    };

    const heroHeading = [...document.querySelectorAll('h1')].find((h) =>
      h.textContent?.trim().startsWith('Care'),
    );
    const cta = [...document.querySelectorAll('#hero-section button, #hero-section a')].find((b) =>
      /explore the five studies/i.test(b.textContent ?? ''),
    );
    // D02 homepage structure: the index section lists all five studies as rows.
    const productLinks = Array.from(
      document.querySelectorAll('#index a.index-row[href^="/product/"]'),
    );
    const visibleProducts = productLinks.filter((l) => {
      const r = l.getBoundingClientRect();
      return r.height > 0 && getComputedStyle(l).visibility !== 'hidden';
    }).length;
    const footer = document.querySelector('footer');

    return {
      headingFound: !!heroHeading,
      headingVisible: rectVisible(heroHeading ?? null),
      ctaFound: !!cta,
      ctaVisible: rectVisible(cta ?? null),
      productCount: productLinks.length,
      visibleProducts,
      footerFound: !!footer,
      footerVisible: rectVisible(footer),
    };
  });

  // Essential assertions — any of these failing means a blank/invisible page.
  expect(state.headingFound, 'hero heading missing from DOM').toBe(true);
  expect(state.headingVisible, 'hero heading invisible (opacity/visibility/size)').toBe(true);
  expect(state.ctaFound, 'hero CTA missing from DOM').toBe(true);
  expect(state.ctaVisible, 'hero CTA invisible (opacity/visibility/size)').toBe(true);
  expect(state.productCount, 'index should list all five studies').toBe(5);
  expect(state.visibleProducts, 'index rows invisible').toBe(5);
  expect(state.footerFound, 'footer missing from DOM').toBe(true);
  expect(state.footerVisible, 'footer invisible').toBe(true);
});

test('hero heading is inside the initial viewport (desktop)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);

  await expect(page.locator('h1', { hasText: 'Care' })).toBeInViewport();
  await expect(page.getByRole('link', { name: /Explore the five studies/ })).toBeInViewport();
});

test('reduced-motion still renders the hero visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(800);

  const state = await page.evaluate(() => {
    const h = [...document.querySelectorAll('h1')].find((x) =>
      x.textContent?.trim().startsWith('Care'),
    );
    if (!h) return { headingVisible: false };
    const cs = getComputedStyle(h);
    const r = h.getBoundingClientRect();
    return {
      headingVisible: parseFloat(cs.opacity) > 0.5 && cs.visibility !== 'hidden' && r.height > 0,
    };
  });
  expect(state.headingVisible, 'hero invisible under reduced motion').toBe(true);
});
