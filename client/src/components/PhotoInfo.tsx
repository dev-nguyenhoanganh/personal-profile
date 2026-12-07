import { FILM_SIM, exifOf } from '@/content/exif';

// One quiet line of shooting info under a photo in the lightbox.
export default function PhotoInfo({ id }: { id: string }) {
  const e = exifOf(id);
  if (!e) return null;
  const focal = e.focal && (e.focal35 && e.focal35 !== e.focal ? `${e.focal}mm (${e.focal35}mm FF)` : `${e.focal}mm`);
  const items = [
    e.camera,
    e.lens,
    focal,
    e.aperture && `f/${e.aperture}`,
    e.shutter && (e.shutter.endsWith('s') ? e.shutter : `${e.shutter}s`),
    e.iso && `ISO ${e.iso}`,
    FILM_SIM,
  ].filter(Boolean) as string[];
  return (
    <ul className="lightbox__exif" onClick={(ev) => ev.stopPropagation()}>
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}
