#!/usr/bin/env node
/**
 * Social share images (Open Graph / Twitter, 1200×630) → public/og/<name>.jpg
 * Photo from the gallery, dark gradient on the left and the light-gold R2R logo.
 *   node scripts/build-og.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const OUT = path.join(ROOT, 'public/og');
fs.mkdirSync(OUT, { recursive: true });
const W = 1200, H = 630;
const gallery = (p) => path.join(ROOT, 'src/assets/gallery', p);

// Service photos – keep in sync with services[].photo in src/data/site.ts
const PAGES = {
  home: gallery('zabytkowe/p43.jpg'),
  oferta: gallery('sportowe/p61.jpg'),
  realizacje: gallery('sportowe/p27.jpg'),
  'warto-wiedziec': gallery('zabytkowe/p47.jpg'),
  kontakt: gallery('mieszkaniowe/p56.jpg'),
  'oferta-nadzor-inwestorski': gallery('mieszkaniowe/n01.jpg'),
  'oferta-inwestorstwo-zastepcze': gallery('uslugowe/p34.jpg'),
  'oferta-nadzor-konserwatorski': gallery('zabytkowe/p44.jpg'),
  'oferta-przeglady-okresowe': gallery('mieszkaniowe/p16.jpg'),
  'oferta-doradztwo-techniczne': gallery('mieszkaniowe/n02.jpg'),
};

const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="#0e0e11" stop-opacity="0.94"/>
    <stop offset="0.42" stop-color="#0e0e11" stop-opacity="0.72"/>
    <stop offset="1" stop-color="#0e0e11" stop-opacity="0.12"/>
  </linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect x="0" y="${H - 6}" width="${W}" height="6" fill="#d2ac6c"/>
</svg>`);
const logo = await sharp(path.join(ROOT, 'public/brand/r2r-logo-light.png')).resize({ height: 300 }).toBuffer();

for (const [name, src] of Object.entries(PAGES)) {
  const photo = await sharp(src).resize(W, H, { fit: 'cover', position: 'attention' }).modulate({ saturation: 0.85 }).toBuffer();
  await sharp(photo)
    .composite([{ input: shade }, { input: logo, left: 90, top: Math.round((H - 300) / 2) }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT, `${name}.jpg`));
  console.log('✓', name);
}

// About page: founder portrait on the right, logo on the left.
{
  const portrait = await sharp(path.join(ROOT, 'src/assets/instagram/rafal-andrzejczak.jpg'))
    .extract({ left: 0, top: 120, width: 1440, height: 1500 })
    .resize({ height: H })
    .toBuffer();
  const pm = await sharp(portrait).metadata();
  await sharp({ create: { width: W, height: H, channels: 3, background: '#000000' } })
    .composite([
      { input: portrait, left: W - pm.width - 40, top: 0 },
      { input: logo, left: 90, top: Math.round((H - 300) / 2) },
      { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="6"><rect width="100%" height="100%" fill="#d2ac6c"/></svg>`), left: 0, top: H - 6 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(OUT, 'o-nas.jpg'));
  console.log('✓ o-nas');
}

// Generic fallback (privacy policy, 404): the brand image.
fs.copyFileSync(path.join(ROOT, 'public/brand/og-default.jpg'), path.join(OUT, 'default.jpg'));
console.log('Done.');
