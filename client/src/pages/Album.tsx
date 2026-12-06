import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { album, trips, type AlbumPhoto, type TripId } from '@/content/album';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';

const PAGE = 18;

// number of columns for the wall; columns are filled shortest-first so new prints only ever
// land at the bottom (CSS columns would reshuffle everything each time more load)
function useColumns() {
  const get = () => (window.innerWidth >= 1100 ? 3 : 2);
  const [cols, setCols] = useState(get);
  useEffect(() => {
    const on = () => setCols(get());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return cols;
} // photos added each time the end of the wall comes into view
const tilts = [-1.4, 1, -0.6, 1.5, -1.1, 0.7];

// One photo on the wall. The frame keeps its shape (aspect ratio + average colour) before the
// file arrives, so nothing jumps; the browser only fetches it when it nears the viewport.
function Print({ ph, i, onOpen }: { ph: AlbumPhoto; i: number; onOpen: () => void }) {
  const { t, lang } = useLang();
  const [loaded, setLoaded] = useState(false);
  return (
    <li className="album__item">
      <button
        type="button"
        className="polaroid album__print"
        style={{ '--tilt': `${tilts[i % tilts.length]}deg` } as CSSProperties}
        onClick={onOpen}
        aria-label={`${t.photography.open}: ${ph.title[lang]}`}>
        <span className="polaroid__img album__img" style={{ aspectRatio: ph.aspect, background: ph.color }}>
          <img
            src={asset(ph.small)}
            alt={ph.title[lang]}
            width={ph.smallW}
            height={Math.round(ph.smallW / ph.aspect)}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            data-loaded={loaded || undefined}
          />
        </span>
        <span className="polaroid__caption">{ph.title[lang]}</span>
      </button>
    </li>
  );
}

export default function Album() {
  const { t, lang } = useLang();
  const a = t.album;
  const [trip, setTrip] = useState<TripId | 'all'>('all');
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);
  const sentinel = useRef<HTMLDivElement>(null);

  const list = useMemo(() => (trip === 'all' ? album : album.filter((p) => p.trip === trip)), [trip]);
  const cols = useColumns();
  const columns = useMemo(() => {
    const out: { ph: AlbumPhoto; i: number }[][] = Array.from({ length: cols }, () => []);
    const h = new Array(cols).fill(0);
    list.slice(0, shown).forEach((ph, i) => {
      const c = h.indexOf(Math.min(...h));
      out[c].push({ ph, i });
      h[c] += 1 / ph.aspect + 0.12; // + caption strip
    });
    return out;
  }, [list, shown, cols]);

  // reveal more prints as the reader nears the bottom of the wall
  useEffect(() => {
    const el = sentinel.current;
    if (!el || shown >= list.length) return;
    const io = new IntersectionObserver(
      (entries) => entries[0].isIntersecting && setShown((n) => Math.min(n + PAGE, list.length)),
      { rootMargin: '800px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown, list.length]);

  const pick = (id: TripId | 'all') => {
    setTrip(id);
    setShown(PAGE);
  };

  const go = useCallback(
    (step: number) => {
      setDir(step);
      setOpen((i) => (i === null ? i : (i + step + list.length) % list.length));
    },
    [list.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, go]);

  const current = open === null ? null : list[open];
  const tripName = (id: TripId) => trips.find((x) => x.id === id)!;

  return (
    <main id="main" className="section page album" aria-labelledby="album-title">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">{a.eyebrow}</p>
          <h1 id="album-title" className="page__title doodled">
            {a.title}
            <Doodle kind="sparkle" />
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">{a.lede}</p>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <div className="filters album__filters" role="group" aria-label={a.filter}>
          {(['all', ...trips.map((x) => x.id)] as const).map((id) => (
            <button key={id} type="button" aria-pressed={trip === id} onClick={() => pick(id)}>
              {trip === id && <motion.span layoutId="album-pill" className="nav__pill" />}
              <span className="nav__label">
                {id === 'all' ? a.all : tripName(id).name[lang]}
                <small> {id === 'all' ? album.length : album.filter((p) => p.trip === id).length}</small>
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <div className="album__wall" key={trip} style={{ '--cols': cols } as CSSProperties}>
        {columns.map((col, c) => (
          <ul key={c} className="album__col">
            {col.map(({ ph, i }) => (
              <Print key={ph.id} ph={ph} i={i} onOpen={() => setOpen(i)} />
            ))}
          </ul>
        ))}
      </div>
      <div ref={sentinel} aria-hidden="true" />
      {shown < list.length && (
        <p className="muted album__more">
          {shown}/{list.length} · {a.loading}
        </p>
      )}

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.title[lang]}
            onClick={() => setOpen(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}>
            <motion.figure
              className="lightbox__figure"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <AnimatePresence initial={false} mode="popLayout">
                <motion.img
                  key={current.id}
                  src={asset(current.large)}
                  alt={current.title[lang]}
                  style={{ aspectRatio: current.aspect, background: current.color }}
                  initial={{ opacity: 0, x: dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -60 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </motion.figure>
            <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="glass lightbox__btn" onClick={() => go(-1)} aria-label={t.gallery.prev}>
                ←
              </button>
              <p className="lightbox__caption">
                {current.title[lang]}
                {!current.title[lang].includes(tripName(current.trip).name[lang]) && ` · ${tripName(current.trip).name[lang]}`} ·{' '}
                {open + 1}/{list.length}
                <span>{t.gallery.hint}</span>
              </p>
              <button type="button" className="glass lightbox__btn" onClick={() => go(1)} aria-label={t.gallery.next}>
                →
              </button>
              <button type="button" className="glass lightbox__btn" onClick={() => setOpen(null)} aria-label={t.gallery.close}>
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
