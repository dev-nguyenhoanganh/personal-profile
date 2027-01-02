import { useCallback, useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import { album, type AlbumPhoto } from '@/content/album';
import { aboutLead, aboutPhotos } from '@/content/about-photos';
import DriftRow from '@/components/DriftRow';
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
  tabIndex,
  onOpen,
}: {
  photo: AlbumPhoto;
  className: string;
  sizes: string;
  tabIndex?: number;
  onOpen: () => void;
}) {
  const { lang, t } = useLang();
  const title = photo.title[lang];
  return (
    <figure className={className}>
      <button
        type="button"
        className="about__zoom"
        tabIndex={tabIndex}
        onClick={onOpen}
        aria-label={`${t.photography.open}: ${title}`}>
        <img
          src={asset(photo.small)}
          srcSet={srcSetOf(photo)}
          sizes={sizes}
          alt={title}
          loading="lazy"
          decoding="async"
          draggable={false}
          style={{ aspectRatio: photo.aspect < 1 ? '4 / 5' : '3 / 2', backgroundColor: photo.color }}
        />
      </button>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

// twice over, so the column is longer than any screen: a tall, narrow one shows a whole round at once
const REEL = [...picks, ...picks];
const PACE = -32; // px per second, upwards; slow enough to read beside

// On wide screens the photos run up beside the text in one endless column that stays on screen
// while the text goes by. It rests under the mouse, while the keyboard is on it and while a photo
// is open; the button stops it for good.
function Reel({ viewing, onOpen }: { viewing: boolean; onOpen: (i: number) => void }) {
  const { t } = useLang();
  const [stopped, setStopped] = useState(false);
  // why the column stands still; read by every frame, so not state
  const held = useRef({ stopped: false, hover: false, focus: false, hand: false, open: false });
  const still = useRef(false);
  const hold = useCallback((why: Partial<typeof held.current>) => {
    Object.assign(held.current, why);
    still.current = Object.values(held.current).some(Boolean);
  }, []);
  useEffect(() => hold({ open: viewing }), [viewing, hold]);
  const mouse = (hover: boolean) => (e: PointerEvent) => {
    if (e.pointerType === 'mouse') hold({ hover });
  };
  const toggle = () => {
    hold({ stopped: !stopped });
    setStopped(!stopped);
  };
  return (
    <div className="about__photos">
      <div className="about__reel">
        <div
          className="about__window"
          onPointerEnter={mouse(true)}
          onPointerLeave={mouse(false)}
          onFocus={(e: FocusEvent) => hold({ focus: e.target.matches(':focus-visible') })}
          onBlur={() => hold({ focus: false })}>
          <DriftRow
            axis="y"
            label={t.about.photos}
            speed={() => PACE}
            still={still}
            onHold={(hand) => hold({ hand })}
            onPick={(i) => onOpen(indexOf(REEL[i].photo))}>
            {REEL.map(({ photo }, i) => (
              <li key={i} className="about__slide" aria-hidden={i >= picks.length || undefined}>
                {/* not a tab stop: Enter on the column opens the photo in the middle */}
                <Photo
                  photo={photo}
                  className="about__float"
                  sizes="(min-width: 761px) min(34vw, 520px), 1px"
                  tabIndex={-1}
                  onOpen={() => onOpen(indexOf(photo))}
                />
              </li>
            ))}
          </DriftRow>
        </div>
        <button
          type="button"
          className="photo-toggle about__toggle"
          aria-label={stopped ? t.year.play : t.year.pause}
          onClick={toggle}>
          <svg viewBox="0 0 18 18" aria-hidden="true">
            {stopped ? <path d="M5 2.5v13l10.5-6.5z" /> : <path d="M4 3h3.5v12H4zM10.5 3H14v12h-3.5z" />}
          </svg>
        </button>
      </div>
    </div>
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
  let n = -1;
  return (
    <section className="about" aria-label={t.about.label}>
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
      <Reel viewing={open !== null} onOpen={openAt} />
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
