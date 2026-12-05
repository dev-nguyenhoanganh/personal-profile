// Silence Times posts imported from the previous site (hoang-anh-profile.web.app).
// The JSON is loaded lazily so the home page stays light.

export type PostText = { title: string; excerpt: string; content: string };
export type BlogPost = {
  slug: string;
  date: string;
  category: 'reflections' | 'til';
  thumb: string | null;
  vi: PostText;
  en: PostText;
};

let cache: Promise<BlogPost[]> | null = null;

const base = import.meta.env.BASE_URL;
const withBase = (s: string) => s.split('%BASE%').join(base);

export function loadPosts(): Promise<BlogPost[]> {
  cache ??= import('./blog.json').then((m) =>
    (m.default as BlogPost[]).map((p) => ({
      ...p,
      thumb: p.thumb ? withBase(p.thumb) : null,
      vi: { ...p.vi, content: withBase(p.vi.content) },
      en: { ...p.en, content: withBase(p.en.content) },
    })),
  );
  return cache;
}

export const featuredSlugs = [
  'tuong-lai-va-nhung-du-inh-xa-voi',
  'nhung-ngay-oi-buc',
  '100daystil-day-13-ve-gu-am-nhac-cua-minh',
  '100daystil-day-7-my-memories',
];

// Teaser data for the home page, so it does not need to load every post.
export const featuredTeasers = [
  {
    slug: 'tuong-lai-va-nhung-du-inh-xa-voi',
    date: '2020-06-15',
    category: 'reflections',
    vi: 'Tương lai và những dự định xa vời',
    en: 'The future and distant plans',
  },
  { slug: 'nhung-ngay-oi-buc', date: '2020-06-13', category: 'reflections', vi: 'Những ngày oi bức', en: 'Hot days' },
  {
    slug: '100daystil-day-13-ve-gu-am-nhac-cua-minh',
    date: '2020-05-03',
    category: 'til',
    vi: '[100daysTIL] Day 13 - Về gu âm nhạc của mình',
    en: '[100daysTIL] Day 13 - About my music taste',
  },
  {
    slug: '100daystil-day-7-my-memories',
    date: '2020-04-17',
    category: 'til',
    vi: '[100daysTIL] Day 7 - My Memories (1st Part)',
    en: '[100daysTIL] Day 7 - My Memories (1st Part)',
  },
];
