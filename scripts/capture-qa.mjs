// Run: node scripts/capture-qa.mjs
// Requires dev server running on 127.0.0.1:3019
import { chromium, devices } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SCREENSHOT_DIR = path.join(__dirname, '../review/unified-storefront');
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const BASE = 'http://127.0.0.1:3019';

function save(dir, name) {
  return path.join(SCREENSHOT_DIR, name);
}

async function shoot(page, url, name, opts = {}) {
  console.log(`  → ${name}`);
  await page.goto(BASE + url, { waitUntil: 'networkidle', timeout: 20000 });
  await page.waitForTimeout(opts.wait ?? 1800);
  await page.screenshot({ path: save(SCREENSHOT_DIR, name), fullPage: opts.full ?? false });
}

async function main() {
  const browser = await chromium.launch();

  // ── Desktop ──────────────────────────────────────────────────────────────
  console.log('\nDesktop (1440×900)');
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await shoot(page, '/', 'desktop-homepage-full.png', { full: true, wait: 2500 });
    await shoot(page, '/', 'desktop-hero.png', { wait: 2500 });
    await shoot(page, '/shop', 'desktop-shop.png', { full: true });
    await shoot(page, '/product/daisy-organic-anti-pimple-cream', 'desktop-product-p001.png', { full: true });
    await shoot(page, '/cart', 'desktop-cart-empty.png', { full: true });
    await shoot(page, '/checkout', 'desktop-checkout.png', { full: true });
    await shoot(page, '/confirmation?order=DEMO-DESKTOP', 'desktop-confirmation.png', { full: true, wait: 2200 });
    await shoot(page, '/nonexistent', 'desktop-404.png', { full: true });
    await shoot(page, '/shop?category=face-treatment', 'desktop-shop-face.png', { full: true });
    await ctx.close();
  }

  // ── Mobile ─────────────────────────────────────────────────────────────
  console.log('\nMobile (390×844)');
  {
    const iphone = devices['iPhone 12'];
    const ctx = await browser.newContext({ viewport: iphone.viewport, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    await shoot(page, '/', 'mobile-homepage-full.png', { full: true, wait: 2500 });
    await shoot(page, '/', 'mobile-hero.png', { wait: 2500 });
    await shoot(page, '/shop', 'mobile-shop.png', { full: true });
    await shoot(page, '/product/daisy-organic-anti-pimple-cream', 'mobile-product-p001.png', { full: true });
    await shoot(page, '/cart', 'mobile-cart-empty.png', { full: true });
    await shoot(page, '/checkout', 'mobile-checkout.png', { full: true });
    await shoot(page, '/confirmation?order=DEMO-MOBILE', 'mobile-confirmation.png', { full: true, wait: 2200 });
    await ctx.close();
  }

  await browser.close();
  console.log(`\nDone. Screenshots saved to ${SCREENSHOT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
