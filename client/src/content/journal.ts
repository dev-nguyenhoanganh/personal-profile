// One list of everything written for this site: mountain notes plus essays. The old Silence Times
// posts stay on their own blog.
import { mountainNotes } from './mountains';
import { essays } from './essays';
import type { Lang } from './copy';

export type Entry = {
  slug: string;
  date: string;
  dateLabel: string; // the year, shown instead of the full date
  category: 'reflections' | 'mountains';
  title: Record<Lang, string>;
  excerpt: Record<Lang, string>;
  paragraphs: Record<Lang, string[]>; // essays and mountain notes (notes are Vietnamese only)
  viOnly?: boolean;
  photo?: string;
  offHome?: boolean;
  meta?: string;
};

const notes: Entry[] = mountainNotes.map((m) => ({
  slug: m.slug,
  date: m.date,
  dateLabel: m.year,
  category: 'mountains',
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
  title: e.title,
  excerpt: { vi: e.paragraphs.vi[0], en: e.paragraphs.en[0] },
  paragraphs: e.paragraphs,
  photo: e.photo,
  offHome: e.offHome,
}));

const newestFirst = (a: Entry, b: Entry) => b.date.localeCompare(a.date);

export const journal = [...notes, ...essayEntries].sort(newestFirst);

// What the home page quotes under "Dạo này": the newest notes and essays, so adding one to
// mountains.ts or essays.ts updates it. `offHome` keeps a piece out.
export const latest = journal.filter((e) => !e.offHome).slice(0, 3);
