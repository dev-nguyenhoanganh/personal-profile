import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { album, trips, type AlbumPhoto, type TripId } from '@/content/album';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';
import Lightbox from '@/components/Lightbox';

// the grid only ever loads the small files: 400w on most screens, 640w on dense ones
const GRID_SIZES = '(max-width: 560px) 50vw, (max-width: 1023px) 33vw, 300px';
const srcSetOf = (ph: AlbumPhoto) => ph.thumbs.map(([f, w]) => `${asset(f)} ${w}w`).join(', ');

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
        src={asset(ph.thumbs[0][0])}
        srcSet={srcSetOf(ph)}
        sizes={GRID_SIZES}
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

// The trip-by-trip album, shown on the Photography page right under the wall of prints.
// It keeps its own lightbox, so stepping through photos stays inside the album.
export default function AlbumSection() {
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
  const close = useCallback(() => setOpen(null), []);

  const tripOf = (id: TripId) => trips.find((x) => x.id === id)!;
  const month = (d: string) => d.split('-').reverse().join('/');

  return (
    <section id="album" className="album" aria-labelledby="album-title">
      <div className="section__head text-pane">
        <Reveal>
          <p className="eyebrow">{a.eyebrow}</p>
          <h2 id="album-title" className="doodled">
            {a.title}
            <Doodle kind="sparkle" />
          </h2>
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
            <header className="album__trip-head text-pane">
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
          <Lightbox
            photo={{
              id: current.id,
              src: asset(current.large),
              hires: current.hires && asset(current.hires),
              thumb: { srcSet: srcSetOf(current), sizes: GRID_SIZES },
              alt: current.title[lang],
              aspect: current.aspect,
              color: current.color,
              title: current.title[lang].includes(tripOf(current.trip).name[lang])
                ? current.title[lang]
                : `${current.title[lang]} · ${tripOf(current.trip).name[lang]}`,
            }}
            index={open}
            total={list.length}
            dir={dir}
            onStep={go}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
