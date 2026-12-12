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
/* 1. Company film (2019) – ambient loops for sub-page headers          */
/* ------------------------------------------------------------------ */
const FILM = path.join(SRC_SITE, '2019_07_BUDOWNICTWO-w.8-krotka-v2.mp4');
// Shot boundaries were measured with ffmpeg scene detection + frame sampling.
// Footage is slowed down slightly for a calmer, more premium feel.
const SLOW = 1.3;

// Segments are cut with the trim filter on a single decoded input. (Input-side -ss on this file
// leaked a few frames from before the cut point – an interior shot – into the start of each segment.)
const cut = (ss, t) => `trim=start=${ss}:duration=${t},setpts=(PTS-STARTPTS)*${SLOW}`;

/* Hero (2026): the company's drone film, delivered in two cuts of the same footage –
 * landscape 1280×720 (desktop) and portrait 720×1280 (phones). Encoded for quality, not size:
 * x264 slow, low CRF, aq-mode 3 (no banding in the sky gradients), no grade (the film is already
 * colour-graded). The landscape cut also gets a 1080p version (Lanczos upscale + light sharpening),
 * which looks crisper on large / HiDPI screens than the browser's own upscale.
 * The loop is seamless: the last LOOP_XF seconds cross-fade into the opening seconds. */
const HERO_LANDSCAPE = path.join(SRC_SITE, 'hero-film-poziom.mp4');
const HERO_PORTRAIT = path.join(SRC_SITE, 'hero-film-pion.mp4');
// The film opens with a fast fly-in and a whip-pan; the loop starts after it, on the calm street shot.
const LOOP_START = 1.25;
const LOOP_XF = 0.35; // short: a longer fade would reach back into the whip-pan; the loop then starts on the sharpest frame (~1.6 s)
const HQ = (crf) => ['-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-x264-params', 'aq-mode=3',
  '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-movflags', '+faststart'];

function probeDuration(file) {
  const r = spawnSync(ffmpegPath, ['-hide_banner', '-i', file], { encoding: 'utf8' });
  const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(r.stderr);
  if (!m) throw new Error('duration: ' + file);
  return +m[1] * 3600 + +m[2] * 60 + +m[3];
}

function buildLoop(src, out, scale, crf) {
  const d = probeDuration(src) - 0.1; // drop the last (often duplicated) frame
  const filter = [
    `[0:v]${scale},setsar=1,format=yuv420p,split[a][b]`,
    `[a]trim=start=${LOOP_START + LOOP_XF}:end=${d.toFixed(2)},setpts=PTS-STARTPTS,fps=30[body]`,
    `[b]trim=start=${LOOP_START}:end=${LOOP_START + LOOP_XF},setpts=PTS-STARTPTS,fps=30[head]`,
    `[body][head]xfade=transition=fade:duration=${LOOP_XF}:offset=${(d - LOOP_START - 2 * LOOP_XF).toFixed(2)}[vout]`,
  ].join(';');
  ff(['-i', src, '-filter_complex', filter, '-map', '[vout]', ...HQ(crf), out], out);
}

async function heroPoster(video, out, width) {
  const tmp = out + '.tmp.png';
  ff(['-i', video, '-frames:v', '1', tmp], 'poster ' + out); // frame 0 = where the loop starts
  await sharp(tmp).resize({ width }).jpeg({ quality: 84, mozjpeg: true }).toFile(out);
  fs.rmSync(tmp);
}

for (const [name, src, scale, crf] of [
  ['hero-dron-1080.mp4', HERO_LANDSCAPE, 'scale=1920:1080:flags=lanczos,unsharp=5:5:0.3', 23],
  ['hero-dron-720.mp4', HERO_LANDSCAPE, 'scale=1280:720:flags=lanczos', 21],
  ['hero-dron-mobile.mp4', HERO_PORTRAIT, 'scale=720:1280:flags=lanczos', 21],
]) {
  const out = path.join(OUT_VIDEO, name);
  if (!exists(out)) { buildLoop(src, out, scale, crf); console.log('✓', name, kb(out)); }
}
if (!exists(path.join(OUT_VIDEO, 'hero-dron.jpg'))) await heroPoster(path.join(OUT_VIDEO, 'hero-dron-1080.mp4'), path.join(OUT_VIDEO, 'hero-dron.jpg'), 1920);
if (!exists(path.join(OUT_VIDEO, 'hero-dron-mobile.jpg'))) await heroPoster(path.join(OUT_VIDEO, 'hero-dron-mobile.mp4'), path.join(OUT_VIDEO, 'hero-dron-mobile.jpg'), 720);

/**
 * Offer page header: the part of the 2026 drone film where the building fills the frame
 * (approach to the kindergarten facade and the flight along its wall). The loop starts in the
 * middle of that shot (START, sharp frame with the building on the right, clear of the text),
 * plays to END, cross-fades into FROM and runs on to START again – so the only cut is the fade.
 */
const OFFER = { from: 1.2, start: 4.0, end: 9.4, xf: 0.5 };
function buildRotatedLoop(src, out, scale, crf) {
  const { from, start, end, xf } = OFFER;
  const filter = [
    `[0:v]${scale},setsar=1,format=yuv420p,split[a][b]`,
    `[a]trim=start=${start}:end=${end},setpts=PTS-STARTPTS,fps=30[body]`,
    `[b]trim=start=${from}:end=${start},setpts=PTS-STARTPTS,fps=30[tail]`,
    `[body][tail]xfade=transition=fade:duration=${xf}:offset=${(end - start - xf).toFixed(2)}[vout]`,
  ].join(';');
  ff(['-i', src, '-filter_complex', filter, '-map', '[vout]', ...HQ(crf), out], out);
}
for (const [name, scale, crf] of [
  ['bg-oferta-1080.mp4', 'scale=1920:1080:flags=lanczos,unsharp=5:5:0.3', 23],
  ['bg-oferta.mp4', 'scale=1280:720:flags=lanczos', 22],
]) {
  const out = path.join(OUT_VIDEO, name);
  if (!exists(out)) { buildRotatedLoop(HERO_LANDSCAPE, out, scale, crf); console.log('✓', name, kb(out)); }
}
if (!exists(path.join(OUT_VIDEO, 'bg-oferta.jpg'))) await heroPoster(path.join(OUT_VIDEO, 'bg-oferta-1080.mp4'), path.join(OUT_VIDEO, 'bg-oferta.jpg'), 1920);

// Short ambient loops for sub-page headers (single shot each).
const AMBIENT = {
  'bg-estate': [50.9, 2.1],      // aerial of a housing estate
  'bg-school': [32.5, 1.7],      // aerial of a school + sports fields (CTA band, stats on /o-nas/)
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

console.log('Done.');
