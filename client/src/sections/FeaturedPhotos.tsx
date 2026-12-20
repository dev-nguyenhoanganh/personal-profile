import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { useLang } from '@/i18n';
import { href } from '@/router';
import { asset } from '@/asset';
import { album, trips, type AlbumPhoto } from '@/content/album';
import { featured } from '@/content/featured';
import PhotoSlider, { type Slide } from '@/components/PhotoSlider';
import Lightbox from '@/components/Lightbox';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';
import { GlassButton } from '@/components/Glass';

// The card's real width, so the browser picks a file at least that wide times the pixel
// ratio: 78vw on phones; on wider screens a 3:2 card 56vh tall (84vh wide), from 480 to 780px
// (see .photo-slider--home in styles/global.css).
const SIZES = '(max-width: 700px) 78vw, clamp(480px, 84vh, 780px)';
const photos = featured.map((id) => album.find((p) => p.id === id)).filter((p): p is AlbumPhoto => !!p);
const srcSetOf = (p: AlbumPhoto) =>
  [...p.thumbs, [p.large, p.largeW] as const].map(([f, w]) => `${asset(f)} ${w}w`).join(', ');
const tripOf = (p: AlbumPhoto) => trips.find((t) => t.id === p.trip);

// Home: a ring of favourite landscape photos in 3:2 cards, the centred one larger and its
// neighbours peeking in from both sides; after the last photo it carries on to the first.
// Slides on its own slowly (never with reduced motion); the centred card opens the viewer.
export default function FeaturedPhotos() {
  const { t, lang } = useLang();
  const f = t.featured;
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);

  const slides = useMemo<Slide[]>(
    () =>
      photos.map((p) => {
        const trip = tripOf(p);
        return {
          id: p.id,
          src: asset(p.small),
          srcSet: srcSetOf(p),
          alt: p.title[lang],
          aspect: p.aspect,
          title: p.title[lang],
          date: trip && `${trip.name[lang]} · ${trip.date.split('-').reverse().join('/')}`,
        };
      }),
    [lang],
  );

  const step = useCallback((s: number) => {
    setDir(s);
    setOpen((i) => (i === null ? i : (i + s + photos.length) % photos.length));
  }, []);
  const close = useCallback(() => setOpen(null), []);
  const current = open === null ? null : photos[open];

  return (
    <section className="section featured" aria-labelledby="featured-title">
      <Reveal className="featured__head text-pane">
        <p className="eyebrow">{f.eyebrow}</p>
        <h2 id="featured-title" className="doodled">
          {f.title}
          <Doodle kind="heart" />
        </h2>
        <p className="lede">{f.lede}</p>
      </Reveal>

      <Reveal delay={0.1}>
        <PhotoSlider
          className="photo-slider--home"
          slides={slides}
          label={f.title}
          labels={{ prev: t.gallery.prev, next: t.gallery.next, open: t.photography.open, hint: t.photography.swipe }}
          sizes={SIZES}
          autoplay={6000}
          onOpen={(i) => (setDir(0), setOpen(i))}
        />
      </Reveal>

      <Reveal delay={0.15} className="featured__cta">
        <GlassButton href={href('/photography')}>{`${f.cta} →`}</GlassButton>
      </Reveal>

      <AnimatePresence>
        {current && open !== null && (
          <Lightbox
            photo={{
              id: current.id,
              src: asset(current.large),
              hires: current.hires && asset(current.hires),
              thumb: { srcSet: srcSetOf(current), sizes: SIZES },
              alt: current.title[lang],
              aspect: current.aspect,
              color: current.color,
              title: current.title[lang],
            }}
            index={open}
            total={photos.length}
            dir={dir}
            onStep={step}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
