#!/usr/bin/env node
/**
 * SEO audit of the built site (dist/):
 *  - title (≤ 60 chars, unique), meta description (110–160 chars, unique)
 *  - exactly one <h1>, canonical, og:title/description/image, twitter tags
 *  - JSON-LD parses and its @types are listed
 *  - every indexable page is in sitemap.xml
 *   npm run build && node scripts/seo-audit.mjs [--verbose]
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const verbose = process.argv.includes('--verbose');
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p);
  else if (e.name.endsWith('.html')) files.push(p);
});
walk(DIST);

const urlOf = (f) => '/' + path.relative(DIST, f).split(path.sep).join('/').replace(/index\.html$/, '');
const text = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const meta = (h, attr, name) => (h.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`)) || [])[1];
const sitemap = fs.existsSync(path.join(DIST, 'sitemap.xml')) ? fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8') : '';

const problems = [];
const titles = new Map();
const descs = new Map();
for (const f of files.sort()) {
  const h = fs.readFileSync(f, 'utf8');
  const url = urlOf(f);
  if (/http-equiv="refresh"/.test(h)) continue;
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(h);
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] ?? '';
  const desc = meta(h, 'name', 'description') ?? '';
  const h1s = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => text(m[1]));
  const h2s = [...h.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => text(m[1]));
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => {
    try {
      const j = JSON.parse(m[1]);
      const nodes = (Array.isArray(j) ? j : [j]).flatMap((x) => x['@graph'] ?? [x]);
      const types = nodes.map((x) => x['@type']).flat();
      return types.join('+');
    } catch {
      problems.push(`${url}: invalid JSON-LD`);
      return 'INVALID';
    }
  });

  if (title.length > 60) problems.push(`${url}: title ${title.length} chars (>60): ${title}`);
  if (!noindex && (desc.length < 110 || desc.length > 160)) problems.push(`${url}: description ${desc.length} chars (want 110–160)`);
  if (h1s.length !== 1) problems.push(`${url}: ${h1s.length} <h1>`);
  if (!/<link rel="canonical" href="https:\/\/r2r\.com\.pl\//.test(h)) problems.push(`${url}: missing canonical`);
  for (const [a, n] of [['property', 'og:title'], ['property', 'og:description'], ['property', 'og:image'], ['name', 'twitter:card'], ['name', 'twitter:image']]) {
    if (!meta(h, a, n)) problems.push(`${url}: missing ${n}`);
  }
  if (!noindex) {
    titles.set(title, [...(titles.get(title) ?? []), url]);
    descs.set(desc, [...(descs.get(desc) ?? []), url]);
    if (sitemap && !sitemap.includes(`<loc>https://r2r.com.pl${url}</loc>`)) problems.push(`${url}: not in sitemap.xml`);
  }
  console.log(`\n${url}${noindex ? '  (noindex)' : ''}\n  T(${title.length}) ${title}\n  D(${desc.length}) ${desc}\n  H1  ${h1s.join(' | ')}\n  LD  ${ld.join(', ') || '—'}`);
  if (verbose) console.log(`  H2  ${h2s.join(' | ')}`);
}
for (const [t, urls] of titles) if (urls.length > 1) problems.push(`duplicate title on ${urls.join(', ')}: ${t}`);
for (const [d, urls] of descs) if (urls.length > 1) problems.push(`duplicate description on ${urls.join(', ')}`);

console.log(problems.length ? `\n${problems.length} problem(s):\n- ${problems.join('\n- ')}` : '\nNo SEO problems found.');
if (problems.length) process.exitCode = 1;
