// Builds the photo album: every raw-photos/album/<trip>--<slug>.jpg becomes two WebP files
// (a small one for the grid, a large one for the lightbox) in public/images/album, with
// EXIF/GPS stripped. It also writes src/content/album.data.json with each photo's size and
// average colour, used as a placeholder while the image lazy-loads.
// Run: npm run album
import sharp from 'sharp';
import { mkdir, readdir, writeFile } from 'node:fs/promises';

const SRC = 'raw-photos/album';
const OUT = 'public/images/album';
const SMALL = 640;
const LARGE = 1600;

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) => f.endsWith('.jpg')).sort();
const data = {};

for (const file of files) {
  const [trip, slug] = file.replace(/\.jpg$/, '').split('--');
  const buf = await sharp(`${SRC}/${file}`).rotate().toBuffer();
  const { width, height } = await sharp(buf).metadata();
  // average colour: shrink to a single pixel
  const px = await sharp(buf).resize(1, 1, { fit: 'fill' }).removeAlpha().raw().toBuffer();
  for (const [w, q] of [
    [SMALL, 72],
    [LARGE, 74],
  ]) {
    await sharp(buf).resize(w === LARGE ? { width: w, height: w, fit: 'inside', withoutEnlargement: true } : { width: w, withoutEnlargement: true }).webp({ quality: q }).toFile(`${OUT}/${slug}-${w}.webp`);
  }
  const hex = '#' + [px[0], px[1], px[2]].map((v) => v.toString(16).padStart(2, '0')).join('');
  data[slug] = { trip, aspect: +(width / height).toFixed(4), color: hex };
  console.log('album', trip, slug);
}

await writeFile('src/content/album.data.json', JSON.stringify(data, null, 2) + '\n');
console.log(`${files.length} photos`);
