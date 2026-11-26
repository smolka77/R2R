#!/usr/bin/env node
/**
 * Builds web-ready logo files from the original R2R logo (media-src/site/2019_07_R2R-logo-gold.png).
 * The original bronze gradient is too dark on the site's near-black background, so the logo
 * shape (alpha mask) is re-filled with a lighter gold gradient for dark surfaces.
 *
 * Outputs → public/brand/
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const SRC = path.join(ROOT, 'media-src/site/2019_07_R2R-logo-gold.png');
const OUT = path.join(ROOT, 'public/brand');
fs.mkdirSync(OUT, { recursive: true });

const meta = await sharp(SRC).metadata();
const alpha = await sharp(SRC).extractChannel('alpha').raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = alpha.info;

// Find bounding boxes of the mark (symbol) and the wordmark (text) using alpha rows.
const rowHas = (y) => { for (let x = 0; x < W; x++) if (alpha.data[y * W + x] > 40) return true; return false; };
const colRange = (y0, y1) => { let a = W, b = 0; for (let y = y0; y <= y1; y++) for (let x = 0; x < W; x++) if (alpha.data[y * W + x] > 40) { if (x < a) a = x; if (x > b) b = x; } return [a, b]; };
const bands = []; let inBand = false, start = 0;
for (let y = 0; y < H; y++) { const h = rowHas(y); if (h && !inBand) { inBand = true; start = y; } if (!h && inBand) { inBand = false; bands.push([start, y - 1]); } }
// Merge bands separated by small gaps (letters inside the mark have tiny gaps).
const merged = [];
for (const b of bands) { const last = merged[merged.length - 1]; if (last && b[0] - last[1] < 40) last[1] = b[1]; else merged.push([...b]); }
// Expected: [mark], [BIURO OBSŁUGI], [INWESTYCJI]
const mark = merged[0];
const text = [merged[1][0], merged[merged.length - 1][1]];
const full = [mark[0], text[1]];
console.log('bands', merged);

function gradientSvg(w, h, stops) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
}
const LIGHT_GOLD = [[0, '#f1dcae'], [0.45, '#d2ac6c'], [1, '#a77a3e']];

async function make(name, [y0, y1], targetH, stops, pad = 0) {
  const [x0, x1] = colRange(y0, y1);
  const left = Math.max(0, x0 - pad), top = Math.max(0, y0 - pad);
  const w = Math.min(W - left, x1 - x0 + 1 + pad * 2), h = Math.min(H - top, y1 - y0 + 1 + pad * 2);
  const a = await sharp(SRC).extract({ left, top, width: w, height: h }).extractChannel('alpha').toBuffer();
  let img;
  if (stops) {
    const fill = await sharp(gradientSvg(w, h, stops)).removeAlpha().toBuffer();
    img = sharp(fill).joinChannel(a);
  } else {
    img = sharp(SRC).extract({ left, top, width: w, height: h });
  }
  const buf = await img.png().toBuffer();
  await sharp(buf).resize({ height: targetH }).png({ compressionLevel: 9 }).toFile(path.join(OUT, `${name}.png`));
  await sharp(buf).resize({ height: targetH }).webp({ quality: 92, alphaQuality: 100 }).toFile(path.join(OUT, `${name}.webp`));
  const m = await sharp(path.join(OUT, `${name}.png`)).metadata();
  console.log('✓', name, `${m.width}x${m.height}`);
  return { w: m.width, h: m.height };
}

await make('r2r-mark-light', mark, 240, LIGHT_GOLD);
await make('r2r-logo-light', full, 520, LIGHT_GOLD, 8);
await make('r2r-logo-bronze', full, 520, null, 8);
await make('r2r-mark-bronze', mark, 240, null);

// Favicons / app icons: light-gold mark centred on the site background colour.
const markBuf = await sharp(path.join(OUT, 'r2r-mark-light.png')).toBuffer();
for (const size of [32, 180, 192, 512]) {
  const inner = Math.round(size * 0.68);
  const m = await sharp(markBuf).resize({ width: inner, height: inner, fit: 'inside' }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#0f0f12' } })
    .composite([{ input: m, gravity: 'center' }])
    .png()
    .toFile(path.join(OUT, `icon-${size}.png`));
}
// Open Graph image (1200x630): logo lockup on dark background.
{
  const logo = await sharp(path.join(OUT, 'r2r-logo-light.png')).resize({ height: 360 }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#0f0f12' } })
    .composite([{ input: logo, gravity: 'center' }])
    .jpeg({ quality: 88 })
    .toFile(path.join(OUT, 'og-default.jpg'));
}
console.log('Done', meta.width, meta.height);
