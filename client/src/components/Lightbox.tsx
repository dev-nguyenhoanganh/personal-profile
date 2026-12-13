import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import { useLang } from '@/i18n';
import { useZoom } from '@/hooks/useZoom';
import { FILM_SIM, exifItems, exifOf } from '@/content/exif';

export type LightboxPhoto = {
  id: string; // also the key for its shooting info
  src: string; // the viewer size
  hires?: string; // sharper file, fetched only once the photo is zoomed in
  thumb: { srcSet: string; sizes: string }; // same as the grid, so it comes straight from the cache
  alt: string;
  aspect: number; // width / height
  color?: string;
  title: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;
const NUDGE = 60; // px a photo slides in / out by when changed with a button or a key

// The next photo comes in from the side the old one leaves towards. After a swipe it slides the
// whole frame, carrying on from where the finger let go of the old one.
type Slide = { dir: number; dist: number };
const slide: Variants = {
  enter: ({ dir, dist }: Slide) => ({ opacity: 0, x: dir * dist }),
  exit: ({ dir, dist }: Slide) => ({ opacity: 0, x: dir * -dist }),
};

// Three layers, smallest first: the grid thumbnail (already cached) shows at once, blurred;
// the viewer-size file fades in over it when it has loaded; the hi-res file is only requested
// after the first zoom, and fades in over both.
function ProgressivePhoto({ photo, zoomed }: { photo: LightboxPhoto; zoomed: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const [wantHires, setWantHires] = useState(false);
  const [hiresLoaded, setHiresLoaded] = useState(false);
  if (zoomed && photo.hires && !wantHires) setWantHires(true);
  return (
    <>
      <img
        className="lightbox__thumb"
        srcSet={photo.thumb.srcSet}
        sizes={photo.thumb.sizes}
        alt=""
        aria-hidden="true"
        data-hidden={loaded || undefined}
      />
      <img
        className="lightbox__main"
        src={photo.src}
        alt={photo.alt}
        decoding="async"
        onLoad={() => setLoaded(true)}
        data-loaded={loaded || undefined}
      />
      {wantHires && (
        <img
          className="lightbox__hires"
          src={photo.hires}
          alt=""
          aria-hidden="true"
          decoding="async"
          onLoad={() => setHiresLoaded(true)}
          data-loaded={hiresLoaded || undefined}
        />
      )}
    </>
  );
}

// Full-screen photo viewer shared by the Album and Photography pages: the photo fills the
// screen (whole, never cropped), its title and shooting info sit on a soft gradient along
// the bottom edge of the photo, and it zooms / pans (see useZoom). The fullscreen button
// uses the Fullscreen API where the browser supports it.
export default function Lightbox({
  photo,
  index,
  total,
  dir,
  onStep,
  onClose,
}: {
  photo: LightboxPhoto;
  index: number;
  total: number;
  dir: number;
  onStep: (step: number) => void;
  onClose: () => void;
}) {
  const { t } = useLang();
  const g = t.gallery;
  const [dist, setDist] = useState(NUDGE);
  const step = useCallback(
    (n: number) => {
      setDist(NUDGE);
      onStep(n);
    },
    [onStep],
  );
  // a swipe on a phone: the finger was already dragging the photo, so it slides a full frame
  const zoom = useZoom<HTMLElement, HTMLDivElement, HTMLDivElement>(photo.id, (n) => {
    setDist(zoom.stageRef.current?.offsetWidth ?? NUDGE);
    onStep(n);
  });
  const reduced = useReducedMotion();
  const rootRef = zoom.surfaceRef;
  const { zoomIn, zoomOut, reset } = zoom;
  const [isFull, setIsFull] = useState(false);
  const canFull = typeof document !== 'undefined' && document.fullscreenEnabled;

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else rootRef.current?.requestFullscreen().catch(() => {});
  }, [rootRef]);

  useEffect(() => {
    const onChange = () => setIsFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === '+' || e.key === '=') zoomIn();
      if (e.key === '-') zoomOut();
      if (e.key === '0') reset();
      if (e.key === 'f' || e.key === 'F') toggleFull();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, step, zoomIn, zoomOut, reset, toggleFull]);

  const exif = exifOf(photo.id);
  const stop = (e: { stopPropagation: () => void }) => e.stopPropagation();

  return (
    <motion.div
      ref={rootRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}>
      <motion.figure
        ref={zoom.stageRef}
        className="lightbox__figure"
        data-zoomed={zoom.zoomed || undefined}
        data-dragging={zoom.dragging || undefined}
        style={{ '--ar': photo.aspect } as CSSProperties}
        onClick={stop}
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.97, opacity: 0 }}
        transition={{ duration: 0.35, ease: EASE }}>
        <div ref={zoom.contentRef} className="lightbox__zoom" style={zoom.style}>
          <AnimatePresence initial={false} mode="popLayout" custom={{ dir, dist } satisfies Slide}>
            <motion.div
              key={photo.id}
              className="lightbox__photo"
              style={{ aspectRatio: photo.aspect, background: photo.color }}
              custom={{ dir, dist } satisfies Slide}
              variants={slide}
              initial="enter"
              // follows the finger while swiping (not with reduced motion), then eases back
              animate={{ opacity: 1, x: reduced ? 0 : zoom.swipe }}
              exit="exit"
              transition={zoom.swiping ? { duration: 0 } : { duration: 0.45, ease: EASE }}>
              <ProgressivePhoto photo={photo} zoomed={zoom.zoomed} />
            </motion.div>
          </AnimatePresence>
        </div>
        <figcaption className="lightbox__info" data-zoom-ignore>
          <p className="lightbox__title">
            {photo.title}
            <span>
              {index + 1}/{total}
            </span>
          </p>
          {exif && (
            <ul className="lightbox__exif">
              {exifItems(exif).map((x) => (
                <li key={x}>{x}</li>
              ))}
              <li className="lightbox__film">{FILM_SIM}</li>
            </ul>
          )}
        </figcaption>
      </motion.figure>

      <button
        type="button"
        className="glass lightbox__btn lightbox__nav lightbox__nav--prev"
        onClick={(e) => (stop(e), step(-1))}
        aria-label={g.prev}>
        ←
      </button>
      <button
        type="button"
        className="glass lightbox__btn lightbox__nav lightbox__nav--next"
        onClick={(e) => (stop(e), step(1))}
        aria-label={g.next}>
        →
      </button>

      <div className="lightbox__tools" onClick={stop}>
        <button
          type="button"
          className="glass lightbox__btn"
          onClick={zoomOut}
          disabled={!zoom.canZoomOut}
          aria-label={g.zoomOut}>
          −
        </button>
        <button
          type="button"
          className="glass lightbox__btn"
          onClick={zoomIn}
          disabled={!zoom.canZoomIn}
          aria-label={g.zoomIn}>
          +
        </button>
        {canFull && (
          <button
            type="button"
            className="glass lightbox__btn"
            onClick={toggleFull}
            aria-pressed={isFull}
            aria-label={isFull ? g.exitFullscreen : g.fullscreen}>
            {isFull ? '⤡' : '⤢'}
          </button>
        )}
        <button type="button" className="glass lightbox__btn" onClick={onClose} aria-label={g.close}>
          ✕
        </button>
      </div>
    </motion.div>
  );
}
