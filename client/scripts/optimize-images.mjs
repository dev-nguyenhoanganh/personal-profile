// Converts full-size photos in ./raw-photos into web-sized WebP files in ./public/images.
// EXIF metadata (including GPS) is stripped. Existing files are kept. Run: npm run images
import sharp from 'sharp';
import { access, mkdir } from 'node:fs/promises';

const exists = (f) =>
  access(f).then(
    () => true,
    () => false,
  );

const jobs = [
  // name, widths, optional square crop for the avatar
  { name: 'summit', widths: [960, 1600, 2400] },
  { name: 'avatar', widths: [480], square: { top: 0.385, size: 0.48, cx: 0.52 } },
  { name: 'hakone', widths: [400, 960, 1800] },
  { name: 'edo-tokyo', widths: [400, 800, 1400] },
  { name: 'tateyama-friend', widths: [400, 960, 1800] },
  { name: 'tateyama-climb', widths: [800, 1400] },
  // gallery
  { name: 'tateyama-sunset', widths: [400, 960, 2000] },
  { name: 'kurobe-lake', widths: [400, 960, 2000] },
  { name: 'autumn-maple', widths: [400, 960, 2000] },
  { name: 'tateyama-stars', widths: [400, 960, 2000] },
  { name: 'tateyama-headlamps', widths: [400, 800, 1400] },
  { name: 'hakone-station', widths: [400, 960, 2000] },
  { name: 'tokyo-tower-dusk', widths: [400, 720, 1440] },
  { name: 'tokyo-tower-city', widths: [400, 720, 1440] },
  { name: 'tokyo-tower-bokeh', widths: [400, 960, 2000] },
  { name: 'shinjuku', widths: [400, 800, 1600] },
  // footer illustration: a cut-out PNG, so it keeps its transparency
  { name: 'sakura-reader', widths: [480, 880, 1320], ext: 'png', alpha: true },
];

await mkdir('public/images', { recursive: true });

for (const job of jobs) {
  const src = `raw-photos/${job.name}.${job.ext ?? 'jpg'}`;
  let base = sharp(src).rotate();
  if (job.square) {
    const { width, height } = await sharp(src).metadata();
    const size = Math.round(width * job.square.size);
    const left = Math.round(width * job.square.cx - size / 2);
    const top = Math.round(height * job.square.top);
    base = base.extract({ left, top, width: size, height: size });
  }
  const buf = await base.toBuffer();
  for (const w of job.widths) {
    const out = `public/images/${job.name}-${w}.webp`;
    if (await exists(out)) continue; // keep what's already there; delete a file to re-encode it
    await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp(job.alpha ? { quality: 82, alphaQuality: 90 } : { quality: 78 }).toFile(out);
    console.log('wrote', out);
  }
}
