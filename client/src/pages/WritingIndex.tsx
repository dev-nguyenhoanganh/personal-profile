import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { loadJournal, type Entry } from '@/content/journal';
import { useLang, formatDate } from '@/i18n';
import { href } from '@/router';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';

const cats = ['all', 'mountains', 'reflections', 'til'] as const;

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
      <Reveal>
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
              <a className="entry" href={href(`/writing/${e.slug}`)}>
                {e.thumb ? <img src={e.thumb} alt="" loading="lazy" /> : <span className={`entry__ph entry__ph--${e.category}`} aria-hidden="true" />}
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
