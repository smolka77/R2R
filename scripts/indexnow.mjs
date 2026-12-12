#!/usr/bin/env node
/**
 * Sends every URL from dist/sitemap.xml to IndexNow (Bing, Yandex, Seznam, Naver…) so changed pages
 * are re-crawled within hours instead of weeks. The key file public/<key>.txt must be live on the site.
 *   npm run build && node scripts/indexnow.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'r2r.com.pl';
const keyFile = fs.readdirSync('public').find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('IndexNow key file (public/<32 hex>.txt) not found');
const key = keyFile.replace('.txt', '');
const sitemap = fs.readFileSync(path.resolve('dist/sitemap.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList }),
});
console.log(`IndexNow: ${urlList.length} URL → HTTP ${res.status}`);
if (res.status >= 400) process.exitCode = 1;
