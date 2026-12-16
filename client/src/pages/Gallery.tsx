import { useCallback, useMemo, useState } from 'react';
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
import PhotoSlider, { type Slide } from '@/components/PhotoSlider';
import { FILM_SIM, exifItems, exifOf } from '@/content/exif';

const src = (name: string, w: number) => asset(`images/${name}-${w}.webp`);
const SLIDE_SIZES = '(max-width: 700px) 80vw, 720px';
const srcSetOf = (ph: (typeof gallery)[number]) =>
  [400, ph.small, ph.large].map((w) => `${src(ph.name, w)} ${w}w`).join(', ');

// Photography: a swipeable slider of favourite prints with their shooting info, then the full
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

  const slides = useMemo<Slide[]>(
    () =>
      gallery.map((ph) => {
        const exif = exifOf(ph.name);
        return {
          id: ph.name,
          src: src(ph.name, ph.small),
          srcSet: srcSetOf(ph),
          alt: ph.alt[lang],
          aspect: ph.aspect,
          title: ph.place[lang],
          date: ph.date.split('-').reverse().join('/'),
          exif: exif && exifItems(exif),
          film: exif && FILM_SIM,
        };
      }),
    [lang],
  );

  const current = open === null ? null : gallery[open];
  const close = useCallback(() => setOpen(null), []);

  return (
    <main id="main" className="section page gallery-page" aria-labelledby="gallery-title">
      <div className="section__head text-pane">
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

      <Reveal delay={0.15}>
        <PhotoSlider
          slides={slides}
          label={p.slider}
          labels={{ prev: t.gallery.prev, next: t.gallery.next, open: p.open, hint: p.swipe }}
          sizes={SLIDE_SIZES}
          onOpen={(i) => (setDir(0), setOpen(i))}
        />
      </Reveal>

      <AnimatePresence>
        {current && open !== null && (
          <Lightbox
            photo={{
              id: current.name,
              src: src(current.name, current.large),
              thumb: { srcSet: srcSetOf(current), sizes: SLIDE_SIZES },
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
