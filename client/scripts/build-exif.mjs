// Reads the shooting info (camera, lens, focal length, aperture, shutter, ISO, date) from the
// original JPEGs in raw-photos/ and raw-photos/album/, and writes it to src/content/photo-exif.json,
// keyed by the same slug the site uses. The web WebP files have EXIF stripped, so this is the only
// place it survives. Photos without EXIF are skipped.
// Run: npm run exif
import sharp from 'sharp';
import exifReader from 'exif-reader';
import { readdir, writeFile } from 'node:fs/promises';

const DIRS = ['raw-photos', 'raw-photos/album'];
const clean = (s) => (typeof s === 'string' ? s.replace(/\0/g, '').trim() : undefined);
const shutter = (t) => (t < 1 ? `1/${Math.round(1 / t)}` : `${+t.toFixed(1)}s`);

const out = {};
for (const dir of DIRS) {
  for (const file of (await readdir(dir)).filter((f) => f.endsWith('.jpg'))) {
    const { exif } = await sharp(`${dir}/${file}`).metadata();
    if (!exif) continue;
    const { Image = {}, Photo = {} } = exifReader(exif);
    if (!Image.Model) continue;
    const slug = file
      .replace(/\.jpg$/, '')
      .split('--')
      .pop();
    const make = clean(Image.Make) ?? '';
    const row = {
      camera: `${make.charAt(0)}${make.slice(1).toLowerCase()} ${clean(Image.Model)}`.trim(),
      lens: clean(Photo.LensModel),
      focal: Photo.FocalLength ? Math.round(Photo.FocalLength) : undefined,
      focal35: Photo.FocalLengthIn35mmFilm || undefined,
      aperture: Photo.FNumber ? +Photo.FNumber.toFixed(1) : undefined,
      shutter: Photo.ExposureTime ? shutter(Photo.ExposureTime) : undefined,
      iso: Photo.ISOSpeedRatings ?? Photo.PhotographicSensitivity,
      date: Photo.DateTimeOriginal instanceof Date ? Photo.DateTimeOriginal.toISOString().slice(0, 10) : undefined,
    };
    out[slug] = Object.fromEntries(Object.entries(row).filter(([, v]) => v !== undefined));
  }
}

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
await writeFile('src/content/photo-exif.json', JSON.stringify(sorted, null, 2) + '\n');
console.log(`${Object.keys(sorted).length} photos with EXIF`);
