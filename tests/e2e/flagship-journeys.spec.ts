import { test, expect } from '@playwright/test';

test.describe('Flagship creative & commerce journeys', () => {
  test('renders real photography without broken images or horizontal overflow on homepage', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1300);

    const totalH = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= totalH; y += 650) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(100);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    const state = await page.evaluate(() => {
      const visibleImgs = Array.from(document.querySelectorAll('img')).filter((img) => {
        const cs = getComputedStyle(img);
        const r = img.getBoundingClientRect();
        return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0;
      });
      const broken = visibleImgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src);
      return {
        overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
        visibleImgCount: visibleImgs.length,
        broken,
      };
    });

    expect(errors, `console errors: ${errors.join('; ')}`).toHaveLength(0);
    expect(state.overflowX, 'horizontal overflow detected').toBe(false);
    expect(state.visibleImgCount).toBeGreaterThanOrEqual(8);
    expect(state.broken, `broken images: ${state.broken.join(', ')}`).toHaveLength(0);
  });

  test('homepage collection carousel filters smoothly and About page presents transparency records', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const carousel = page.locator('#product-carousel');
    await carousel.scrollIntoViewIfNeeded();
    await expect(carousel.locator('[data-product-card]')).toHaveCount(5);

    await carousel.getByRole('button', { name: 'Face Care' }).click();
    await expect(carousel.locator('[data-product-card]')).toHaveCount(4);

    await carousel.getByRole('button', { name: 'Hair Care' }).click();
    await expect(carousel.locator('[data-product-card]')).toHaveCount(1);

    await carousel.getByRole('button', { name: 'All', exact: true }).click();
    await expect(carousel.locator('[data-product-card]')).toHaveCount(5);

    await page.goto('/about');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#photography')).toContainText('P005');
    await page.getByRole('button', { name: /Open Wholesale Enquiry/i }).click();
    await expect(page.getByRole('dialog')).toContainText('Wholesale demonstration');
    await page.keyboard.press('Escape');
  });

  test('complete shopping journey preserves cart across navigation and completes demo checkout', async ({ page }) => {
    await page.goto('/shop');
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'Face Care' }).click();
    await expect(page.locator('[data-product-card]')).toHaveCount(4);

    await page.locator('[data-product-card="P001"] button:has-text("Add to Bag")').click();
    await expect(page.locator('.bag-count')).toHaveText('1');

    await page.goto('/product/daisy-organic-anti-pimple-cream');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('.bag-count')).toHaveText('1');

    await page.locator('[aria-label="Product gallery views"] button').nth(1).click();
    await expect(page.locator('.gallery-label')).toContainText('Texture (2/3)');

    await page.getByRole('button', { name: /Open fullscreen product gallery/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('dialog')).toContainText('Editorial (3/3)');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    await page.getByRole('tab', { name: 'Ingredients' }).click();
    await expect(page.getByText('clary sage')).toBeVisible();

    await page.goto('/checkout');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('.checkout-summary')).toContainText('Anti Pimple Cream');
    await page.getByRole('button', { name: 'Confirm demo order' }).click();

    await page.waitForURL(/\/confirmation\?order=DEMO-/);
    await expect(page.getByRole('heading', { name: /Order received/i })).toBeVisible();
  });

  test('shop sorting, quick-view, and external-network-blocked offline resilience with reduced motion', async ({ page }) => {
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (url.startsWith('http://127.0.0.1:') || url.startsWith('http://localhost:') || url.startsWith('data:') || url.startsWith('blob:')) {
        return route.continue();
      }
      return route.abort('blockedbyclient');
    });

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const heroState = await page.evaluate(async () => {
      await document.fonts.ready;
      const h1 = document.querySelector('#hero-section h1');
      const heroImgs = Array.from(document.querySelectorAll('#hero-section img')).filter(
        (img) => getComputedStyle(img).display !== 'none',
      ) as HTMLImageElement[];
      const heroImg = heroImgs[0] ?? null;
      const loadedFamilies = Array.from(document.fonts)
        .filter((f) => f.status === 'loaded')
        .map((f) => f.family);
      return {
        h1Opacity: h1 ? getComputedStyle(h1).opacity : null,
        heroComplete: Boolean(heroImg?.complete && heroImg.naturalWidth > 0),
        loadedFamiliesCount: loadedFamilies.length,
      };
    });

    expect(heroState.h1Opacity).toBe('1');
    expect(heroState.heroComplete).toBe(true);
    expect(heroState.loadedFamiliesCount).toBeGreaterThan(0);

    await page.goto('/shop');
    await page.waitForLoadState('networkidle');

    await page.locator('#shop-sort').selectOption('price-desc');
    const descFirst = await page.locator('[data-product-card]').first().getAttribute('data-product-card');
    await page.locator('#shop-sort').selectOption('price-asc');
    const ascFirst = await page.locator('[data-product-card]').first().getAttribute('data-product-card');
    expect(descFirst).not.toBe(ascFirst);

    await page.locator('[data-product-card]').first().getByRole('button', { name: /Quick view/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('product carousel, wishlist, compare, search, mega-menu, and recently viewed work cleanly', async ({ page, isMobile }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    if (!isMobile) {
      const nextBtn = page.locator('#product-carousel button[aria-label="Next products"]');
      await nextBtn.click();
      await page.locator('.carousel-track').focus();
      await page.keyboard.press('ArrowLeft');

      const shopTrigger = page.locator('button.primary-nav__mega-trigger');
      await shopTrigger.click();
      await expect(page.locator('#desktop-mega-menu')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#desktop-mega-menu')).toBeHidden();
    }

    await page.getByRole('button', { name: /Search products/i }).click();
    await expect(page.locator('.search-panel')).toBeVisible();
    await page.getByPlaceholder(/Search creams/i).fill('shampoo');
    await expect(page.locator('.search-results')).toContainText('Hair Fall Resistance Shampoo');
    await page.keyboard.press('Escape');
    await expect(page.locator('.search-panel')).toBeHidden();

    // Wishlist from Shop card
    await page.goto('/shop');
    await page.waitForLoadState('networkidle');
    await page.locator('[data-product-card="P001"] button[aria-label*="wishlist" i]').click();
    await page.getByRole('button', { name: /Open wishlist, 1 saved/i }).click();
    await expect(page.getByRole('dialog', { name: /Your Wishlist/i })).toContainText('Anti Pimple Cream');
    await page.keyboard.press('Escape');

    // Compare via PDP secondary action + verify conflict note & Recently Viewed
    await page.goto('/product/daisy-organic-anti-pimple-cream');
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: /Compare specifications/i }).click();

    await page.goto('/product/daisy-organic-anti-acne-cream');
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: /Compare specifications/i }).click();

    await page.getByRole('button', { name: /^Compare$/i }).click();
    await expect(page.getByRole('dialog')).toContainText('Conflict: Cream vs Gel');
    await page.keyboard.press('Escape');

    await page.goto('/shop');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#recently-viewed-heading')).toBeVisible();
  });
});
