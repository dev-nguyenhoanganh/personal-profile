import { useLang } from '@/i18n';
import { href } from '@/router';
import { asset } from '@/asset';
import { album } from '@/content/album';
import { lately } from '@/content/lately';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';
import { GlassButton } from '@/components/Glass';

const SHOWN = 3;
const SIZES = '(max-width: 800px) 80vw, 240px';

const entries = lately.slice(0, SHOWN).map((e) => ({ ...e, photo: album.find((p) => p.id === e.photo) }));

// Home: the last few things I have been up to, on a short timeline. Entries live in
// content/lately.ts.
export default function Lately() {
  const { t, lang } = useLang();
  const l = t.lately;
  if (!entries.length) return null;

  const month = (date: string) => {
    const [y, m] = date.split('-').map(Number);
    if (lang === 'vi') return `Tháng ${m}, ${y}`;
    return new Date(y, m - 1).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
  };

  return (
    <section className="section lately" aria-labelledby="lately-title">
      <Reveal className="text-pane lately__pane">
        <h2 id="lately-title" className="lately__title doodled">
          {l.title}
          <Doodle />
        </h2>
        <ol className="lately__list">
          {entries.map((e, i) => (
            <li key={i} className={e.photo ? 'lately__item lately__item--photo' : 'lately__item'}>
              <div>
                <time className="lately__date" dateTime={e.date}>
                  {month(e.date)}
                </time>
                {e.title && <h3 className="lately__name">{e.title[lang]}</h3>}
                {e.text[lang].map((p) => (
                  <p key={p} className="lately__text">
                    {p}
                  </p>
                ))}
              </div>
              {e.photo && (
                <img
                  className="lately__photo"
                  src={asset(e.photo.small)}
                  srcSet={e.photo.thumbs.map(([f, w]) => `${asset(f)} ${w}w`).join(', ')}
                  sizes={SIZES}
                  alt={e.photo.title[lang]}
                  loading="lazy"
                  style={{ background: e.photo.color }}
                />
              )}
            </li>
          ))}
        </ol>
        <div className="lately__cta">
          <GlassButton href={href('/story')}>{`${l.cta} →`}</GlassButton>
        </div>
      </Reveal>
    </section>
  );
}
