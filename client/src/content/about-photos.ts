import type { AlbumPhoto } from './album';

// Photos that sit with the About text on the home page: bright nature from the album, to
// give the words some air. Only ids here; files, sizes and titles come from the album.
// `after` is the paragraph (counted from 0 across all parts) the photo follows on phones;
// on wide screens the same photos run up an endless column beside the text, in this order.
// `phone` marks the few that also sit inline on phones (one per paragraph), so the hello
// stays short there; the viewer still steps through all of them.
export const aboutPhotos: { id: string; after: number; phone?: boolean }[] = [
  { id: 'ginkgo-avenue-walk', after: 1, phone: true },
  { id: 'red-ridge', after: 1 },
  { id: 'tokyo-tower-dusk', after: 0, phone: true },
  { id: 'kurobe-lake-blue', after: 1 },
  { id: 'hut-golden-hour', after: 2 },
  { id: 'maple-blue', after: 2, phone: true },
  { id: 'facing-fuji', after: 3, phone: true },
];

// The photo that opens the pane, edge to edge above the first paragraph on every screen.
// It lives outside the album, which leaves out photos with other people's faces.
export const aboutLead: AlbumPhoto = {
  id: 'nikko-dusk-street',
  trip: 'nikko',
  small: 'images/about/nikko-dusk-street-640.webp',
  large: 'images/about/nikko-dusk-street-1600.webp',
  hires: 'images/about/nikko-dusk-street-2560.webp',
  smallW: 640,
  largeW: 1600,
  thumbs: [['images/about/nikko-dusk-street-640.webp', 640]],
  aspect: 1.5003,
  color: '#70707a',
  title: { vi: 'Chiều tối ở Nikko', en: 'Dusk in Nikko' },
};
