#!/usr/bin/env node
/**
 * Copies curated photos from media-src/ into src/assets/ (downscaled to max 2400 px, mozjpeg)
 * and writes src/data/gallery.json from the visual catalog (media-src/site/_catalog.json).
 *
 * The catalog was produced by reviewing every photo of the old site (quality 1–5, category, alt text).
 * Photos are excluded when they are weak (quality ≤ 2), duplicated, or show third-party branding.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'media-src/site/_catalog.json'), 'utf8'));

const EXCLUDE = new Set([
  'p02', // bedroom with bare mattress – looks unfinished
  'p13', 'p55', 'p68', // car dealership with visible brand
  'p15', // police station
  'p21', // near-duplicate of p20
  'p28', // duplicate of p27
  'p33', 'p42', 'p57', 'p62', 'p63', 'p67', // weak framing / not card-worthy
  'p59', // byte-identical to p58
]);
// Optional per-photo title used in the gallery lightbox (only where the subject is certain).
const TITLES = {
  p19: 'Marina Osobowice, Wrocław', p20: 'Marina Osobowice, Wrocław', p22: 'Marina Osobowice, Wrocław',
  p23: 'Marina Osobowice, Wrocław', p24: 'Marina Osobowice, Wrocław', p25: 'Marina Osobowice, Wrocław',
  p26: 'Marina Osobowice, Wrocław', p27: 'Marina Osobowice, Wrocław', p29: 'Marina Osobowice, Wrocław',
  p69: 'Ruiny pałacu w Smolcu',
};
const CAT_DIR = {
  'uslugowe-publiczne': 'uslugowe',
  'mieszkaniowe': 'mieszkaniowe',
  'zabytkowe': 'zabytkowe',
  'sportowe-rekreacyjne': 'sportowe',
  'inne': 'uslugowe',
};

const outBase = path.join(ROOT, 'src/assets/gallery');
const items = [];
for (const p of catalog) {
  if (p.quality <= 2 || EXCLUDE.has(p.id)) continue;
  const cat = CAT_DIR[p.category];
  const dir = path.join(outBase, cat);
  fs.mkdirSync(dir, { recursive: true });
  const file = `${p.id}.jpg`;
  const dest = path.join(dir, file);
  if (!fs.existsSync(dest)) {
    await sharp(path.join(ROOT, 'media-src/site', p.file))
      .rotate()
      .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(dest);
  }
  const m = await sharp(dest).metadata();
  items.push({
    id: p.id,
    src: `${cat}/${file}`,
    category: cat,
    quality: p.quality,
    hero: !!p.hero_candidate,
    card: !!p.card_candidate,
    alt: p.alt_pl,
    title: TITLES[p.id] ?? null,
    orientation: m.width >= m.height ? 'landscape' : 'portrait',
    subject: p.subject,
  });
}
items.sort((a, b) => b.quality - a.quality || a.id.localeCompare(b.id));
fs.mkdirSync(path.join(ROOT, 'src/data'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'src/data/gallery.json'), JSON.stringify(items, null, 2));
console.log('gallery items:', items.length, Object.entries(items.reduce((a, i) => ((a[i.category] = (a[i.category] || 0) + 1), a), {})));

// Instagram photos
const igDir = path.join(ROOT, 'src/assets/instagram');
fs.mkdirSync(igDir, { recursive: true });
const IG = {
  'rafal-andrzejczak.jpg': 'founder-DIonDCiKCPc.jpg',
  'garaz-1.jpg': 'garage-1.jpg', 'garaz-2.jpg': 'garage-2.jpg', 'garaz-3.jpg': 'garage-3.jpg',
  'garaz-4.jpg': 'garage-4.jpg', 'garaz-5.jpg': 'garage-5.jpg',
};
for (const [out, src] of Object.entries(IG)) {
  const dest = path.join(igDir, out);
  if (!fs.existsSync(dest)) await sharp(path.join(ROOT, 'media-src/instagram', src)).jpeg({ quality: 88, mozjpeg: true }).toFile(dest);
}
console.log('instagram photos:', Object.keys(IG).length);
