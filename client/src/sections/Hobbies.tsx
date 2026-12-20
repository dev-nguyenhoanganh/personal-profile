import { useLang } from '@/i18n';
import { href } from '@/router';
import Reveal from '@/components/Reveal';
import HobbyScene from '@/components/HobbyScene';
import Doodle from '@/components/Doodle';

// Home: the things I do away from the screen, one glass card each with the owner's isometric
// illustration. Only the heading sits on a pane; the cards stand on the background on their own,
// so there is no glass inside glass.
export default function Hobbies() {
  const { t } = useLang();
  const h = t.explore.hobbies;
  return (
    <section className="section hobbies" aria-labelledby="hobbies-title">
      <Reveal className="hobbies__head text-pane">
        <h2 id="hobbies-title" className="hobbies__title doodled">
          {h.title}
          <Doodle kind="leaf" />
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
              <HobbyScene id={item.id} index={i} />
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
