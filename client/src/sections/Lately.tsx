import { useLang } from '@/i18n';
import { href } from '@/router';
import { asset } from '@/asset';
import { album } from '@/content/album';
import { latest } from '@/content/journal';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';
import { GlassButton } from '@/components/Glass';

const SIZES = '(max-width: 800px) 84vw, 260px';

const entries = latest.map((e) => ({ ...e, photo: album.find((p) => p.id === e.photo) }));

// Home: the latest things I wrote, on a short timeline. Each entry quotes the opening paragraph
// and links to the whole piece. The list keeps itself up to date (see `latest` in journal.ts).
export default function Lately() {
  const { t, lang } = useLang();
  const l = t.lately;
  if (!entries.length) return null;

  return (
    <section className="section lately" aria-labelledby="lately-title">
      <Reveal className="text-pane lately__pane">
        <h2 id="lately-title" className="lately__title doodled">
          {l.title}
          <Doodle />
        </h2>
        <ol className="lately__list">
          {entries.map((e) => {
            const when = e.dateLabel ?? e.date.slice(0, 4);
            // note titles end in their year, which already stands beside them here
            const title = e.title[lang].replace(`, ${when}`, '');
            return (
              <li key={e.slug} className={e.photo ? 'lately__item lately__item--photo' : 'lately__item'}>
                <span className="lately__date">{when}</span>
                <div>
                  <h3 className="lately__name">{title}</h3>
                  <p className="lately__text">{e.excerpt[lang]}</p>
                  <a className="lately__more" href={href(`/writing/${e.slug}`)} aria-label={`${l.read}: ${title}`}>
                    {l.read}
                    {e.viOnly && lang === 'en' && ` (${t.outdoors.viOnly.replace('Written', 'written')})`}
                    <span aria-hidden="true">→</span>
                  </a>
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
            );
          })}
        </ol>
        <div className="lately__cta">
          <GlassButton href={href('/story')}>{`${l.cta} →`}</GlassButton>
        </div>
      </Reveal>
    </section>
  );
}
