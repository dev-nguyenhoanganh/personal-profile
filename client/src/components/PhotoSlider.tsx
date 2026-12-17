import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { flushSync } from 'react-dom';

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

// the slides are drawn three times in a row; the middle copy is the "real" one
const COPIES = 3;
// how long the track must stay still before a jump back to the middle copy
const SETTLE_MS = 140;

// A horizontal photo slider that loops: native scroll-snap so a swipe on a phone feels like
// any other swipe, the centred card is the active one and its neighbours peek in at the edges.
// The slides sit in three copies, so the first photo has the last one on its left; when the
// track comes to rest in an outer copy it jumps, without animation, to the same photo in the
// middle copy, so the ring never runs out. Buttons, arrow keys and a tap on a neighbour move
// it; a tap on the active card opens it.
export default function PhotoSlider({
  slides,
  label,
  labels,
  onOpen,
  autoplay,
  sizes = '(max-width: 700px) 80vw, 720px',
  className = '',
}: Props) {
  const n = slides.length;
  const trackRef = useRef<HTMLUListElement>(null);
  // position among all the drawn cards (0 .. 3n-1); the photo shown is pos % n
  const [pos, setPos] = useState(n);
  const [jumping, setJumping] = useState(false);
  const paused = useRef(false);
  const touching = useRef(false);
  const posRef = useRef(pos);
  posRef.current = pos;

  const items = () => Array.from(trackRef.current?.children ?? []) as HTMLElement[];
  const active = ((pos % n) + n) % n;

  // scroll so card i sits in the middle of the track
  const centre = useCallback((i: number, smooth: boolean) => {
    const track = trackRef.current;
    const el = items()[i];
    if (!track || !el) return;
    track.scrollTo({
      left: el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2,
      behavior: smooth && !reducedMotion() ? 'smooth' : 'instant',
    });
  }, []);

  // start on the first photo of the middle copy, and keep the active card centred on resize
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    centre(posRef.current, false);
    const ro = new ResizeObserver(() => centre(posRef.current, false));
    ro.observe(track);
    return () => ro.disconnect();
  }, [n, centre]);

  // the active card is the one whose centre is nearest the middle of the track; once the
  // track is still (and no finger is on it), a card in an outer copy hands over to its twin
  // in the middle copy
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !n) return;
    let frame = 0;
    let timer = 0;
    const nearest = () => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      items().forEach((el, i) => {
        const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
        if (d < bestDist) [best, bestDist] = [i, d];
      });
      return best;
    };
    const settle = () => {
      window.clearTimeout(timer);
      if (touching.current) return;
      const i = nearest();
      if (i >= n && i < 2 * n) return;
      const twin = i < n ? i + n : i - n;
      // no transitions for the swap, so the twin does not fade or grow in
      setJumping(true);
      flushSync(() => setPos(twin));
      centre(twin, false);
      requestAnimationFrame(() => requestAnimationFrame(() => setJumping(false)));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setPos(nearest()));
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, SETTLE_MS);
    };
    const onTouch = (down: boolean) => () => {
      touching.current = down;
      if (!down) {
        window.clearTimeout(timer);
        timer = window.setTimeout(settle, SETTLE_MS);
      }
    };
    const start = onTouch(true);
    const end = onTouch(false);
    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('scrollend', settle);
    track.addEventListener('touchstart', start, { passive: true });
    track.addEventListener('touchend', end);
    track.addEventListener('touchcancel', end);
    return () => {
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('scrollend', settle);
      track.removeEventListener('touchstart', start);
      track.removeEventListener('touchend', end);
      track.removeEventListener('touchcancel', end);
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [n, centre]);

  const go = useCallback((i: number) => centre(Math.max(0, Math.min(COPIES * n - 1, i)), true), [n, centre]);

  useEffect(() => {
    if (!autoplay || reducedMotion()) return;
    const id = window.setInterval(() => {
      if (!paused.current && document.visibilityState === 'visible') go(posRef.current + 1);
    }, autoplay);
    return () => window.clearInterval(id);
  }, [autoplay, go]);

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    go(pos + step);
  };

  const pause = (v: boolean) => () => (paused.current = v);
  const cards = Array.from({ length: COPIES }, () => slides).flat();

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
      <ul ref={trackRef} className="photo-slider__track" data-jumping={jumping || undefined}>
        {cards.map((s, i) => {
          const real = i % n;
          const isActive = i === pos;
          // only the middle copy is read out; the outer copies are there for the loop
          const clone = (i < n || i >= 2 * n) && !isActive;
          return (
            <li
              key={`${Math.floor(i / n)}-${s.id}`}
              className="photo-slider__slide"
              data-active={isActive || undefined}
              aria-hidden={clone || undefined}
              aria-roledescription="slide"
              aria-label={`${real + 1} / ${n}`}
              style={{ '--ar': clampAspect(s.aspect) } as CSSProperties}>
              <button
                type="button"
                className="photo-slider__card"
                tabIndex={isActive ? 0 : -1}
                aria-label={isActive ? `${labels.open}: ${s.title}` : s.title}
                onClick={() => (isActive ? onOpen?.(real) : go(i))}>
                <img
                  className="photo-slider__img"
                  src={s.src}
                  srcSet={s.srcSet}
                  sizes={sizes}
                  alt={clone ? '' : s.alt}
                  loading={Math.abs(i - n) <= 1 || i === 2 * n - 1 ? 'eager' : 'lazy'}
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
          );
        })}
      </ul>

      <div className="photo-slider__controls">
        <button type="button" className="glass photo-slider__btn" onClick={() => go(pos - 1)} aria-label={labels.prev}>
          ←
        </button>
        <p className="photo-slider__count" aria-live="polite">
          {active + 1} / {n}
          {labels.hint && <span className="photo-slider__hint">{labels.hint}</span>}
        </p>
        <button type="button" className="glass photo-slider__btn" onClick={() => go(pos + 1)} aria-label={labels.next}>
          →
        </button>
      </div>
    </section>
  );
}
