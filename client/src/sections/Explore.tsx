import { useLang } from '@/i18n';
import { href } from '@/router';
import { asset } from '@/asset';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import Doodle from '@/components/Doodle';

const tiles = [
  { id: 'story', img: 'images/summit-960.webp' },
  { id: 'work', img: 'images/hakone-station-960.webp' },
  { id: 'photography', img: 'images/tokyo-tower-dusk-720.webp' },
  { id: 'mountains', img: 'images/tateyama-climb-800.webp' },
  { id: 'writing', img: 'images/edo-tokyo-800.webp' },
] as const;

// Home page index: a row of numbers that count up, then one card per page. Cards bounce
// up a little on hover and the photo zooms in.
export default function Explore() {
  const { t } = useLang();
  return (
    <section id="explore" className="section explore" aria-labelledby="explore-title">
      <ul className="stats">
        {t.explore.stats.map((s, i) => (
          <li key={s.label} className="stat">
            <Reveal delay={i * 0.08}>
              <span className="stat__value">
                <CountUp value={s.value} />
                {s.suffix}
              </span>
              <span className="stat__label">{s.label}</span>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal>
        <p className="eyebrow">{t.explore.eyebrow}</p>
        <h2 id="explore-title" className="doodled">
          {t.explore.title}
          <Doodle kind="sun" />
        </h2>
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
