import { chromium } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, process.env.CAPTURE_DIR ?? 'review/visual-restoration/final');
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });
const appURL = process.env.APP_URL ?? 'http://127.0.0.1:3019/';
const prototypeURL = new URL('../review/prototypes/d02/index.html', import.meta.url).href;
const sizes = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};
const diagnostics = {};

async function inspect(page, name) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1600);
  diagnostics[name] = await page.evaluate(() => {
    const hero = document.querySelector('#hero-section, .home-hero');
    const heading = document.querySelector('#hero-title');
    const header = document.querySelector('header');
    const cta = [...document.querySelectorAll('#hero-section a, #hero-section button, .home-hero__actions a')]
      .find((element) => /explore/i.test(element.textContent ?? ''));
    const rect = (element) => {
      if (!element) return null;
      const box = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        x: Math.round(box.x * 100) / 100,
        y: Math.round(box.y * 100) / 100,
        width: Math.round(box.width * 100) / 100,
        height: Math.round(box.height * 100) / 100,
        opacity: style.opacity,
        visibility: style.visibility,
      };
    };
    const headingStyle = heading ? getComputedStyle(heading) : null;
    return {
      viewport: { width: innerWidth, height: innerHeight },
      document: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight },
      header: rect(header),
      hero: rect(hero),
      heading: rect(heading),
      cta: rect(cta),
      headingFont: headingStyle?.fontFamily ?? null,
      headingFontWeight: headingStyle?.fontWeight ?? null,
      cormorantLoaded: document.fonts.check('300 80px "Cormorant Garamond"'),
      fonts: [...document.fonts].map((font) => ({ family: font.family, status: font.status })),
      sections: [...document.querySelectorAll('main > section')].map((section) => ({
        id: section.id,
        label: section.getAttribute('aria-label'),
        heading: section.querySelector('h1, h2')?.textContent?.replace(/\s+/g, ' ').trim(),
        ...rect(section),
      })),
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
    };
  });
}

async function captureSet(url, prefix) {
  const page = await browser.newPage({ deviceScaleFactor: 1, reducedMotion: 'no-preference' });
  const errors = [];
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });

  for (const [name, viewport] of Object.entries(sizes)) {
    await page.setViewportSize(viewport);
    await page.goto(url, { waitUntil: 'networkidle' });
    await inspect(page, `${prefix}-${name}`);
    diagnostics[`${prefix}-${name}`].errors = [...errors];
    await page.screenshot({ path: path.join(output, `${prefix}-${name}-${viewport.width}x${viewport.height}.png`) });
    await page.screenshot({ path: path.join(output, `${prefix}-${name}-full.png`), fullPage: true });
  }
  await page.close();
}

async function comparison(name) {
  const viewport = sizes[name];
  const left = await readFile(path.join(output, `d02-${name}-${viewport.width}x${viewport.height}.png`));
  const right = await readFile(path.join(output, `app-${name}-${viewport.width}x${viewport.height}.png`));
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const gap = 24;
  const labelHeight = 56;
  await page.setViewportSize({ width: viewport.width * 2 + gap * 3, height: viewport.height + labelHeight + gap * 2 });
  await page.setContent(`<!doctype html><html><body style="margin:0;background:#242126;color:#faf8f4;font:600 14px Arial,sans-serif"><div style="display:flex;gap:${gap}px;padding:${gap}px"><figure style="margin:0"><figcaption style="height:${labelHeight}px;display:flex;align-items:center">PRESERVED D02 · ${viewport.width} × ${viewport.height}</figcaption><img style="display:block;width:${viewport.width}px;height:${viewport.height}px;object-fit:cover" src="data:image/png;base64,${left.toString('base64')}"></figure><figure style="margin:0"><figcaption style="height:${labelHeight}px;display:flex;align-items:center">NEXT.JS APPLICATION · ${viewport.width} × ${viewport.height}</figcaption><img style="display:block;width:${viewport.width}px;height:${viewport.height}px;object-fit:cover" src="data:image/png;base64,${right.toString('base64')}"></figure></div></body></html>`);
  await page.screenshot({ path: path.join(output, `comparison-${name}.png`), fullPage: true });
  await page.close();
}

try {
  await captureSet(prototypeURL, 'd02');
  await captureSet(appURL, 'app');
  await comparison('desktop');
  await comparison('mobile');
  await writeFile(path.join(output, 'diagnostics.json'), `${JSON.stringify(diagnostics, null, 2)}\n`);
  console.log(JSON.stringify({ output, captures: Object.keys(diagnostics) }, null, 2));
} finally {
  await browser.close();
}
