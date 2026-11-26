// Slice a tall full-page screenshot into viewable chunks: node scripts/slice.mjs <png> <chunkHeight> <outWidth>
import sharp from 'sharp';
const [file, ch = '2600', ow = '900'] = process.argv.slice(2);
const m = await sharp(file).metadata();
const H = Number(ch);
let i = 0;
for (let y = 0; y < m.height; y += H) {
  const h = Math.min(H, m.height - y);
  const out = file.replace(/\.png$/, `-part${++i}.jpg`);
  await sharp(file).extract({ left: 0, top: y, width: m.width, height: h }).resize({ width: Number(ow) }).jpeg({ quality: 70 }).toFile(out);
  console.log(out);
}
