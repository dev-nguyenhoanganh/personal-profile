// Shooting info for each photo, read from the originals by `npm run exif`.
import data from './photo-exif.json';

export type Exif = {
  camera: string;
  lens?: string;
  focal?: number;
  focal35?: number;
  aperture?: number;
  shutter?: string;
  iso?: number;
  date?: string;
};

// every photo here was shot with the same in-camera film simulation
export const FILM_SIM = 'Reala Ace';

const exif = data as Record<string, Exif>;
export const exifOf = (id: string): Exif | undefined => exif[id];

// the shooting info as short labels: camera, lens, focal length, aperture, shutter, ISO
export function exifItems(e: Exif): string[] {
  const focal = e.focal && (e.focal35 && e.focal35 !== e.focal ? `${e.focal}mm (${e.focal35}mm FF)` : `${e.focal}mm`);
  return [
    e.camera,
    e.lens,
    focal,
    e.aperture && `f/${e.aperture}`,
    e.shutter && (e.shutter.endsWith('s') ? e.shutter : `${e.shutter}s`),
    e.iso && `ISO ${e.iso}`,
  ].filter(Boolean) as string[];
}
