import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { album, trips, type AlbumPhoto, type TripId } from '@/content/album';
import { useLang } from '@/i18n';
import { useZoom } from '@/hooks/useZoom';
import PhotoInfo from '@/components/PhotoInfo';
import { asset } from '@/asset';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';

// Every tile has the same 3:2 frame (the Fuji's native shape), so the wall reads as one even grid.
// Landscape shots fit as they are; portraits are centre-cropped here and shown whole in the lightbox.
function Tile({ ph, onOpen }: { ph: AlbumPhoto; onOpen: () => void }) {
  const { t, lang } = useLang();
  const [loaded, setLoaded] = useState(false);
  return (
    <button
      type="button"
      className="album__tile"
      style={{ background: ph.color }}
      onClick={onOpen}
      aria-label={`${t.photography.open}: ${ph.title[lang]}`}>
      <img
        src={asset(ph.small)}
        alt={ph.title[lang]}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        data-loaded={loaded || undefined}
      />
      <span className="album__tile-cap">{ph.title[lang]}</span>
    </button>
  );
}

export default function Album() {
  const { t, lang } = useLang();
  const a = t.album;
  const [trip, setTrip] = useState<TripId | 'all'>('all');
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);

  // the trips shown, each with its own photos, in the order of the trip list
  const groups = useMemo(
    () =>
      trips
        .filter((x) => trip === 'all' || x.id === trip)
        .map((x) => ({ trip: x, photos: album.filter((p) => p.trip === x.id) }))
        .filter((g) => g.photos.length),
    [trip],
  );
  // one flat list for the lightbox, in the order the photos appear on the page
  const list = useMemo(() => groups.flatMap((g) => g.photos), [groups]);
  const index = useMemo(() => new Map(list.map((p, i) => [p.id, i])), [list]);

  const go = useCallback(
    (step: number) => {
      setDir(step);
      setOpen((i) => (i === null ? i : (i + step + list.length) % list.length));
    },
    [list.length],
  );

  const current = open === null ? null : list[open];
  const zoom = useZoom<HTMLElement, HTMLDivElement>(current ? current.id : null);
  const { zoomIn, zoomOut, reset } = zoom;

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === '+' || e.key === '=') zoomIn();
      if (e.key === '-') zoomOut();
      if (e.key === '0') reset();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, go, zoomIn, zoomOut, reset]);

  const tripOf = (id: TripId) => trips.find((x) => x.id === id)!;
  const month = (d: string) => d.split('-').reverse().join('/');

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
            <button key={id} type="button" aria-pressed={trip === id} onClick={() => setTrip(id)}>
              {trip === id && <motion.span layoutId="album-pill" className="nav__pill" />}
              <span className="nav__label">
                {id === 'all' ? a.all : tripOf(id).name[lang]}
                <small> {id === 'all' ? album.length : album.filter((p) => p.trip === id).length}</small>
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <div className="album__wall">
        {groups.map((g) => (
          <motion.section
            key={`${trip}-${g.trip.id}`}
            className="album__trip"
            aria-label={g.trip.name[lang]}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <header className="album__trip-head">
              <h2>{g.trip.name[lang]}</h2>
              <p>
                {month(g.trip.date)} · {g.photos.length} {t.gallery.count}
              </p>
            </header>
            <div className="album__grid">
              {g.photos.map((ph) => (
                <Tile key={ph.id} ph={ph} onOpen={() => setOpen(index.get(ph.id)!)} />
              ))}
            </div>
          </motion.section>
        ))}
      </div>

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
              ref={zoom.stageRef}
              className="lightbox__figure"
              data-zoomed={zoom.zoomed || undefined}
              data-dragging={zoom.dragging || undefined}
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <div ref={zoom.contentRef} className="lightbox__zoom" style={zoom.style}>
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
              </div>
            </motion.figure>
            <PhotoInfo id={current.id} />
            <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="glass lightbox__btn" onClick={() => go(-1)} aria-label={t.gallery.prev}>
                ←
              </button>
              <p className="lightbox__caption">
                {current.title[lang]}
                {!current.title[lang].includes(tripOf(current.trip).name[lang]) &&
                  ` · ${tripOf(current.trip).name[lang]}`}{' '}
                · {open + 1}/{list.length}
                <span>{t.gallery.hint}</span>
              </p>
              <button type="button" className="glass lightbox__btn" onClick={() => go(1)} aria-label={t.gallery.next}>
                →
              </button>
              <button
                type="button"
                className="glass lightbox__btn"
                onClick={zoom.zoomOut}
                disabled={!zoom.canZoomOut}
                aria-label={t.gallery.zoomOut}>
                −
              </button>
              <button
                type="button"
                className="glass lightbox__btn"
                onClick={zoom.zoomIn}
                disabled={!zoom.canZoomIn}
                aria-label={t.gallery.zoomIn}>
                +
              </button>
              <button
                type="button"
                className="glass lightbox__btn"
                onClick={() => setOpen(null)}
                aria-label={t.gallery.close}>
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
