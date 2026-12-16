import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { loadJournal, type Entry } from '@/content/journal';
import type { Lang } from '@/content/copy';
import { useLang, formatDate } from '@/i18n';
import { href } from '@/router';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';

const cats = ['all', 'mountains', 'reflections', 'til'] as const;

// Same mountain path as the sidebar icon set.
const mountainPath = 'M3 19 9.5 8l4 6.5 2.5-3.5L21 19z';

// A small, stable number per post, so neighbouring covers never share the same light.
function seed(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

// A typographic cover for posts without a photo: the day number for 100daysTIL,
// a mountain and the year for climbing notes, the first letter for reflections.
function Cover({ entry, lang }: { entry: Entry; lang: Lang }) {
  const h = seed(entry.slug);
  const style = {
    '--cover-angle': `${(h % 12) * 30}deg`,
    '--cover-stop': `${30 + ((h >>> 8) % 45)}%`,
    '--cover-glow-x': `${10 + ((h >>> 16) % 80)}%`,
  } as CSSProperties;

  let body: ReactNode;
  if (entry.category === 'til') {
    const day = entry.title.en.match(/Day\s+(\d+)/i)?.[1];
    body = day ? (
      <>
        <small>Day</small>
        <b>{day}</b>
      </>
    ) : (
      <b className="entry__cover-word">TIL</b>
    );
  } else if (entry.category === 'mountains') {
    body = (
      <>
        <svg viewBox="0 0 24 24" width="28" height="28">
          <path d={mountainPath} />
        </svg>
        <small>{entry.dateLabel ?? entry.date.slice(0, 4)}</small>
      </>
    );
  } else {
    const letter = entry.title[lang].replace(/^[^\p{L}\p{N}]+/u, '').charAt(0).toUpperCase();
    body = <b className="entry__cover-letter">{letter}</b>;
  }

  return (
    <span className={`entry__cover entry__cover--${entry.category}`} style={style} aria-hidden="true">
      {body}
    </span>
  );
}

export default function WritingIndex() {
  const { t, lang } = useLang();
  const w = t.writing;
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [cat, setCat] = useState<(typeof cats)[number]>('all');
  const [q, setQ] = useState('');

  useEffect(() => {
    loadJournal().then(setEntries);
  }, []);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return (entries ?? []).filter(
      (e) =>
        (cat === 'all' || e.category === cat) &&
        (!needle || (e.title[lang] + ' ' + e.excerpt[lang]).toLowerCase().includes(needle)),
    );
  }, [entries, cat, q, lang]);

  return (
    <main id="main" className="section archive">
      <Reveal className="archive__head text-pane">
        <a className="back" href={href('/')}>
          ← {w.back}
        </a>
        <p className="eyebrow">Silence Times</p>
        <h1 className="archive__title doodled">
          {w.archiveTitle}
          <Doodle kind="leaf" />
        </h1>
        <p className="lede">{w.archiveLede}</p>
      </Reveal>

      <div className="archive__tools">
        <div className="filters glass" role="group" aria-label="Categories">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {cat === c && <motion.span layoutId="filter-pill" className="nav__pill" />}
              <span className="nav__label">
                {w.categories[c]}
                {entries && <small> {c === 'all' ? entries.length : entries.filter((e) => e.category === c).length}</small>}
              </span>
            </button>
          ))}
        </div>
        <input className="search glass" type="search" placeholder={w.search} value={q} onChange={(e) => setQ(e.target.value)} aria-label={w.search} />
      </div>

      {!entries && <p className="muted">{w.loading}</p>}
      {entries && shown.length === 0 && <p className="muted">{w.empty}</p>}

      <motion.ul className="archive__list" layout>
        <AnimatePresence initial={false}>
          {shown.map((e) => (
            <motion.li
              key={e.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}>
              <a className="entry text-pane" href={href(`/writing/${e.slug}`)}>
                {e.thumb ? <img src={e.thumb} alt="" loading="lazy" /> : <Cover entry={e} lang={lang} />}
                <span className="entry__text">
                  <span className="entry__meta">
                    {w.categories[e.category]} · {e.dateLabel ?? formatDate(e.date, lang)}
                  </span>
                  <span className="entry__title">{e.title[lang]}</span>
                  <span className="entry__excerpt">{e.excerpt[lang]}</span>
                </span>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </main>
  );
}
