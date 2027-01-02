import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { album, trips, type AlbumPhoto, type TripId } from '@/content/album';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';
import Lightbox from '@/components/Lightbox';
import HeaderPicker from '@/components/HeaderPicker';
import { useMedia, WIDE } from '@/hooks/useMedia';
import { glideTo } from '@/hooks/useSmoothScroll';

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
      id={`photo-${ph.id}`}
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
  const [wanted, setWanted] = useState<string | null>(null);
  const reduced = useReducedMotion();

  // the trip bar: it sticks to the top of the album once the filter row has scrolled away.
  // Below the sidebar width it lives inside the site's top bar instead (HeaderPicker).
  const wide = useMedia(WIDE);
  const filtersRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const pickRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  // in "All", the trip that fills most of the screen right now
  const [seen, setSeen] = useState<TripId | null>(null);
  const pending = useRef(false);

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
  const close = useCallback(() => {
    setOpen(null);
    // a photo opened from its own address: closing it leaves the plain page address
    if (window.location.hash.startsWith('#photo-')) window.history.replaceState(null, '', window.location.pathname);
  }, []);

  // an address with #trip-… or #photo-… (from the search) needs the whole album on screen;
  // the router scrolls to the spot, and a photo also opens in the viewer
  useEffect(() => {
    const read = () => {
      const [, kind, id] = window.location.hash.match(/^#(trip|photo)-(.+)$/) ?? [];
      if (!kind) return;
      setTrip('all');
      if (kind === 'photo') setWanted(id);
    };
    read();
    window.addEventListener('routechange', read);
    return () => window.removeEventListener('routechange', read);
  }, []);
  useEffect(() => {
    if (!wanted || trip !== 'all') return;
    setWanted(null);
    const i = index.get(wanted);
    if (i !== undefined) setOpen(i);
  }, [wanted, trip, index]);

  // where content should land so it sits just under the stuck bar, never behind it
  const clearance = useCallback(() => {
    const bar = barRef.current ?? document.querySelector<HTMLElement>('.topbar');
    if (!bar) return 24;
    return (parseFloat(getComputedStyle(bar).top) || 12) + bar.offsetHeight + 16;
  }, []);
  const landOn = useCallback(
    (el: Element | null) => {
      if (!el) return;
      // a trip that has not been on screen yet still sits 16px low, waiting to rise in
      const rise = new DOMMatrix(getComputedStyle(el).transform).m42;
      glideTo(el.getBoundingClientRect().top - rise + window.scrollY - clearance());
    },
    [clearance],
  );

  // a scroll check rather than an observer: a long jump (from the top straight past the
  // album) never crosses the filter row, so an observer would not hear about it
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = filtersRef.current;
      const wall = wallRef.current;
      if (!el || !wall) return;
      const line = clearance();
      setStuck(el.getBoundingClientRect().bottom < line && wall.getBoundingClientRect().bottom > line);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [clearance]);

  // follow the trip under a thin line a third of the way down the screen
  useEffect(() => {
    if (trip !== 'all') {
      setSeen(null);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSeen((e.target as HTMLElement).dataset.trip as TripId);
      },
      { rootMargin: '-33% 0px -66% 0px' },
    );
    wallRef.current?.querySelectorAll('.album__trip').forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [trip, groups]);

  // keep the marked pill in sight inside the bar, without moving the page
  const marked = trip === 'all' ? seen : trip;
  useEffect(() => {
    const row = rowRef.current;
    const btn = marked && row?.querySelector<HTMLElement>(`[data-id="${marked}"]`);
    if (!stuck || !row || !btn) return;
    row.scrollTo({
      left: btn.offsetLeft - (row.clientWidth - btn.offsetWidth) / 2,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [marked, stuck, reduced]);

  // below the sidebar width the filter row slides sideways: an edge fades while there is more
  // behind it, and the picked trip glides to the middle
  useEffect(() => {
    const row = pickRef.current;
    if (!row) return;
    const mark = () => {
      row.toggleAttribute('data-before', row.scrollLeft > 4);
      row.toggleAttribute('data-after', row.scrollLeft < row.scrollWidth - row.clientWidth - 4);
    };
    mark();
    row.addEventListener('scroll', mark, { passive: true });
    const ro = new ResizeObserver(mark);
    ro.observe(row);
    return () => {
      row.removeEventListener('scroll', mark);
      ro.disconnect();
    };
  }, [lang, wide]);
  useEffect(() => {
    const row = pickRef.current;
    const btn = row?.querySelector<HTMLElement>(`[data-id="${trip}"]`);
    if (!row || !btn) return;
    row.scrollTo({
      left: btn.offsetLeft - (row.clientWidth - btn.offsetWidth) / 2,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [trip, reduced]);

  // a new filter starts from the top of the grid, so the first group is always in view
  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    const wall = wallRef.current;
    if (wall && wall.getBoundingClientRect().top < clearance()) landOn(wall);
  }, [trip, clearance, landOn]);

  const choose = (id: TripId | 'all', fromBar = false) => {
    // in "All" the bar is a table of contents: it glides to the trip and keeps every photo
    if (fromBar && trip === 'all') {
      landOn(id === 'all' ? wallRef.current : (wallRef.current?.querySelector(`[data-trip="${id}"]`) ?? null));
      return;
    }
    if (id === trip) return;
    pending.current = true;
    setTrip(id);
  };

  const tripOf = (id: TripId) => trips.find((x) => x.id === id)!;
  const month = (d: string) => d.split('-').reverse().join('/');
  const label = (id: TripId | 'all') => (
    <span className="nav__label">
      {id === 'all' ? a.all : tripOf(id).name[lang]}
      <small> {id === 'all' ? album.length : album.filter((p) => p.trip === id).length}</small>
    </span>
  );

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

      {/* first in the album, so on wide screens it is already stuck to the top by the time the filters scroll away */}
      {wide ? (
        <div ref={barRef} className="album__stuck lglass" data-on={stuck || undefined} aria-hidden={!stuck}>
          <div ref={rowRef} className="album__stuck-row" role="group" aria-label={a.filter}>
            {(['all', ...trips.map((x) => x.id)] as const).map((id) => (
              <button
                key={id}
                type="button"
                data-id={id}
                tabIndex={stuck ? undefined : -1}
                aria-pressed={trip === id}
                aria-current={trip === 'all' && seen === id ? 'location' : undefined}
                onClick={() => choose(id, true)}>
                {trip === id && <motion.span layoutId="album-pill-stuck" className="nav__pill" />}
                {label(id)}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <HeaderPicker shown={stuck} hint={a.filter} listLabel={a.filter} label={label(marked ?? 'all')}>
          {(done) => (
            <ol>
              {(['all', ...trips.map((x) => x.id)] as const).map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    aria-current={id === (marked ?? 'all') ? 'true' : undefined}
                    onClick={() => {
                      choose(id, true);
                      done();
                    }}>
                    {label(id)}
                  </button>
                </li>
              ))}
            </ol>
          )}
        </HeaderPicker>
      )}

      <Reveal delay={0.15}>
        <div ref={filtersRef} className={wide ? 'album__filters' : 'album__filters lglass'}>
          <motion.div ref={pickRef} layoutScroll className="album__filters-row" role="group" aria-label={a.filter}>
            {(['all', ...trips.map((x) => x.id)] as const).map((id) => (
              <button key={id} type="button" data-id={id} aria-pressed={trip === id} onClick={() => choose(id)}>
                {trip === id && <motion.span layoutId="album-pill" className="nav__pill" />}
                {label(id)}
              </button>
            ))}
          </motion.div>
        </div>
      </Reveal>

      <div ref={wallRef} className="album__wall">
        {groups.map((g) => (
          <motion.section
            key={`${trip}-${g.trip.id}`}
            id={`trip-${g.trip.id}`}
            className="album__trip"
            data-trip={g.trip.id}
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
