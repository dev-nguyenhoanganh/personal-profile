import { useLang } from '@/i18n';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';
import { GlassButton } from '@/components/Glass';
import { album } from '@/content/album';
import AlbumSection from '@/components/AlbumSection';
import NextChapter from '@/components/NextChapter';

// Photography: a short intro, then the full trip-by-trip album with its own lightbox.
// The favourite photos live in the home page slider.
export default function Gallery() {
  const { t } = useLang();
  const p = t.photography;

  return (
    <>
      <main id="main" className="section page gallery-page" aria-labelledby="gallery-title">
        <div className="section__head text-pane">
          <Reveal>
            <p className="eyebrow">{p.eyebrow}</p>
            <h1 id="gallery-title" className="page__title doodled">
              {p.title}
              <Doodle kind="heart" />
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            {p.lede.map((para) => (
              <p key={para} className="lede">
                {para}
              </p>
            ))}
            <div className="gallery-page__cta">
              <GlassButton href="#album" variant="primary">
                {t.album.cta} · {album.length} {t.gallery.count} ↓
              </GlassButton>
            </div>
          </Reveal>
        </div>

        <AlbumSection />
      </main>
      <NextChapter page="photography" />
    </>
  );
}
