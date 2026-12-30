// The sidebar menu, in one place. Groups show in this order, each with its own small heading
// (a `quiet` group has only a thin line above it).
//
// Adding a new sub-project (say, a wedding page) takes three steps:
//   1. build the page in src/pages and add its path to the switch in src/App.tsx
//   2. add an entry below, in an existing group or a new one
//   3. add the path to `pages` in scripts/prerender.mjs (and a case in src/seo.ts for its title)
//
// An entry can hold `children` (sub-pages of one project); they fold open under it in the menu.
// Relative imports only: this file also runs under plain Node at build time.
import type { Copy, Lang } from './copy';

export type Text = Record<Lang, string>;
export type NavIcon = 'story' | 'work' | 'camera' | 'album' | 'mountain' | 'pen' | 'heart' | 'folder';

export type NavItem = {
  id: string;
  path: string; // without the base, e.g. '/photography'
  // a key of `nav` in copy.ts, or the text itself in both languages
  label: keyof Copy['nav'] | Text;
  icon?: NavIcon;
  children?: NavItem[];
};

export type NavGroup = {
  id: string;
  label: Text;
  quiet?: boolean; // shown lighter and without its heading, for pages that sit beside the main journey
  items: NavItem[];
};

export const navigation: NavGroup[] = [
  {
    id: 'me',
    label: { vi: 'Về mình', en: 'About me' },
    items: [{ id: 'story', path: '/story', label: 'story', icon: 'story' }],
  },
  {
    id: 'loves',
    label: { vi: 'Những điều mình yêu', en: 'The things I love' },
    items: [
      { id: 'photography', path: '/photography', label: 'photography', icon: 'camera' },
      { id: 'mountains', path: '/mountains', label: 'mountains', icon: 'mountain' },
    ],
  },
  {
    id: 'notes',
    label: { vi: 'Ghi chép', en: 'Notes' },
    items: [{ id: 'writing', path: '/writing', label: 'writing', icon: 'pen' }],
  },
  {
    id: 'work',
    label: { vi: 'Công việc', en: 'Work' },
    quiet: true,
    items: [{ id: 'work', path: '/work', label: 'work', icon: 'work' }],
  },
  // Sub-projects go here. Example, once the page exists:
  // {
  //   id: 'projects',
  //   label: { vi: 'Dự án', en: 'Projects' },
  //   items: [
  //     {
  //       id: 'wedding',
  //       path: '/wedding',
  //       label: { vi: 'Đám cưới', en: 'Our wedding' },
  //       icon: 'heart',
  //       children: [
  //         { id: 'wedding-day', path: '/wedding/day', label: { vi: 'Ngày cưới', en: 'The day' } },
  //         { id: 'wedding-photos', path: '/wedding/photos', label: { vi: 'Ảnh cưới', en: 'Photos' } },
  //       ],
  //     },
  //   ],
  // },
];

export function navLabel(label: NavItem['label'], t: Copy, lang: Lang) {
  return typeof label === 'string' ? t.nav[label][0] : label[lang];
}

// true when `path` is this entry's page or one of its sub-pages. Notes at /writing/<slug> belong to
// other pages (Out there, Story), so an address that merely starts the same does not count.
export function isWithin(item: NavItem, path: string): boolean {
  return path === item.path || !!item.children?.some((c) => isWithin(c, path));
}
