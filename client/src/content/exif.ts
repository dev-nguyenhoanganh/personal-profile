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
