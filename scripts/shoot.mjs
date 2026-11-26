#!/usr/bin/env node
/**
 * Headless screenshots for visual QA (uses the locally installed Microsoft Edge via playwright-core).
 *
 *   node scripts/shoot.mjs <outDir> <url> [url...] [--widths=1440,390] [--full] [--motion]
 *
 * Defaults: widths 1440 and 390, viewport-height screenshots of the top of the page plus a full-page
 * capture when --full is given. Reduced motion is emulated (posters instead of video, no reveal delay)
 * unless --motion is passed. Also reports horizontal overflow and console errors per page.
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const [outDir, ...urls] = args.filter((a) => !a.startsWith('--'));
if (!outDir || !urls.length) { console.error('usage: node scripts/shoot.mjs <outDir> <url...> [--widths=1440,390] [--full] [--motion]'); process.exit(1); }
const widths = String(flags.widths ?? '1440,390').split(',').map(Number);
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ channel: 'msedge', headless: true });
for (const url of urls) {
  for (const w of widths) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: w < 600 ? 844 : 900 },
      deviceScaleFactor: 1,
      reducedMotion: flags.motion ? 'no-preference' : 'reduce',
      isMobile: w < 600,
      hasTouch: w < 600,
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('requestfailed', (r) => errors.push(`FAILED ${r.url()} ${r.failure()?.errorText ?? ''}`));
    page.on('response', (r) => r.status() >= 400 && errors.push(`HTTP ${r.status()} ${r.url()}`));
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch((e) => errors.push('goto: ' + e.message));
    await page.waitForTimeout(600);
    const slug = (new URL(url).pathname.replace(/\/+/g, '-').replace(/^-|-$/g, '') || 'home') + `-${w}`;
    const overflow = await page.evaluate(() => {
      const docW = document.documentElement.clientWidth;
      const offenders = [];
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.right > docW + 1 && getComputedStyle(el).position !== 'fixed' && r.width > 0) {
          offenders.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} right=${Math.round(r.right)}`);
          if (offenders.length > 6) break;
        }
      }
      return { scrollW: document.documentElement.scrollWidth, docW, offenders };
    });
    await page.screenshot({ path: path.join(outDir, `${slug}.png`) });
    if (flags.full) {
      // Scroll through the page so lazy images load and reveal animations run, then capture.
      await page.evaluate(async () => {
        const step = window.innerHeight * 0.8;
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState('networkidle').catch(() => {});
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(outDir, `${slug}-full.png`), fullPage: true });
    }
    console.log(JSON.stringify({ url, width: w, file: `${slug}.png`, horizontalOverflow: overflow.scrollW > overflow.docW ? overflow : false, errors: errors.slice(0, 10) }));
    await ctx.close();
  }
}
await browser.close();
