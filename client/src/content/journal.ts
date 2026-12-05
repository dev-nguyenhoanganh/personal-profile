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
  paragraphs: { vi: m.paragraphs, en: m.paragraphs },
  viOnly: true,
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
}));

export async function loadJournal(): Promise<Entry[]> {
  const posts = await loadPosts();
  return [...notes, ...essayEntries, ...posts.map(fromPost)].sort((a, b) => b.date.localeCompare(a.date));
}
