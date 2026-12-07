// Builds the photo album: every raw-photos/album/<trip>--<slug>.jpg becomes four WebP files in
// public/images/album, with EXIF/GPS stripped:
//   <slug>-400.webp, <slug>-640.webp   grid thumbnails (by width, picked through srcset)
//   <slug>-1600.webp                   the photo viewer (long edge)
//   <slug>-2560.webp                   loaded only when the viewer is zoomed in (long edge)
// Files that already exist are kept, so adding a size doesn't re-encode (and re-commit) the rest.
// It also writes src/content/album.data.json with each photo's size and average colour, used
// as a placeholder while the image lazy-loads.
// Run: npm run album
import sharp from 'sharp';
import { access, mkdir, readdir, writeFile } from 'node:fs/promises';

const SRC = 'raw-photos/album';
const OUT = 'public/images/album';
const OUT_DIR = process.env.ALBUM_OUT ?? OUT; // lets the encode run write somewhere else
// [size, quality, fit]: 'width' resizes by width, 'long' fits the long edge inside size x size
const SIZES = [
  [400, 70, 'width'],
  [640, 72, 'width'],
  [1600, 74, 'long'],
  [2560, 72, 'long'],
];
const exists = (f) =>
  access(f).then(
    () => true,
    () => false,
  );

await mkdir(OUT_DIR, { recursive: true });

const files = (await readdir(SRC)).filter((f) => f.endsWith('.jpg')).sort();
const data = {};

for (const file of files) {
  const [trip, slug] = file.replace(/\.jpg$/, '').split('--');
  const buf = await sharp(`${SRC}/${file}`).rotate().toBuffer();
  const { width, height } = await sharp(buf).metadata();
  // average colour: shrink to a single pixel
  const px = await sharp(buf).resize(1, 1, { fit: 'fill' }).removeAlpha().raw().toBuffer();
  for (const [w, q, fit] of SIZES) {
    const file = `${slug}-${w}.webp`;
    if ((await exists(`${OUT}/${file}`)) || (await exists(`${OUT_DIR}/${file}`))) continue;
    const resize =
      fit === 'long'
        ? { width: w, height: w, fit: 'inside', withoutEnlargement: true }
        : { width: w, withoutEnlargement: true };
    await sharp(buf).resize(resize).webp({ quality: q }).toFile(`${OUT_DIR}/${file}`);
  }
  const hex = '#' + [px[0], px[1], px[2]].map((v) => v.toString(16).padStart(2, '0')).join('');
  data[slug] = { trip, aspect: +(width / height).toFixed(4), color: hex };
  console.log('album', trip, slug);
}

await writeFile('src/content/album.data.json', JSON.stringify(data, null, 2) + '\n');
console.log(`${files.length} photos`);
