import { useCallback, useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'motion/react';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import { WIDE } from '@/hooks/useMedia';
import { tall, wide, YEAR_BOX, YEAR_PATH, type StoryPhoto } from '@/content/story2026';
import DriftRow from '@/components/DriftRow';
import Lightbox from '@/components/Lightbox';

// The story's own pace: 153px per second on its 1080px frame, the same for both rows. A wide
// photo is 434 of those px tall, so a row's height on screen gives the scale.
const PACE = 153 / 434;

const file = (id: string, w: number) => asset(`images/story-2026/${id}-${w}.webp`);
const srcSet = (id: string, widths: readonly number[]) => widths.map((w) => `${file(id, w)} ${w}w`).join(', ');

// the lower row runs to the right, so its photos stand in reverse to arrive in story order
const ROWS = [
  { name: 'wide', photos: wide, widths: [420, 840], full: 1800, aspect: 3 / 2, sizes: '400px', dir: -1 },
  { name: 'tall', photos: [...tall].reverse(), widths: [300, 600], full: 1200, aspect: 2 / 3, sizes: '270px', dir: 1 },
] as const;
// the viewer steps through both rows in the order they stand on the screen
const ALL = ROWS.flatMap((row) => row.photos.map((photo) => ({ photo, row })));

// Home: the "2026" story, a year of photos in two rows that pass each other for ever over the
// maple leaves (on wide screens, over a boardwalk in autumn). They rest under the mouse, under a
// finger and while the keyboard is on them, and set off again by themselves as soon as it is gone.
// Only the button stops them for good. A tap opens the photo large. The stage fills the screen and
// stays there for a short scroll.
export default function YearStory() {
  const { t, lang } = useLang();
  const y = t.year;
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [stopped, setStopped] = useState(false);
  // why the rows stand still; read by every frame, so not state
  const held = useRef({ stopped: false, hover: false, focus: false, hand: false, open: false });
  const still = useRef(false);
  const hold = (why: Partial<typeof held.current>) => {
    Object.assign(held.current, why);
    still.current = Object.values(held.current).some(Boolean);
  };
  const stop = (on: boolean) => {
    hold({ stopped: on });
    setStopped(on);
  };

  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);
  const view = (i: number) => {
    hold({ open: true });
    setDir(0);
    setOpen(i);
  };
  const step = useCallback((n: number) => {
    setDir(n);
    setOpen((i) => (i === null ? i : (i + n + ALL.length) % ALL.length));
  }, []);
  const close = useCallback(() => {
    held.current.open = false;
    still.current = Object.values(held.current).some(Boolean);
    setOpen(null);
  }, []);
  const shown = open === null ? null : ALL[open];

  // the photos only start to load when the reader comes close
  useEffect(() => {
    // TODO: remove once seen on an iPhone: ?nen=2 and ?nen=3 show other ways to layer the background
    ref.current!.dataset.nen = new URLSearchParams(window.location.search).get('nen') ?? '1';
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: '900px 0px' },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  const speed = (dir: number) => () => dir * PACE * (ref.current?.querySelector('li')?.clientHeight ?? 0);
  const mouse = (hover: boolean) => (e: PointerEvent) => {
    if (e.pointerType === 'mouse') hold({ hover });
  };

  const photo = (p: StoryPhoto, row: (typeof ROWS)[number], first: number, i: number) => (
    <li key={p.id} className="year__photo">
      {near && (
        // not a tab stop, or the keyboard would walk through 34 of them: Enter on the row opens one
        <button
          type="button"
          className="year__open"
          tabIndex={-1}
          aria-label={`${t.photography.open}: ${p.alt[lang]}`}
          onClick={() => view(first + i)}>
          <img
            src={file(p.id, row.widths[0])}
            srcSet={srcSet(p.id, row.widths)}
            sizes={row.sizes}
            alt=""
            decoding="async"
            draggable={false}
          />
        </button>
      )}
    </li>
  );

  return (
    <section ref={ref} className="year" aria-labelledby="year-title">
      {/* its own layer: the page's falling leaves pass between it and the photos */}
      <div className="year__back">
        {near && (
          <picture>
            <source media={WIDE} srcSet={srcSet('autumn-boardwalk', [1200, 2000])} sizes="1540px" />
            {/* upright screens: the same leaves at their own size, with more sky above them */}
            <source media="(orientation: portrait)" srcSet={srcSet('maple-tall', [900, 1440])} sizes="max(100vw, 52vh)" />
            <img
              className="year__sky"
              src={file('maple-sky', 1200)}
              srcSet={srcSet('maple-sky', [1200, 2000])}
              sizes="(max-width: 700px) 240vw, 100vw"
              alt=""
            />
          </picture>
        )}
      </div>

      <div className="year__stage">
        <div className="year__head">
          <h2 id="year-title" className="year__thanks">
            {y.thanks}
          </h2>
          <svg className="year__number" viewBox={YEAR_BOX} role="img" aria-label="2026">
            <path fillRule="evenodd" d={YEAR_PATH} />
          </svg>
        </div>

        <div
          className="year__rows"
          onPointerEnter={mouse(true)}
          onPointerLeave={mouse(false)}
          onFocus={(e: FocusEvent) => hold({ focus: e.target.matches(':focus-visible') })}
          onBlur={() => hold({ focus: false })}>
          {ROWS.map((row, r) => (
            <DriftRow
              key={row.name}
              label={y[row.name]}
              className={`year__row--${row.name}`}
              speed={speed(row.dir)}
              from={row.dir > 0 ? 'end' : 'start'}
              still={still}
              onHold={(hand) => hold({ hand })}
              onPick={(i) => view(r * wide.length + i)}>
              {row.photos.map((p, i) => photo(p, row, r * wide.length, i))}
            </DriftRow>
          ))}
        </div>

        <div className="year__foot">
          <button
            type="button"
            className="year__toggle"
            aria-label={stopped ? y.play : y.pause}
            onClick={() => stop(!stopped)}>
            <svg viewBox="0 0 18 18" aria-hidden="true">
              {stopped ? <path d="M5 2.5v13l10.5-6.5z" /> : <path d="M4 3h3.5v12H4zM10.5 3H14v12h-3.5z" />}
            </svg>
          </button>
        </div>
      </div>
      {near &&
        createPortal(
          <AnimatePresence>
            {shown && open !== null && (
              <Lightbox
                photo={{
                  id: `2026-${shown.photo.id}`,
                  src: file(shown.photo.id, shown.row.full),
                  thumb: { srcSet: srcSet(shown.photo.id, shown.row.widths), sizes: shown.row.sizes },
                  alt: shown.photo.alt[lang],
                  aspect: shown.row.aspect,
                  title: shown.photo.alt[lang],
                }}
                index={open}
                total={ALL.length}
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
