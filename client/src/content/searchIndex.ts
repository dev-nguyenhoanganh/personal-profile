// Everything the site search can find. Loaded only when the search opens, because it pulls
// in every post. New pages in navigation.ts, photos, trips and posts are picked up here.
import { asset } from '@/asset';
import { album, trips } from './album';
import { copy, type Copy, type Lang } from './copy';
import { loadJournal } from './journal';
import { schools, workplaces } from './milestones';
import { navigation, navLabel, type NavItem, type Text } from './navigation';

export type Kind = 'pages' | 'trips' | 'photos' | 'story' | 'writing';

type Doc = {
  kind: Kind;
  to: string;
  title: Text;
  meta?: Text;
  thumb?: string;
  body?: Text;
};

export type Hit = { to: string; title: string; meta?: string; thumb?: string; snippet?: string };
export type HitGroup = { kind: Kind; total: number; hits: Hit[] };

const LIMIT = 6;
const langs = ['vi', 'en'] as const;
const both = (f: (t: Copy, lang: Lang) => string): Text => ({ vi: f(copy.vi, 'vi'), en: f(copy.en, 'en') });

// "Hồ Kawaguchi" → "ho kawaguchi": no accents, no punctuation, and the same length as the
// text it came from, so a position in one is a position in the other.
export function fold(text: string) {
  return text
    .replace(/[^\0-\x7f]/g, (c) => (c === 'đ' || c === 'Đ' ? 'd' : c.normalize('NFD')[0]))
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, (c) => ' '.repeat(c.length));
}

export const tokensOf = (query: string) => fold(query.normalize('NFC')).split(' ').filter(Boolean);

function plainText(html: string) {
  const doc = new DOMParser().parseFromString(html.replace(/</g, ' <'), 'text/html');
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
}

// the words on a page that are worth finding it by
const pageBody: Record<string, (t: Copy, lang: Lang) => string> = {
  '/story': (t) => t.story.lede,
  '/work': (t, lang) =>
    [
      ...[...workplaces, ...schools].flatMap((m) => [
        `${m.title[lang]}.`,
        [m.when.before, m.when.year, m.when.after].filter(Boolean).join(' '),
        m.detail?.[lang] ?? '',
        m.note?.[lang] ?? '',
        ...(m.classes ?? []).map((c) => `${c.name} ${c.note?.[lang] ?? ''}`),
      ]),
      ...t.career.items.flatMap((j) => [`${j.role}, ${j.project}.`, ...j.points, `${j.tech.join(', ')}.`]),
    ].join(' '),
  '/photography': (t) => `${t.photography.lede} ${t.album.lede}`,
  '/mountains': (t) => [t.outdoors.quote, t.outdoors.runLead, t.outdoors.runBody, ...t.outdoors.climbBody].join(' '),
  '/writing': (t) => `Silence Times. ${t.writing.archiveLede}`,
};

const flat = (items: NavItem[]): NavItem[] => items.flatMap((i) => [i, ...flat(i.children ?? [])]);

async function buildDocs(): Promise<Doc[]> {
  const month = (d: string) => d.split('-').reverse().join('/');
  const count = (id: string) => album.filter((p) => p.trip === id).length;
  const tripName = new Map(trips.map((x) => [x.id, x.name]));

  const pages: Doc[] = navigation
    .flatMap((g) => flat(g.items))
    .map((item) => ({
      kind: 'pages',
      to: item.path,
      title: both((t, lang) => navLabel(item.label, t, lang)),
      body: pageBody[item.path] && both(pageBody[item.path]),
    }));

  const tripDocs: Doc[] = trips
    .filter((x) => count(x.id))
    .map((x) => ({
      kind: 'trips',
      to: `/photography#trip-${x.id}`,
      title: x.name,
      meta: both((t) => `${month(x.date)} · ${count(x.id)} ${t.gallery.count}`),
      thumb: asset(album.find((p) => p.trip === x.id)!.thumbs[0][0]),
    }));

  const photos: Doc[] = album.map((p) => ({
    kind: 'photos',
    to: `/photography#photo-${p.id}`,
    title: p.title,
    meta: tripName.get(p.trip),
    thumb: asset(p.thumbs[0][0]),
  }));

  const story: Doc[] = copy.en.story.chapters.map((_, i) => ({
    kind: 'story',
    to: `/story#chapter-${i + 1}`,
    title: both((t) => t.story.chapters[i].title),
    meta: both((t) => t.story.chapters[i].label),
    body: both((t) => t.story.chapters[i].body.map((p) => p.replace(/^> /, '')).join(' ')),
  }));

  const writing: Doc[] = (await loadJournal()).map((e) => {
    const text = (lang: Lang) => e.paragraphs?.[lang].join(' ') ?? plainText(e.html?.[lang] ?? '');
    return {
      kind: 'writing',
      to: `/writing/${e.slug}`,
      title: e.title,
      meta: both((t) => `${t.writing.categories[e.category]} · ${e.dateLabel ?? e.date.slice(0, 4)}`),
      thumb: e.thumb ?? undefined,
      body: { vi: text('vi'), en: text('en') },
    };
  });

  return [...pages, ...tripDocs, ...photos, ...story, ...writing];
}

// words are matched from their start, so "ho" finds "Hồ" but not "không"
const pad = (text: string) => ` ${fold(text).replace(/ +/g, ' ')} `;
const hasAll = (hay: string, words: string[]) => words.every((w) => hay.includes(` ${w}`));

function snippetAround(body: string, words: string[]) {
  // the words may have punctuation between them in the original text
  const m = new RegExp(`(^| )${words.join(' +')}`, 'u').exec(fold(body));
  if (!m) return undefined;
  const at = m.index + m[1].length;
  const from = at < 40 ? 0 : body.lastIndexOf(' ', at - 30) + 1;
  const cut = body.indexOf(' ', at + 90);
  return `${from ? '…' : ''}${body.slice(from, cut < 0 ? undefined : cut)}${cut < 0 ? '' : '…'}`;
}

async function buildSearch() {
  const nfc = (t?: Text): Text | undefined => t && { vi: t.vi.normalize('NFC'), en: t.en.normalize('NFC') };
  const docs = (await buildDocs()).map((d) => {
    const doc = { ...d, title: nfc(d.title)!, meta: nfc(d.meta), body: nfc(d.body) };
    const folded = (lang: Lang) => ({
      title: pad(doc.title[lang]),
      full: pad(`${doc.title[lang]} ${doc.meta?.[lang] ?? ''}`),
      body: pad(doc.body?.[lang] ?? ''),
    });
    return { doc, vi: folded('vi'), en: folded('en') };
  });

  return (query: string, lang: Lang): HitGroup[] => {
    const words = tokensOf(query);
    if (!words.length) return [];
    const phrase = ` ${words.join(' ')}`;
    const typed = query.trim().normalize('NFC').toLowerCase();

    const score = (d: (typeof docs)[number]) => {
      const here = d[lang];
      let s = 0;
      if (here.title.startsWith(phrase)) s = 100;
      else if (here.title.includes(phrase)) s = 80;
      else if (hasAll(here.title, words)) s = 60;
      else if (langs.some((l) => hasAll(d[l].full, words))) s = 40;
      else if (here.body.includes(phrase)) s = 20;
      // typed with accents: the exact spelling goes first
      if (s && d.doc.title[lang].toLowerCase().includes(typed)) s += 5;
      return s;
    };

    const groups = new Map<Kind, { doc: Doc; s: number }[]>();
    for (const d of docs) {
      const s = score(d);
      if (s) groups.set(d.doc.kind, [...(groups.get(d.doc.kind) ?? []), { doc: d.doc, s }]);
    }
    return [...groups]
      .map(([kind, found]) => ({ kind, found: found.sort((a, b) => b.s - a.s) }))
      .sort((a, b) => b.found[0].s - a.found[0].s)
      .map(({ kind, found }) => ({
        kind,
        total: found.length,
        hits: found.slice(0, LIMIT).map(({ doc, s }) => ({
          to: doc.to,
          title: doc.title[lang],
          meta: doc.meta?.[lang],
          thumb: doc.thumb,
          snippet: s < 40 && doc.body ? snippetAround(doc.body[lang], words) : undefined,
        })),
      }));
  };
}

let ready: ReturnType<typeof buildSearch> | null = null;

export function loadSearch() {
  ready ??= buildSearch().catch((e) => {
    ready = null; // let the next open try again
    throw e;
  });
  return ready;
}
