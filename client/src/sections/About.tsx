import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import { album, type AlbumPhoto } from '@/content/album';
import { aboutPhotos } from '@/content/about-photos';

type Pick = { photo: AlbumPhoto; after: number };
const picks: Pick[] = aboutPhotos
  .map(({ id, after }) => ({ photo: album.find((p) => p.id === id), after }))
  .filter((p): p is Pick => !!p.photo);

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

function Photo({ photo, className, sizes }: { photo: AlbumPhoto; className: string; sizes: string }) {
  const { lang } = useLang();
  const title = photo.title[lang];
  const srcSet = [...photo.thumbs.map(([src, w]) => `${asset(src)} ${w}w`), `${asset(photo.large)} ${photo.largeW}w`].join(', ');
  return (
    <figure className={className}>
      <img
        src={asset(photo.small)}
        srcSet={srcSet}
        sizes={sizes}
        alt={title}
        loading="lazy"
        decoding="async"
        style={{ aspectRatio: photo.aspect < 1 ? '4 / 5' : '3 / 2', backgroundColor: photo.color }}
      />
      <figcaption>{title}</figcaption>
    </figure>
  );
}

// On wide screens the photos drift beside the text in two staggered columns, each at its own pace.
function Column({ items, y }: { items: Pick[]; y?: MotionValue<number> }) {
  return (
    <motion.div className="about__col" style={y ? { y } : undefined}>
      {items.map(({ photo }) => (
        <Photo key={photo.id} photo={photo} className="about__float" sizes="(min-width: 761px) 18vw, 1px" />
      ))}
    </motion.div>
  );
}

// The rest of the hello, on a pane of liquid glass that scrolls over the pinned intro photo:
// who I am, in my own words, with a few bright photos from the album.
export default function About() {
  const { t } = useLang();
  const parts = t.about.parts;
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yA = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yB = useTransform(scrollYProgress, [0, 1], [180, -120]);
  let n = -1;
  return (
    <section ref={ref} className="about" aria-label={t.about.label}>
      <div className="about__glass">
        {parts.map((part, pi) => (
          <div className="about__part" key={pi}>
            {part.map((text, i) => {
              n += 1;
              const at = n;
              return (
                <div className="about__item" key={i}>
                  <Line text={text} />
                  {picks
                    .filter((p) => p.after === at)
                    .map(({ photo }) => (
                      <Photo key={photo.id} photo={photo} className="about__inline" sizes="(max-width: 760px) 90vw, 1px" />
                    ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="about__photos">
        <Column items={picks.filter((_, i) => i % 2 === 0)} y={reduced ? undefined : yA} />
        <Column items={picks.filter((_, i) => i % 2 === 1)} y={reduced ? undefined : yB} />
      </div>
    </section>
  );
}
