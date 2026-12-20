// Photos that sit with the About text on the home page: bright nature from the album, to
// give the words some air. Only ids here; files, sizes and titles come from the album.
// `after` is the paragraph (counted from 0 across all parts) the photo follows on phones;
// on wide screens the same photos float in a column beside the text, in this order.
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
