import { test, expect } from '@playwright/test';

/**
 * Regression test: the homepage hero, unified collection cards, and footer
 * must be visually rendered (computed opacity > 0.5 and non-zero bounding boxes).
 */
test('hero heading, CTA, product collection and footer are visually rendered', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1400);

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
      /shop the collection/i.test(b.textContent ?? ''),
    );
    const productCards = Array.from(
      document.querySelectorAll('#product-carousel [data-product-card]'),
    );
    const visibleProducts = productCards.filter((card) => {
      const r = card.getBoundingClientRect();
      return r.height > 0 && getComputedStyle(card).visibility !== 'hidden';
    }).length;
    const footer = document.querySelector('footer');

    return {
      headingFound: !!heroHeading,
      headingVisible: rectVisible(heroHeading ?? null),
      ctaFound: !!cta,
      ctaVisible: rectVisible(cta ?? null),
      productCount: productCards.length,
      visibleProducts,
      footerFound: !!footer,
      footerVisible: rectVisible(footer),
    };
  });

  expect(state.headingFound, 'hero heading missing from DOM').toBe(true);
  expect(state.headingVisible, 'hero heading invisible (opacity/visibility/size)').toBe(true);
  expect(state.ctaFound, 'hero CTA missing from DOM').toBe(true);
  expect(state.ctaVisible, 'hero CTA invisible (opacity/visibility/size)').toBe(true);
  expect(state.productCount, 'collection carousel should list all five products').toBe(5);
  expect(state.visibleProducts, 'collection carousel cards invisible').toBe(5);
  expect(state.footerFound, 'footer missing from DOM').toBe(true);
  expect(state.footerVisible, 'footer invisible').toBe(true);
});

test('hero heading is inside the initial viewport (desktop)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1400);

  await expect(page.locator('h1', { hasText: 'Care' })).toBeInViewport();
  await expect(page.getByRole('link', { name: /Shop the Collection/ })).toBeInViewport();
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
