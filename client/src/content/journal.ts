// One list of everything written: Silence Times posts plus mountain notes.
import { loadPosts, type BlogPost } from './blog';
import { mountainNotes } from './mountains';
import { essays } from './essays';
import type { Lang } from './copy';

export type Entry = {
  slug: string;
  date: string;
  dateLabel?: string; // shown instead of a full date when only the year is known
  category: 'reflections' | 'til' | 'mountains';
  thumb: string | null;
  title: Record<Lang, string>;
  excerpt: Record<Lang, string>;
  html?: Record<Lang, string>;
  paragraphs?: Record<Lang, string[]>; // essays and mountain notes (notes are Vietnamese only)
  viOnly?: boolean;
  photo?: string;
  offHome?: boolean;
  meta?: string;
};

const fromPost = (p: BlogPost): Entry => ({
  slug: p.slug,
  date: p.date,
  category: p.category,
  thumb: p.thumb,
  title: { vi: p.vi.title, en: p.en.title },
  excerpt: { vi: p.vi.excerpt, en: p.en.excerpt },
  html: { vi: p.vi.content, en: p.en.content },
});

const notes: Entry[] = mountainNotes.map((m) => ({
  slug: m.slug,
  date: m.date,
  dateLabel: m.year,
  category: 'mountains',
  thumb: null,
  title: { vi: `${m.title}, ${m.year}`, en: `${m.title}, ${m.year}` },
  excerpt: { vi: m.paragraphs[0], en: m.excerptEn },
  paragraphs: { vi: m.paragraphs, en: m.paragraphs },
  viOnly: true,
  photo: m.photo,
  offHome: m.offHome,
  meta: `${m.region} · ${m.elevation}`,
}));

const essayEntries: Entry[] = essays.map((e) => ({
  slug: e.slug,
  date: e.date,
  dateLabel: e.dateLabel,
  category: 'reflections',
  thumb: null,
  title: e.title,
  excerpt: { vi: e.paragraphs.vi[0], en: e.paragraphs.en[0] },
  paragraphs: e.paragraphs,
  photo: e.photo,
  offHome: e.offHome,
}));

const newestFirst = (a: Entry, b: Entry) => b.date.localeCompare(a.date);

// What the home page quotes under "Dạo này": the newest notes and essays, so adding one to
// mountains.ts or essays.ts updates it. The old Silence Times posts are not in the running
// (nor loaded), and `offHome` keeps a piece out.
export const latest = [...notes, ...essayEntries].filter((e) => !e.offHome).sort(newestFirst).slice(0, 3);

export async function loadJournal(): Promise<Entry[]> {
  const posts = await loadPosts();
  return [...notes, ...essayEntries, ...posts.map(fromPost)].sort(newestFirst);
}
