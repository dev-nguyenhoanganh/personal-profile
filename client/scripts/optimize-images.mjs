// Converts full-size photos in ./raw-photos into web-sized WebP files in ./public/images.
// EXIF metadata (including GPS) is stripped. Run: npm run images
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const jobs = [
  // name, widths, optional square crop for the avatar
  { name: 'summit', widths: [960, 1600, 2400] },
  { name: 'avatar', widths: [480], square: { top: 0.385, size: 0.48, cx: 0.52 } },
  { name: 'hakone', widths: [960, 1800] },
  { name: 'edo-tokyo', widths: [800, 1400] },
  { name: 'tateyama-friend', widths: [960, 1800] },
  { name: 'tateyama-climb', widths: [800, 1400] },
  // gallery
  { name: 'tateyama-sunset', widths: [960, 2000] },
  { name: 'kurobe-lake', widths: [960, 2000] },
  { name: 'autumn-maple', widths: [960, 2000] },
  { name: 'tateyama-stars', widths: [960, 2000] },
  { name: 'tateyama-headlamps', widths: [800, 1400] },
  { name: 'hakone-station', widths: [960, 2000] },
  { name: 'tokyo-tower-dusk', widths: [720, 1440] },
  { name: 'tokyo-tower-city', widths: [720, 1440] },
  { name: 'tokyo-tower-day', widths: [720, 1440] },
  { name: 'tokyo-tower-bokeh', widths: [960, 2000] },
  { name: 'shinjuku', widths: [800, 1600] },
];

await mkdir('public/images', { recursive: true });

for (const job of jobs) {
  const src = `raw-photos/${job.name}.jpg`;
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
    await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
    console.log('wrote', out);
  }
}
