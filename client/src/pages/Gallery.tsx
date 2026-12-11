import { useCallback, useState, type CSSProperties } from 'react';
import { AnimatePresence } from 'motion/react';
import { gallery } from '@/content/gallery';
import { useLang } from '@/i18n';
import Lightbox from '@/components/Lightbox';
import { asset } from '@/asset';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';
import { GlassButton } from '@/components/Glass';
import { album } from '@/content/album';
import AlbumSection from '@/components/AlbumSection';

// a slightly different tilt for each print, like photos pinned to a wall
const tilts = [-2.4, 1.8, -1.2, 2.6, -2, 1.1, -1.6, 2.2];

const src = (name: string, w: number) => asset(`images/${name}-${w}.webp`);
const GRID_SIZES = '(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw';
const srcSetOf = (ph: (typeof gallery)[number]) =>
  [400, ph.small, ph.large].map((w) => `${src(ph.name, w)} ${w}w`).join(', ');

// Photography: a masonry wall of favourite prints that reveals as you scroll, then the full
// trip-by-trip album below it. Each has its own lightbox with zoom, arrow-key / button
// navigation and a crossfade between photos.
export default function Gallery() {
  const { t, lang } = useLang();
  const p = t.photography;
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);

  const go = useCallback((step: number) => {
    setDir(step);
    setOpen((i) => (i === null ? i : (i + step + gallery.length) % gallery.length));
  }, []);

  const current = open === null ? null : gallery[open];
  const close = useCallback(() => setOpen(null), []);

  return (
    <main id="main" className="section page gallery-page" aria-labelledby="gallery-title">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 id="gallery-title" className="page__title doodled">
            {p.title}
            <Doodle kind="heart" />
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">{p.lede}</p>
          <p className="muted gallery-page__count">
            {gallery.length} {t.gallery.count}
          </p>
          <div className="gallery-page__cta">
            <GlassButton href="#album" variant="primary">
              {t.album.cta} · {album.length} {t.gallery.count} ↓
            </GlassButton>
          </div>
        </Reveal>
      </div>

      <div className="masonry">
        {gallery.map((ph, i) => (
          <Reveal key={ph.name} delay={(i % 3) * 0.08} className="masonry__item">
            <button
              type="button"
              className="polaroid"
              style={{ '--tilt': `${tilts[i % tilts.length]}deg` } as CSSProperties}
              onClick={() => setOpen(i)}
              aria-label={`${p.open}: ${ph.place[lang]}`}>
              <span className="polaroid__img">
                <img
                  src={src(ph.name, ph.small)}
                  srcSet={srcSetOf(ph)}
                  sizes={GRID_SIZES}
                  alt={ph.alt[lang]}
                  loading="lazy"
                  style={{ aspectRatio: ph.aspect }}
                />
              </span>
              <span className="polaroid__caption">
                {ph.place[lang]} <span>{ph.date.split('-').reverse().join('/')}</span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {current && open !== null && (
          <Lightbox
            photo={{
              id: current.name,
              src: src(current.name, current.large),
              thumb: { srcSet: srcSetOf(current), sizes: GRID_SIZES },
              alt: current.alt[lang],
              aspect: current.aspect,
              title: current.place[lang],
            }}
            index={open}
            total={gallery.length}
            dir={dir}
            onStep={go}
            onClose={close}
          />
        )}
      </AnimatePresence>

      <AlbumSection />
    </main>
  );
}
