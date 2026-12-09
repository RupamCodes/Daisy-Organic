#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ORIGINALS_DIR = path.resolve(process.cwd(), 'public/assets/products/originals');
const PRODUCTS = ['p001', 'p002', 'p003', 'p004', 'p005'];
const EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp'];

function findOriginal(productId) {
  if (!fs.existsSync(ORIGINALS_DIR)) return null;
  const entries = fs.readdirSync(ORIGINALS_DIR);
  for (const entry of entries) {
    const lower = entry.toLowerCase();
    const ext = path.extname(lower);
    if (!EXTENSIONS.includes(ext)) continue;
    if (lower.startsWith(productId)) {
      return path.join(ORIGINALS_DIR, entry);
    }
  }
  return null;
}

function main() {
  if (!fs.existsSync(ORIGINALS_DIR)) {
    console.log('Originals directory not present: public/assets/products/originals/');
    console.log('Place owner-authorized files named p001.png .. p005.png (or .jpg/.webp) inside public/assets/products/originals/ and re-run this script.');
    process.exit(0);
  }

  let processedCount = 0;
  for (const id of PRODUCTS) {
    const src = findOriginal(id);
    if (!src) {
      console.log(`[PENDING] ${id.toUpperCase()}: No owner-supplied original found in originals/`);
      continue;
    }

    const outDir = path.resolve(process.cwd(), 'public/assets/products', id);
    fs.mkdirSync(outDir, { recursive: true });
    const py = `
from PIL import Image
im = Image.open(${JSON.stringify(src)}).convert("RGBA")
w, h = im.size
# Preserve original packaging proportions cleanly without distorting labels
bg = Image.new("RGBA", (960, 1200), (250, 248, 244, 0))
scale = min(840 / w, 1080 / h)
nw, nh = int(w * scale), int(h * scale)
resized = im.resize((nw, nh), Image.Resampling.LANCZOS)
bg.paste(resized, ((960 - nw) // 2, (1200 - nh) // 2), resized)
bg.save(${JSON.stringify(path.join(outDir, 'authorized-cutout.webp'))}, "WEBP", quality=92, method=6)
flat = Image.new("RGB", (960, 1200), (250, 248, 244))
flat.paste(resized, ((960 - nw) // 2, (1200 - nh) // 2), resized)
flat.save(${JSON.stringify(path.join(outDir, 'authorized-primary.webp'))}, "WEBP", quality=90, method=6)
flat.resize((360, 450), Image.Resampling.LANCZOS).save(${JSON.stringify(path.join(outDir, 'authorized-thumb.webp'))}, "WEBP", quality=88, method=6)
`;
    execFileSync('python3', ['-c', py], { stdio: 'inherit' });
    processedCount += 1;
    console.log(`[READY] ${id.toUpperCase()}: Prepared authorized-primary.webp, authorized-cutout.webp, authorized-thumb.webp from ${path.basename(src)}`);
  }

  console.log(`Done. Processed ${processedCount} of ${PRODUCTS.length} owner-supplied originals.`);
}

main();
