import { useLang } from '@/i18n';
import { href } from '@/router';
import { asset } from '@/asset';
import Reveal from '@/components/Reveal';

const tiles = [
  { id: 'story', img: 'images/summit-960.webp' },
  { id: 'work', img: 'images/hakone-station-960.webp' },
  { id: 'photography', img: 'images/tateyama-sunset-960.webp' },
  { id: 'mountains', img: 'images/tateyama-climb-800.webp' },
  { id: 'writing', img: 'images/edo-tokyo-800.webp' },
] as const;

// Home page index: one large card per page, the photo zooms and the arrow slides on hover.
export default function Explore() {
  const { t } = useLang();
  return (
    <section id="explore" className="section explore" aria-labelledby="explore-title">
      <Reveal>
        <p className="eyebrow">{t.explore.eyebrow}</p>
        <h2 id="explore-title">{t.explore.title}</h2>
      </Reveal>
      <div className="tiles">
        {tiles.map((tile, i) => (
          <Reveal key={tile.id} delay={i * 0.07} className={`tile-cell tile-cell--${i}`}>
            <a className="tile glass" href={href(`/${tile.id}`)}>
              <span className="tile__img">
                <img src={asset(tile.img)} alt="" loading="lazy" />
              </span>
              <span className="tile__body">
                <span className="tile__num">0{i + 1}</span>
                <span className="tile__title">{t.nav[tile.id][0]}</span>
                <span className="tile__text">{t.explore.tiles[tile.id]}</span>
                <span className="tile__cta">
                  {t.explore.open} <span aria-hidden="true">→</span>
                </span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
