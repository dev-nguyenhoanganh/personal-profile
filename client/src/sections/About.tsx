import { useCallback, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import { album, type AlbumPhoto } from '@/content/album';
import { aboutLead, aboutPhotos } from '@/content/about-photos';
import Lightbox from '@/components/Lightbox';

type Pick = { photo: AlbumPhoto; after: number; phone: boolean };
const picks: Pick[] = aboutPhotos
  .map(({ id, after, phone }) => ({ photo: album.find((p) => p.id === id), after, phone: !!phone }))
  .filter((p): p is Pick => !!p.photo);
// what the viewer steps through: the opening photo first, then the rest
const shown: AlbumPhoto[] = [aboutLead, ...picks.map((p) => p.photo)];
const indexOf = (photo: AlbumPhoto) => shown.findIndex((p) => p.id === photo.id);
const srcSetOf = (p: AlbumPhoto) =>
  [...p.thumbs.map(([src, w]) => `${asset(src)} ${w}w`), `${asset(p.large)} ${p.largeW}w`].join(', ');

// One paragraph of the hello. It fades up as it scrolls into view; the pane itself moves
// over the pinned photo, which gives the parallax.
function Line({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0.25, 1, 1, 0.5]);
  return (
    <motion.p ref={ref} className="about__line" style={reduced ? undefined : { opacity }}>
      {text}
    </motion.p>
  );
}

function Photo({
  photo,
  className,
  sizes,
  onOpen,
}: {
  photo: AlbumPhoto;
  className: string;
  sizes: string;
  onOpen: () => void;
}) {
  const { lang, t } = useLang();
  const title = photo.title[lang];
  return (
    <figure className={className}>
      <button type="button" className="about__zoom" onClick={onOpen} aria-label={`${t.photography.open}: ${title}`}>
        <img
          src={asset(photo.small)}
          srcSet={srcSetOf(photo)}
          sizes={sizes}
          alt={title}
          loading="lazy"
          decoding="async"
          style={{ aspectRatio: photo.aspect < 1 ? '4 / 5' : '3 / 2', backgroundColor: photo.color }}
        />
      </button>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

// On wide screens the photos drift beside the text in two staggered columns, each at its own pace.
function Column({ items, y, onOpen }: { items: Pick[]; y?: MotionValue<number>; onOpen: (i: number) => void }) {
  return (
    <motion.div className="about__col" style={y ? { y } : undefined}>
      {items.map(({ photo }) => (
        <Photo
          key={photo.id}
          photo={photo}
          className="about__float"
          sizes="(min-width: 761px) 18vw, 1px"
          onOpen={() => onOpen(indexOf(photo))}
        />
      ))}
    </motion.div>
  );
}

// The rest of the hello, on a pane of liquid glass that scrolls over the pinned intro photo:
// who I am, in my own words, with a few bright photos from the album.
export default function About() {
  const { t, lang } = useLang();
  const parts = t.about.parts;
  // tapping a photo opens it in the same viewer as the album, where it can be zoomed in
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);
  const step = useCallback((s: number) => {
    setDir(s);
    setOpen((i) => (i === null ? i : (i + s + shown.length) % shown.length));
  }, []);
  const close = useCallback(() => setOpen(null), []);
  const current = open === null ? null : shown[open];
  const openAt = (i: number) => (setDir(0), setOpen(i));
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yA = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yB = useTransform(scrollYProgress, [0, 1], [180, -120]);
  let n = -1;
  return (
    <section ref={ref} className="about" aria-label={t.about.label}>
      <div className="about__glass">
        <Photo
          photo={aboutLead}
          className="about__inline about__lead"
          sizes="(max-width: 760px) 100vw, 640px"
          onOpen={() => openAt(0)}
        />
        {parts.map((part, pi) => (
          <div className="about__part" key={pi}>
            {part.map((text, i) => {
              n += 1;
              const at = n;
              return (
                <div className="about__item" key={i}>
                  <Line text={text} />
                  {picks
                    .filter((p) => p.phone && p.after === at)
                    .map(({ photo }) => (
                      <Photo
                        key={photo.id}
                        photo={photo}
                        className="about__inline"
                        sizes="(max-width: 760px) 90vw, 1px"
                        onOpen={() => openAt(indexOf(photo))}
                      />
                    ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="about__photos">
        <Column items={picks.filter((_, i) => i % 2 === 0)} y={reduced ? undefined : yA} onOpen={openAt} />
        <Column items={picks.filter((_, i) => i % 2 === 1)} y={reduced ? undefined : yB} onOpen={openAt} />
      </div>
      {/* rendered on <body>: the intro wrapper is its own stacking context and would keep the
          viewer under the top bar */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {current && open !== null && (
              <Lightbox
                photo={{
                  id: current.id,
                  src: asset(current.large),
                  hires: current.hires && asset(current.hires),
                  thumb: { srcSet: srcSetOf(current), sizes: '(max-width: 760px) 90vw, 18vw' },
                  alt: current.title[lang],
                  aspect: current.aspect,
                  color: current.color,
                  title: current.title[lang],
                }}
                index={open}
                total={shown.length}
                dir={dir}
                onStep={step}
                onClose={close}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
