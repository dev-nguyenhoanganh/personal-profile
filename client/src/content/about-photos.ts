// Photos that sit with the About text on the home page: bright nature from the album, to
// give the words some air. Only ids here; files, sizes and titles come from the album.
// `after` is the paragraph (counted from 0 across all parts) the photo follows on phones;
// on wide screens the same photos float in a column beside the text, in this order.
export const aboutPhotos: { id: string; after: number }[] = [
  { id: 'ginkgo-avenue-walk', after: 1 },
  { id: 'red-ridge', after: 1 },
  { id: 'tokyo-tower-dusk', after: 0 },
  { id: 'kurobe-lake-blue', after: 1 },
  { id: 'hut-golden-hour', after: 2 },
  { id: 'maple-blue', after: 2 },
  { id: 'facing-fuji', after: 3 },
];
