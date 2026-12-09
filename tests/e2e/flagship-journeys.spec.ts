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

    // Scroll once to trigger all scroll animations and lazy images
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

  test('interactive product exhibition switches studies by click and keyboard', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.locator('#product-discovery').scrollIntoViewIfNeeded();

    const p001Tab = page.locator('#discovery-tab-P001');
    const p003Tab = page.locator('#discovery-tab-P003');

    await expect(p001Tab).toHaveAttribute('aria-selected', 'true');
    await p003Tab.click();
    await expect(p003Tab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#discovery-panel h3')).toContainText('Anti Acne Cream / Gel');

    // Keyboard arrow navigation
    await p003Tab.press('ArrowDown');
    await expect(page.locator('#discovery-tab-P004')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#discovery-panel h3')).toContainText('Spot Reducer Face Lotion');
  });

  test('complete shopping journey preserves cart across navigation and completes demo checkout', async ({ page }) => {
    await page.goto('/shop');
    await page.waitForLoadState('networkidle');

    // Filter by Face Care and verify
    await page.getByRole('button', { name: 'Face Care' }).click();
    await expect(page.locator('[data-product-card]')).toHaveCount(4);

    // Add first product to bag
    await page.locator('[data-product-card="P001"] button:has-text("Add")').click();
    await expect(page.locator('.bag-count')).toHaveText('1');

    // Navigate to PDP & verify gallery plates + tabs + cart persistence across reload
    await page.goto('/product/daisy-organic-anti-pimple-cream');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('.bag-count')).toHaveText('1');

    // Switch gallery plate to Pack Form Cutout + verify Ingredients & Lightbox
    await page.locator('.gallery-thumb').nth(1).click();
    await expect(page.locator('.gallery-label')).toContainText('02 · Pack Form');

    await page.getByRole('button', { name: /Open fullscreen product gallery/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('dialog')).toContainText('03 · Texture Zoom');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    await page.getByRole('tab', { name: 'Ingredients' }).click();
    await expect(page.getByText('clary sage')).toBeVisible();

    // Proceed to Checkout and complete simulated order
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
        (img) => getComputedStyle(img).display !== 'none'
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

  test('product carousel, lookbook hotspots, wishlist, compare, search, mega-menu, and recently viewed work cleanly', async ({ page, isMobile }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Carousel navigation
    const nextBtn = page.locator('#product-carousel button[aria-label="Next products"]');
    await nextBtn.click();
    await page.locator('.carousel-track').focus();
    await page.keyboard.press('ArrowLeft');

    // Shop-the-Look hotspot selection
    await page.locator('#lookbook button[aria-label*="Spot Reducer"]').click();
    await expect(page.locator('#lookbook-card')).toContainText('Spot Reducer Face Lotion');

    // Mega menu on desktop
    if (!isMobile) {
      const shopTrigger = page.locator('button.primary-nav__mega-trigger');
      await shopTrigger.click();
      await expect(page.locator('#desktop-mega-menu')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#desktop-mega-menu')).toBeHidden();
    }

    // Visual search overlay
    await page.getByRole('button', { name: /Search products/i }).click();
    await expect(page.locator('.search-panel')).toBeVisible();
    await page.getByPlaceholder(/Search creams/i).fill('shampoo');
    await expect(page.locator('.search-results')).toContainText('Hair Fall Resistance Shampoo');
    await page.keyboard.press('Escape');
    await expect(page.locator('.search-panel')).toBeHidden();

    // Wishlist & Comparison from Shop
    await page.goto('/shop');
    await page.waitForLoadState('networkidle');
    await page.locator('[data-product-card="P001"] button[aria-label*="wishlist" i]').click();
    await page.locator('[data-product-card="P001"] button[aria-label*="Compare" i]').click();
    await page.locator('[data-product-card="P003"] button[aria-label*="Compare" i]').click();

    await page.getByRole('button', { name: /Open wishlist, 1 saved/i }).click();
    await expect(page.getByRole('dialog', { name: /Your Wishlist/i })).toContainText('Anti Pimple Cream');
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: /^Compare$/i }).click();
    await expect(page.getByRole('dialog')).toContainText('Conflict: Cream vs Gel');
    await page.keyboard.press('Escape');

    // Verify Recently Viewed populates after visiting a PDP
    await page.goto('/product/daisy-organic-anti-pimple-cream');
    await page.waitForLoadState('networkidle');
    await page.goto('/shop');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#recently-viewed-heading')).toBeVisible();
  });
});
