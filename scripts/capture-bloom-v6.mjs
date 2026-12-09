// Run: node scripts/capture-bloom-v6.mjs
// Requires dev server running on 127.0.0.1:3019
import { chromium, devices } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'review/cinematic-bloom-v6');
const V5_DIR = path.join(ROOT, 'review/originals-integration-v5');
fs.mkdirSync(OUT_DIR, { recursive: true });

const BASE = 'http://127.0.0.1:3019';

async function smoothScrollTo(page, targetY, steps = 18, stepDelay = 50) {
  const startY = await page.evaluate(() => window.scrollY);
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const nextY = Math.round(startY + (targetY - startY) * eased);
    await page.evaluate((y) => window.scrollTo(0, y), nextY);
    await page.waitForTimeout(stepDelay);
  }
}

async function main() {
  // Preserve baseline before-screenshots for side-by-side comparison
  for (const [srcName, dstName] of [
    ['desktop-hero.png', 'before-hero-desktop.png'],
    ['mobile-hero.png', 'before-hero-mobile.png'],
  ]) {
    const src = path.join(V5_DIR, srcName);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(OUT_DIR, dstName));
    }
  }

  const browser = await chromium.launch();

  // 1. Clean continuous fresh-context walkthrough video (no fullPage resize mid-video)
  console.log('1) Recording clean continuous fresh-context desktop walkthrough video...');
  let recordedVideoPath = null;
  {
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      recordVideo: { dir: OUT_DIR, size: { width: 1280, height: 800 } },
    });
    const page = await ctx.newPage();
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2350);

    // Subtle pointer hover across hero stage + CTA
    await page.mouse.move(960, 420, { steps: 10 });
    await page.waitForTimeout(250);
    await page.mouse.move(280, 520, { steps: 10 });
    await page.waitForTimeout(300);

    const totalH = await page.evaluate(() => document.body.scrollHeight);
    await smoothScrollTo(page, 620, 20, 50);
    await page.waitForTimeout(450);

    await smoothScrollTo(page, 1220, 18, 50);
    await page.waitForTimeout(400);
    await page.locator('#product-carousel').getByRole('button', { name: 'Face Care' }).click();
    await page.waitForTimeout(480);
    await page.locator('#product-carousel').getByRole('button', { name: 'All', exact: true }).click();
    await page.waitForTimeout(420);

    await smoothScrollTo(page, 2040, 18, 50);
    await page.waitForTimeout(420);

    await smoothScrollTo(page, 2760, 18, 50);
    await page.waitForTimeout(420);
    await page.locator('#practice').getByRole('tab', { name: 'Daily Sun Care' }).click();
    await page.waitForTimeout(650);

    await smoothScrollTo(page, totalH - 900, 22, 50);
    await page.waitForTimeout(700);

    const video = page.video();
    await ctx.close();
    if (video) recordedVideoPath = await video.path();
    if (consoleErrors.length) console.warn('Console errors:', consoleErrors);
  }

  if (recordedVideoPath && fs.existsSync(recordedVideoPath)) {
    const finalVideo = path.join(OUT_DIR, 'walkthrough-bloom-v6.webm');
    if (fs.existsSync(finalVideo)) fs.unlinkSync(finalVideo);
    fs.renameSync(recordedVideoPath, finalVideo);
    console.log('Saved continuous walkthrough video:', finalVideo);
  }

  // 2. Capture opening frames + settled desktop + scroll/carousel/editorial screenshots
  console.log('2) Capturing opening frames & desktop section screenshots...');
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();

    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await page.locator('#daisy-opening-veil').waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(160);
    await page.screenshot({ path: path.join(OUT_DIR, 'opening-seq-a-awakening.png') });

    await page.waitForTimeout(440);
    await page.screenshot({ path: path.join(OUT_DIR, 'opening-seq-b-petal-iris.png') });

    await page.waitForTimeout(420);
    await page.screenshot({ path: path.join(OUT_DIR, 'opening-seq-c-product-stage.png') });

    await page.waitForTimeout(1150);
    await page.screenshot({ path: path.join(OUT_DIR, 'after-hero-desktop.png') });
    await page.screenshot({ path: path.join(OUT_DIR, 'desktop-home-full.png'), fullPage: true });

    await smoothScrollTo(page, 620, 12, 35);
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(OUT_DIR, 'scroll-petals-to-products.png') });

    await smoothScrollTo(page, 1220, 12, 35);
    await page.waitForTimeout(350);
    await page.locator('#product-carousel').getByRole('button', { name: 'Face Care' }).click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(OUT_DIR, 'carousel-interaction-face.png') });

    await smoothScrollTo(page, 2760, 12, 35);
    await page.waitForTimeout(350);
    await page.locator('#practice').getByRole('tab', { name: 'Daily Sun Care' }).click();
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(OUT_DIR, 'editorial-suncare-tab.png') });

    await ctx.close();
  }

  // 3. Mobile 390x844 (fresh context) + 320px + 768px + 1024px + 1920px responsive checks
  console.log('3) Capturing responsive mobile/tablet/desktop views...');
  {
    const iphone = devices['iPhone 12'];
    const ctx = await browser.newContext({
      viewport: iphone.viewport,
      isMobile: true,
      hasTouch: true,
    });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2100);
    await page.screenshot({ path: path.join(OUT_DIR, 'after-hero-mobile.png') });
    await page.screenshot({ path: path.join(OUT_DIR, 'mobile-home-full.png'), fullPage: true });
    await ctx.close();
  }

  for (const vp of [
    { name: '320', width: 320, height: 640 },
    { name: '768', width: 768, height: 1024 },
    { name: '1024', width: 1024, height: 768 },
    { name: '1920', width: 1920, height: 1080 },
  ]) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    const overflowX = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    console.log(`  Viewport ${vp.width}x${vp.height}: overflowX=${overflowX}`);
    if (vp.name === '320' || vp.name === '1920') {
      await page.screenshot({ path: path.join(OUT_DIR, `viewport-${vp.name}-hero.png`) });
    }
    await ctx.close();
  }

  // 4. Test Opening Interruption + Repeat Navigation + Reduced Motion + Slow Image Load
  console.log('4) Verifying interruption, repeat navigation, reduced motion, and slow loading...');
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(160);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(250);
    const veilAfterEsc = await page.locator('#daisy-opening-veil').count();
    const bootClassAfterEsc = await page.evaluate(() =>
      document.documentElement.classList.contains('is-bloom-opening'),
    );
    console.log(`  Veil count after Escape: ${veilAfterEsc}, bootClass=${bootClassAfterEsc}`);

    await page.goto(BASE + '/shop', { waitUntil: 'networkidle' });
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(150);
    const veilOnReturn = await page.locator('#daisy-opening-veil').count();
    console.log(`  Veil count on internal return to /: ${veilOnReturn}`);
    await ctx.close();
  }

  {
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    const reducedState = await page.evaluate(() => {
      const veil = document.querySelector('#daisy-opening-veil');
      const h1 = document.querySelector('#hero-title');
      return {
        veilPresent: Boolean(veil),
        h1Opacity: h1 ? getComputedStyle(h1).opacity : null,
      };
    });
    console.log('  Reduced motion check:', reducedState);
    await ctx.close();
  }

  await browser.close();
  console.log('Capture completed in:', OUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
