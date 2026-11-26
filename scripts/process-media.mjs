#!/usr/bin/env node
/**
 * Media pipeline for the R2R site.
 *
 * Sources (not committed, see media-src/README.md):
 *   media-src/site/        – files downloaded from the old WordPress site (photos, logo, 2019 film)
 *   media-src/instagram/   – reels and photos downloaded from @r2r_projekt
 *
 * Outputs (committed):
 *   public/media/video/    – compressed, muted H.264 MP4 loops + posters
 *   src/assets/gallery/    – photos copied for astro:assets optimisation
 *   src/assets/instagram/  – Instagram photos
 *
 * Usage: npm run media            (skips outputs that already exist)
 *        npm run media -- --force (rebuild everything)
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import ffmpegPath from 'ffmpeg-static';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const SRC_SITE = path.join(ROOT, 'media-src/site');
const SRC_IG = path.join(ROOT, 'media-src/instagram');
const OUT_VIDEO = path.join(ROOT, 'public/media/video');
const FORCE = process.argv.includes('--force');

fs.mkdirSync(OUT_VIDEO, { recursive: true });

function ff(args, label) {
  const r = spawnSync(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: ['ignore', 'inherit', 'inherit'] });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${label}`);
}
const exists = (p) => !FORCE && fs.existsSync(p);
const kb = (p) => `${Math.round(fs.statSync(p).size / 1024)} kB`;

// Common H.264 settings: muted, web-optimised (moov atom first), broad compatibility.
const H264 = (crf) => ['-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-movflags', '+faststart'];
// Subtle grade so bright 2019 footage sits well on the dark, gold-accented site.
const GRADE = 'eq=saturation=0.82:contrast=1.04:brightness=-0.02';

async function poster(video, out, width, at = 0.3) {
  const tmp = out + '.tmp.png';
  // Seek with the trim filter (not -ss) so the frame is exactly at `at`.
  ff(['-i', video, '-vf', `trim=start=${at},setpts=PTS-STARTPTS`, '-frames:v', '1', tmp], 'poster ' + out);
  await sharp(tmp).resize({ width }).jpeg({ quality: 78, mozjpeg: true }).toFile(out);
  fs.rmSync(tmp);
}

/* ------------------------------------------------------------------ */
/* 1. Hero film – curated calm shots from the company film (2019)      */
/* ------------------------------------------------------------------ */
const FILM = path.join(SRC_SITE, '2019_07_BUDOWNICTWO-w.8-krotka-v2.mp4');
// Exact shot boundaries were measured with ffmpeg scene detection + frame sampling.
// (The aerial palace shot at ~13 s is under 1 s long, so it is skipped.)
const HERO_SEGMENTS = [
  [44.7, 6.0], // golden-hour multi-family housing (shot runs 44.64–50.76)
  [50.9, 2.1], // aerial of a single-family estate (50.84–53.04)
  [32.5, 1.7], // aerial of a school with sports fields (32.46–34.24)
  [17.2, 2.4], // modern school building, street level (17.1–19.7)
];
// Footage is slowed down slightly for a calmer, more premium feel.
const SLOW = 1.3;
const XF = 0.5; // crossfade seconds

// Segments are cut with the trim filter on a single decoded input. (Input-side -ss on this file
// leaked a few frames from before the cut point – an interior shot – into the start of each segment.)
const cut = (ss, t) => `trim=start=${ss}:duration=${t},setpts=(PTS-STARTPTS)*${SLOW}`;

function buildMontage(segments, out, width, crf) {
  const split = `[0:v]split=${segments.length}${segments.map((_, i) => `[s${i}]`).join('')}`;
  const parts = segments.map(([ss, t], i) => `[s${i}]${cut(ss, t)},scale=${width}:-2,setsar=1,fps=25,${GRADE},format=yuv420p[v${i}]`);
  let chain = '';
  let prev = 'v0';
  let offset = 0;
  segments.forEach(([, d], i) => {
    const t = d * SLOW;
    if (i === 0) { offset = t - XF; return; }
    const outLabel = i === segments.length - 1 ? 'vout' : `x${i}`;
    chain += `;[${prev}][v${i}]xfade=transition=fade:duration=${XF}:offset=${offset.toFixed(2)}[${outLabel}]`;
    prev = outLabel;
    offset += t - XF;
  });
  const filter = [split, ...parts].join(';') + chain;
  ff(['-i', FILM, '-filter_complex', filter, '-map', segments.length > 1 ? '[vout]' : '[v0]', ...H264(crf), out], out);
}

for (const [w, crf, name] of [[1920, 31, 'hero-1080.mp4'], [1280, 29, 'hero-720.mp4']]) {
  const out = path.join(OUT_VIDEO, name);
  if (!exists(out)) { buildMontage(HERO_SEGMENTS, out, w, crf); console.log('✓', name, kb(out)); }
}
if (!exists(path.join(OUT_VIDEO, 'hero.jpg'))) await poster(path.join(OUT_VIDEO, 'hero-1080.mp4'), path.join(OUT_VIDEO, 'hero.jpg'), 1920);

// Short ambient loops for sub-page headers (single shot each).
const AMBIENT = {
  'bg-estate': [50.9, 2.1],      // aerial of a housing estate
  'bg-school': [32.5, 1.7],      // aerial of a school + sports fields under clouds
  'bg-golden': [44.7, 6.0],      // multi-family housing at golden hour
  'bg-street': [17.2, 2.4],      // modern school building, calm street shot
};
for (const [name, [ss, t]] of Object.entries(AMBIENT)) {
  const out = path.join(OUT_VIDEO, `${name}.mp4`);
  if (exists(out)) continue;
  ff(['-i', FILM, '-vf', `${cut(ss, t)},scale=1280:-2,fps=25,${GRADE}`, ...H264(28), out], out);
  await poster(out, path.join(OUT_VIDEO, `${name}.jpg`), 1280);
  console.log('✓', name, kb(out));
}

/* ------------------------------------------------------------------ */
/* 2. Instagram reels – muted web versions + matching posters          */
/*    (audio removed on purpose: IG music is licensed for IG only)     */
/* ------------------------------------------------------------------ */
// slug -> [source file, start, duration|null]
// Poster frame (seconds) where the default 1.2 s lands on a transition, flare or an off-topic shot.
// The card preview loop starts at the same moment so the poster and the first video frame match.
const POSTER_AT = { dominikanie: 0.3, 'lukasiewicz-port': 20, 'hala-kobierzyce': 15.2, 'zus-pretficza': 12.5 };
const PREVIEW_SECONDS = 6;
const REELS = {
  'dominikanie': ['reel-dominikanie-DDMzD5CsZZZ.mp4', 0, null],
  'palac-woskowice': ['reel-palace-DVi4D_YjNzM.mp4', 0, null],
  'woskowice-sklepienie': ['reel-woskowice-sklepienie-DN3J_WM2Gmp.mp4', 0, null],
  'awf-witelona': ['reel-awf-DG53767MY2p.mp4', 0, null],
  'zus-pretficza': ['reel-zus-DI4Fk2VKr6B.mp4', 0, null],
  'ue-wroclaw': ['reel-ue-wroclaw-DPqSFOSDP2F.mp4', 0, null],
  'lukasiewicz-port': ['reel-lukasiewicz-DSLSLc7jJ9a.mp4', 0, null],
  'hala-kobierzyce': ['reel-kobierzyce-DRpbKdkjLZw.mp4', 0, null],
  'garaz-premium': ['reel-garage-DaYE8eQKbum.mp4', 0, null],
  'laki-kwietne': ['reel-meadow-DXRv62aDHlM.mp4', 0, 16],
};
for (const [slug, [file, ss, t]] of Object.entries(REELS)) {
  const src = path.join(SRC_IG, file);
  const out = path.join(OUT_VIDEO, `reel-${slug}.mp4`);
  if (!exists(out)) {
    const trim = t ? ['-t', String(t)] : [];
    ff(['-ss', String(ss), ...trim, '-i', src, '-vf', "scale='min(540,iw)':-2", ...H264(29), out], out);
    console.log('✓ reel', slug, kb(out));
  }
  const at = POSTER_AT[slug] ?? 1.2;
  const p = path.join(OUT_VIDEO, `reel-${slug}.jpg`);
  if (!exists(p)) await poster(out, p, 540, at);
  // Light 6 s preview for cards (autoplays in view); the full reel plays only in the modal.
  const prev = path.join(OUT_VIDEO, `reel-${slug}-preview.mp4`);
  if (!exists(prev)) {
    const start = Math.max(0, at - 0.3);
    ff(['-i', out, '-vf', `trim=start=${start}:duration=${PREVIEW_SECONDS},setpts=PTS-STARTPTS,scale=360:-2`, ...H264(30), prev], prev);
    console.log('✓ preview', slug, kb(prev));
  }
}

// Mobile hero: the vertical palace reel (720x1280), first 16 s.
{
  const out = path.join(OUT_VIDEO, 'hero-mobile.mp4');
  if (!exists(out)) {
    ff(['-t', '16', '-i', path.join(SRC_IG, 'reel-palace-DVi4D_YjNzM.mp4'), '-vf', `scale=720:-2,${GRADE}`, ...H264(30), out], out);
    console.log('✓ hero-mobile', kb(out));
  }
  const p = path.join(OUT_VIDEO, 'hero-mobile.jpg');
  if (!exists(p)) await poster(out, p, 720);
}
// Posters for the background loops / hero, regenerated independently if missing.
if (!exists(path.join(OUT_VIDEO, 'hero.jpg'))) await poster(path.join(OUT_VIDEO, 'hero-1080.mp4'), path.join(OUT_VIDEO, 'hero.jpg'), 1920);

console.log('Done.');
