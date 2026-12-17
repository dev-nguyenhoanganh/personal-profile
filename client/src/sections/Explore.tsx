import { useLang } from '@/i18n';
import { href } from '@/router';
import { asset } from '@/asset';
import Reveal from '@/components/Reveal';
import Hobbies from '@/sections/Hobbies';
import Doodle from '@/components/Doodle';

const tiles = [
  { id: 'story', img: 'images/summit-960.webp' },
  { id: 'work', img: 'images/hakone-station-960.webp' },
  { id: 'photography', img: 'images/tokyo-tower-dusk-720.webp' },
  { id: 'mountains', img: 'images/tateyama-climb-800.webp' },
  { id: 'writing', img: 'images/edo-tokyo-800.webp' },
] as const;

// Home page index: my hobbies, then one card per page. Cards bounce
// up a little on hover and the photo zooms in.
export default function Explore() {
  const { t } = useLang();
  return (
    <section id="explore" className="section explore" aria-labelledby="explore-title">
      <Hobbies />

      <Reveal className="explore__head text-pane">
        <p className="eyebrow">{t.explore.eyebrow}</p>
        <h2 id="explore-title" className="doodled">
          {t.explore.title}
          <Doodle kind="sun" />
        </h2>
      </Reveal>
      <div className="tiles">
        {tiles.map((tile, i) => (
          <Reveal key={tile.id} delay={i * 0.07} className={`tile-cell tile-cell--${i}`}>
            <a className="tile" href={href(`/${tile.id}`)}>
              <span className="tile__img">
                <img src={asset(tile.img)} alt="" loading="lazy" />
              </span>
              <span className="tile__body">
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
