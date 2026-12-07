import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gallery } from '@/content/gallery';
import { useLang } from '@/i18n';
import { useZoom } from '@/hooks/useZoom';
import PhotoInfo from '@/components/PhotoInfo';
import { asset } from '@/asset';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';
import { GlassButton } from '@/components/Glass';
import { href } from '@/router';
import { album } from '@/content/album';

// a slightly different tilt for each print, like photos pinned to a wall
const tilts = [-2.4, 1.8, -1.2, 2.6, -2, 1.1, -1.6, 2.2];

const src = (name: string, w: number) => asset(`images/${name}-${w}.webp`);

// Landscape gallery: a masonry wall that reveals as you scroll, and a lightbox with a
// shared-element zoom, arrow-key / button navigation and a crossfade between photos.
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
  const zoom = useZoom<HTMLElement, HTMLDivElement>(current ? current.name : null);
  const { zoomIn, zoomOut, reset } = zoom;

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === '+' || e.key === '=') zoomIn();
      if (e.key === '-') zoomOut();
      if (e.key === '0') reset();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, go, zoomIn, zoomOut, reset]);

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
            <GlassButton href={href('/album')} variant="primary">
              {t.album.cta} · {album.length} {t.gallery.count} →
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
                  srcSet={`${src(ph.name, ph.small)} ${ph.small}w, ${src(ph.name, ph.large)} ${ph.large}w`}
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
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
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.place[lang]}
            onClick={() => setOpen(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}>
            <motion.figure
              ref={zoom.stageRef}
              className="lightbox__figure"
              data-zoomed={zoom.zoomed || undefined}
              data-dragging={zoom.dragging || undefined}
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <div ref={zoom.contentRef} className="lightbox__zoom" style={zoom.style}>
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.img
                    key={current.name}
                    src={src(current.name, current.large)}
                    alt={current.alt[lang]}
                    style={{ aspectRatio: current.aspect }}
                    initial={{ opacity: 0, x: dir * 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir * -60 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
              </div>
            </motion.figure>
            <PhotoInfo id={current.name} />
            <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="glass lightbox__btn" onClick={() => go(-1)} aria-label={t.gallery.prev}>
                ←
              </button>
              <p className="lightbox__caption">
                {current.place[lang]} · {open + 1}/{gallery.length}
                <span>{t.gallery.hint}</span>
              </p>
              <button type="button" className="glass lightbox__btn" onClick={() => go(1)} aria-label={t.gallery.next}>
                →
              </button>
              <button
                type="button"
                className="glass lightbox__btn"
                onClick={zoom.zoomOut}
                disabled={!zoom.canZoomOut}
                aria-label={t.gallery.zoomOut}>
                −
              </button>
              <button
                type="button"
                className="glass lightbox__btn"
                onClick={zoom.zoomIn}
                disabled={!zoom.canZoomIn}
                aria-label={t.gallery.zoomIn}>
                +
              </button>
              <button
                type="button"
                className="glass lightbox__btn"
                onClick={() => setOpen(null)}
                aria-label={t.gallery.close}>
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
