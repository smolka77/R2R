#!/usr/bin/env node
/**
 * Checks the built site (dist/) for broken internal links, missing #anchors, missing assets
 * and basic SEO/a11y hygiene (one h1, title, description, img alt).
 *   npm run build && node scripts/check-links.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const pages = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p);
  else if (e.name.endsWith('.html')) pages.push(p);
});
walk(DIST);

const urlOf = (file) => '/' + path.relative(DIST, file).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '/');
const ids = new Map();
const html = new Map();
for (const f of pages) {
  const h = fs.readFileSync(f, 'utf8');
  html.set(urlOf(f), h);
  ids.set(urlOf(f), new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

const problems = [];
const resolveFile = (u) => {
  const clean = decodeURI(u.split('#')[0].split('?')[0]);
  const p = path.join(DIST, clean);
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return true;
  if (fs.existsSync(path.join(p, 'index.html'))) return true;
  return false;
};
for (const [url, h] of html) {
  const isRedirect = /http-equiv="refresh"/.test(h);
  if (!isRedirect) {
    const h1 = (h.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) problems.push(`${url}: ${h1} <h1> elements`);
    if (!/<title>[^<]{10,}<\/title>/.test(h)) problems.push(`${url}: missing/short <title>`);
    if (!/<meta name="description" content="[^"]{50,}"/.test(h)) problems.push(`${url}: missing/short meta description`);
    for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\salt(=|\s|>|\/)/.test(m[0])) problems.push(`${url}: <img> without alt: ${m[0].slice(0, 90)}`);
  }
  for (const m of h.matchAll(/\s(?:href|src|poster|data-src(?:-hd|-mobile)?)="([^"]+)"/g)) {
    const ref = m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(ref) || ref.startsWith('//')) continue;
    if (ref.startsWith('#')) {
      if (ref.length > 1 && !ids.get(url).has(ref.slice(1))) problems.push(`${url}: missing anchor ${ref}`);
      continue;
    }
    const abs = ref.startsWith('/') ? ref : new URL(ref, 'http://x' + url).pathname;
    const [p, hash] = abs.split('#');
    if (!resolveFile(p)) { problems.push(`${url}: broken link ${ref}`); continue; }
    if (hash) {
      const target = p.endsWith('/') ? p : p + '/';
      const set = ids.get(target);
      if (set && !set.has(hash)) problems.push(`${url}: missing anchor ${ref}`);
    }
  }
}
console.log(`Checked ${pages.length} HTML files.`);
if (problems.length) { console.log(problems.join('\n')); process.exitCode = 1; } else console.log('No problems found.');
