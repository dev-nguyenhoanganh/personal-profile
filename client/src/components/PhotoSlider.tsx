import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

export type Slide = {
  id: string;
  src: string;
  srcSet?: string;
  alt: string;
  aspect: number; // width / height of the photo
  title: string;
  date?: string; // shown at the end of the caption, e.g. 10/2026
  exif?: string[]; // short shooting-info labels: camera, lens, f/, shutter, ISO
  film?: string; // film simulation, shown as a small pill after the exif
};

type Props = {
  slides: Slide[];
  label: string; // accessible name of the whole slider
  labels: { prev: string; next: string; open: string; hint?: string };
  onOpen?: (index: number) => void;
  autoplay?: number; // ms between slides; off by default and always off with reduced motion
  sizes?: string;
  className?: string;
};

// keep very tall or very wide photos from making one card dwarf the rest
const clampAspect = (ar: number) => Math.min(1.8, Math.max(0.8, ar));

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A horizontal photo slider: native scroll-snap so a swipe on a phone feels like any other
// swipe, the centred card is the active one and its neighbours peek in at the edges.
// Buttons, arrow keys and a tap on a neighbour move it; a tap on the active card opens it.
export default function PhotoSlider({
  slides,
  label,
  labels,
  onOpen,
  autoplay,
  sizes = '(max-width: 700px) 80vw, 720px',
  className = '',
}: Props) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [pad, setPad] = useState<[number, number]>([0, 0]);
  const paused = useRef(false);

  const items = () => Array.from(trackRef.current?.children ?? []) as HTMLElement[];

  // side padding so the first and last cards can sit in the middle too
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const els = items();
      if (!els.length) return;
      const w = track.clientWidth;
      setPad([(w - els[0].offsetWidth) / 2, (w - els[els.length - 1].offsetWidth) / 2]);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [slides.length]);

  // the active card is the one whose centre is nearest the middle of the track
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        items().forEach((el, i) => {
          const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
          if (d < bestDist) [best, bestDist] = [i, d];
        });
        setActive(best);
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const go = useCallback(
    (i: number) => {
      const track = trackRef.current;
      const el = items()[(i + slides.length) % slides.length];
      if (!track || !el) return;
      track.scrollTo({
        left: el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2,
        behavior: reducedMotion() ? 'auto' : 'smooth',
      });
    },
    [slides.length],
  );

  useEffect(() => {
    if (!autoplay || reducedMotion()) return;
    const id = window.setInterval(() => {
      if (!paused.current && document.visibilityState === 'visible') go(active + 1);
    }, autoplay);
    return () => window.clearInterval(id);
  }, [autoplay, active, go]);

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    go(active + step);
  };

  const pause = (v: boolean) => () => (paused.current = v);

  return (
    <section
      className={`photo-slider ${className}`}
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKey}
      onPointerEnter={pause(true)}
      onPointerLeave={pause(false)}
      onFocus={pause(true)}
      onBlur={pause(false)}
      onTouchStart={pause(true)}>
      <ul
        ref={trackRef}
        className="photo-slider__track"
        style={{ paddingInline: `${pad[0]}px ${pad[1]}px` }}>
        {slides.map((s, i) => (
          <li
            key={s.id}
            className="photo-slider__slide"
            data-active={i === active || undefined}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
            style={{ '--ar': clampAspect(s.aspect) } as CSSProperties}>
            <button
              type="button"
              className="photo-slider__card"
              tabIndex={i === active ? 0 : -1}
              aria-label={i === active ? `${labels.open}: ${s.title}` : s.title}
              onClick={() => (i === active ? onOpen?.(i) : go(i))}>
              <img
                className="photo-slider__img"
                src={s.src}
                srcSet={s.srcSet}
                sizes={sizes}
                alt={s.alt}
                loading={i < 2 ? 'eager' : 'lazy'}
                draggable={false}
              />
              {/* the info sits on the bottom of the photo, over a soft dark gradient */}
              <span className="photo-slider__info">
                <span className="photo-slider__caption">
                  {s.title} {s.date && <span>{s.date}</span>}
                </span>
                {(s.exif?.length || s.film) && (
                  <span className="photo-slider__exif">
                    {s.exif?.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                    {s.film && <span className="photo-slider__film">{s.film}</span>}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="photo-slider__controls">
        <button type="button" className="glass photo-slider__btn" onClick={() => go(active - 1)} aria-label={labels.prev}>
          ←
        </button>
        <p className="photo-slider__count" aria-live="polite">
          {active + 1} / {slides.length}
          {labels.hint && <span className="photo-slider__hint">{labels.hint}</span>}
        </p>
        <button type="button" className="glass photo-slider__btn" onClick={() => go(active + 1)} aria-label={labels.next}>
          →
        </button>
      </div>
    </section>
  );
}
