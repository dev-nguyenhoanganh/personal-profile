import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Photo } from '@/content/copy';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import Reveal from '@/components/Reveal';

// Three frames from trips around Japan. Clicking one expands it with a shared-element
// transition; Escape or a click closes it.
export default function Photography() {
  const { t } = useLang();
  const photos = t.photography.photos;
  const [open, setOpen] = useState<Photo | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section id="photography" className="section photography" aria-labelledby="photo-title">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">{t.photography.eyebrow}</p>
          <h2 id="photo-title">{t.photography.title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">{t.photography.lede}</p>
        </Reveal>
      </div>

      <div className="gallery">
        {photos.map((p, i) => (
          <Reveal key={p.src} delay={i * 0.1} className={`gallery__cell gallery__cell--${i}`}>
            <motion.button
              type="button"
              className="frame"
              layoutId={`photo-${p.src}`}
              onClick={() => setOpen(p)}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              aria-label={`${t.photography.open}: ${p.place}`}>
              <img src={asset(p.src)} alt={p.alt} loading="lazy" style={{ aspectRatio: p.aspect }} />
            </motion.button>
            <p className="caption">
              {p.place} <span>{p.date}</span>
            </p>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={open.place}
            onClick={() => setOpen(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}>
            <motion.figure layoutId={`photo-${open.src}`} className="lightbox__figure">
              <img src={asset(open.srcLarge)} alt={open.alt} style={{ aspectRatio: open.aspect }} />
            </motion.figure>
            <p className="lightbox__caption">
              {open.place} · {open.date} <span>{t.photography.close}</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
