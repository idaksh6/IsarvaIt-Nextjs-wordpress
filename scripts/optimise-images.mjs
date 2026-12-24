/**
 * Optimize heavy referenced PNG/JPEG images in public/ in-place using sharp.
 *
 * Usage:
 *   node scripts/optimise-images.mjs             # Optimize referenced >200 KB images
 *   node scripts/optimise-images.mjs --dry-run   # Report without writing files
 *   node scripts/optimise-images.mjs --all       # Include unreferenced images in public/
 */

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const DRY_RUN = process.argv.includes('--dry-run');
const INCLUDE_ALL = process.argv.includes('--all');
const MIN_BYTES = 200 * 1024;
const CONCURRENCY = 4;

const root = process.cwd();
const publicDir = path.join(root, 'public');
const srcDir = path.join(root, 'src');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const srcTexts = INCLUDE_ALL
  ? []
  : walk(srcDir)
      .filter((f) => /\.(js|jsx|ts|tsx|css|mjs)$/.test(f))
      .map((f) => fs.readFileSync(f, 'utf8'));

const candidates = walk(publicDir)
  .filter((f) => /\.(png|jpe?g)$/i.test(f))
  .map((full) => {
    const size = fs.statSync(full).size;
    const rel = '/' + path.relative(publicDir, full).split(path.sep).join('/');
    return { full, rel, size };
  })
  .filter((item) => item.size > MIN_BYTES)
  .filter((item) => {
    if (INCLUDE_ALL) return true;
    const encoded = encodeURI(item.rel);
    return srcTexts.some((t) => t.includes(item.rel) || t.includes(encoded));
  });

let totalBefore = 0;
let totalAfter = 0;
let optimizedCount = 0;
let skippedCount = 0;
const stillLarge = [];

async function processOne(item) {
  const input = fs.readFileSync(item.full);
  const isLogo = /logo/i.test(item.rel);
  const isOg = /(^|\/)(og|isarva-og)|og-image|social/i.test(item.rel);
  const maxWidth = isLogo ? 600 : isOg ? 1200 : 1600;

  let pipeline = sharp(input).resize({
    width: maxWidth,
    withoutEnlargement: true,
  });

  if (/\.png$/i.test(item.full)) {
    pipeline = pipeline.png({
      compressionLevel: 9,
      palette: true,
      quality: 80,
      effort: 7,
    });
  } else {
    pipeline = pipeline.jpeg({
      mozjpeg: true,
      quality: 78,
    });
  }

  const output = await pipeline.toBuffer();
  totalBefore += input.length;

  // Keep original if optimization didn't save at least 5%
  if (output.length >= input.length * 0.95) {
    totalAfter += input.length;
    skippedCount++;
    if (input.length > MIN_BYTES) {
      stillLarge.push({ rel: item.rel, kb: Math.round(input.length / 1024) });
    }
    return;
  }

  if (!DRY_RUN) {
    fs.writeFileSync(item.full, output);
  }

  totalAfter += output.length;
  optimizedCount++;

  if (output.length > MIN_BYTES) {
    stillLarge.push({ rel: item.rel, kb: Math.round(output.length / 1024) });
  }
}

let index = 0;
async function worker() {
  while (index < candidates.length) {
    const current = candidates[index++];
    try {
      await processOne(current);
    } catch (err) {
      console.error(`FAIL ${current.rel}: ${err.message}`);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

const beforeMB = (totalBefore / 1024 / 1024).toFixed(2);
const afterMB = (totalAfter / 1024 / 1024).toFixed(2);
const savedMB = ((totalBefore - totalAfter) / 1024 / 1024).toFixed(2);
const pct = totalBefore ? Math.round((1 - totalAfter / totalBefore) * 100) : 0;

console.log(`${DRY_RUN ? '[DRY RUN] ' : ''}Candidates: ${candidates.length}`);
console.log(`Optimized: ${optimizedCount} | Skipped (<5% gain): ${skippedCount}`);
console.log(`Size: ${beforeMB} MB -> ${afterMB} MB (saved ${savedMB} MB, ${pct}%)`);
console.log(`Still >200 KB: ${stillLarge.length}`);
if (stillLarge.length > 0) {
  stillLarge.sort((a, b) => b.kb - a.kb);
  console.log('Top 20 still >200 KB:');
  for (const s of stillLarge.slice(0, 20)) {
    console.log(`  ${s.kb} KB  ${s.rel}`);
  }
}
