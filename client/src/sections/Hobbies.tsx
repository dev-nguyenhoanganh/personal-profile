import { useLang } from '@/i18n';
import { href } from '@/router';
import Reveal from '@/components/Reveal';
import HobbyArt from '@/components/HobbyArt';

// Home: the things I do away from the screen, one small illustrated glass card each.
export default function Hobbies() {
  const { t } = useLang();
  const h = t.explore.hobbies;
  return (
    <section className="hobbies text-pane" aria-labelledby="hobbies-title">
      <Reveal className="hobbies__head">
        <h2 id="hobbies-title" className="hobbies__title">
          {h.title}
        </h2>
        {h.lead.map((p) => (
          <p key={p} className="hobbies__lead">
            {p}
          </p>
        ))}
      </Reveal>
      <ul className="hobbies__grid">
        {h.items.map((item, i) => (
          <li key={item.id} className="hobby">
            <Reveal delay={i * 0.08} className="hobby__inner">
              <span className="hobby__scene">
                <HobbyArt id={item.id} />
              </span>
              <h3 className="hobby__title">{item.title}</h3>
              {item.body.map((p) => (
                <p key={p} className="hobby__text">
                  {p}
                </p>
              ))}
              {item.link && (
                <a className="hobby__link" href={href(item.link)}>
                  {h.more} <span aria-hidden="true">→</span>
                </a>
              )}
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
