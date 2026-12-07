import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLang } from '@/i18n';
import Reveal from '@/components/Reveal';
import { href } from '@/router';
import Doodle from '@/components/Doodle';

// "My story" from the previous site, told as chapters. A sticky index on the left lights
// up the chapter currently in view.
export default function Story() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: '-40% 0px -50% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="story" className="section story" aria-labelledby="story-title">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">{t.story.eyebrow}</p>
          <h2 id="story-title" className="doodled">{t.story.title}
            <Doodle kind="leaf" />
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">{t.story.lede}</p>
        </Reveal>
      </div>

      <div className="story__body">
        <ol className="story__index" aria-hidden="true">
          {t.story.chapters.map((c, i) => (
            <li key={c.label} className={i === active ? 'is-active' : undefined}>
              <span className="story__num">0{i + 1}</span>
              <span>{c.label}</span>
              {i === active && <motion.span layoutId="story-bar" className="story__bar" />}
            </li>
          ))}
        </ol>
        <div className="story__chapters">
          {t.story.chapters.map((c, i) => (
            <article
              key={c.label}
              className="chapter"
              data-i={i}
              ref={(el) => {
                refs.current[i] = el;
              }}>
              <Reveal>
                <p className="chapter__label">
                  0{i + 1} · {c.label}
                </p>
                <h3>{c.title}</h3>
                {c.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {'link' in c && c.link && (
                  <a className="chapter__link" href={href(`/writing/${c.link.slug}`)}>
                    {c.link.label} →
                  </a>
                )}
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
