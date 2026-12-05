// One list of everything written: Silence Times posts plus mountain notes.
import { loadPosts, type BlogPost } from './blog';
import { mountainNotes } from './mountains';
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
  paragraphs?: string[]; // mountain notes (Vietnamese only)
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
  excerpt: { vi: m.paragraphs[0], en: m.paragraphs[0] },
  paragraphs: m.paragraphs,
  meta: `${m.region} · ${m.elevation}`,
}));

export async function loadJournal(): Promise<Entry[]> {
  const posts = await loadPosts();
  return [...notes, ...posts.map(fromPost)].sort((a, b) => b.date.localeCompare(a.date));
}
