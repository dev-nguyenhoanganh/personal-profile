// Home, "Dạo này": what I have been up to, newest first. The home page shows the first three;
// with an empty list the section is not there at all.
//
// To add an entry, put a block like this at the top of the list:
//
//   {
//     date: '2026-12',
//     title: { vi: '...', en: '...' }, // optional
//     text: { vi: ['one string per paragraph'], en: ['...'] },
//     photo: 'maple-frame-fuji', // optional: the id of any photo in the album
//   },
import type { Lang } from './copy';

export type LatelyEntry = {
  date: string; // 'YYYY-MM'
  title?: Record<Lang, string>;
  text: Record<Lang, string[]>;
  photo?: string;
};

export const lately: LatelyEntry[] = [];
