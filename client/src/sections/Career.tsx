import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useLang } from '@/i18n';
import { GlassCard } from '@/components/Glass';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';

// The places I've worked at a glance, then the projects on a timeline whose rail fills as you
// scroll through it, then education.
export default function Career() {
  const { t } = useLang();
  const c = t.career;
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="career" className="section career" aria-labelledby="career-title">
      <div className="section__head text-pane">
        <Reveal>
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 id="career-title" className="doodled">{c.title}
            <Doodle kind="squiggle" />
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">{c.lede}</p>
        </Reveal>
      </div>

      <Reveal className="places text-pane">
        <p id="places-label" className="eyebrow">
          {c.placesLabel}
        </p>
        <ol className="places__list" aria-labelledby="places-label">
          {c.places.map((p) => (
            <li key={p.period} className="place">
              <p className="place__period">{p.period}</p>
              <div>
                <h3>{p.role}</h3>
                <p className="place__company">{p.company}</p>
                <ul className="chips" aria-label={c.tech}>
                  {p.tech.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <p className="places__note">{c.placesNote}</p>
      </Reveal>

      <ol className="timeline" ref={ref}>
        <div className="timeline__rail" aria-hidden="true">
          <motion.div className="timeline__fill" style={{ scaleY: fill }} />
        </div>
        {c.items.map((job) => (
          <li key={job.period} className="timeline__item">
            <span className="timeline__dot" aria-hidden="true" />
            <Reveal>
              <GlassCard as="article" className="job">
                <header className="job__head">
                  <p className="job__period">{job.period}</p>
                  <h3>{job.role}</h3>
                  <p className="job__project">
                    {job.project}{' '}
                    <span>
                      · {c.teamSize.replace('{n}', String(job.team))}
                    </span>
                  </p>
                </header>
                <ul className="job__points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <ul className="chips" aria-label={c.tech}>
                  {job.tech.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          </li>
        ))}
      </ol>

      <div className="career__extra text-pane">
        <Reveal>
          <div className="education">
            <div>
              <p className="eyebrow">{c.educationLabel}</p>
              <p className="education__school">{c.school}</p>
              <p>{c.degree}</p>
            </div>
            <div>
              <p className="eyebrow">{c.languagesLabel}</p>
              <p>{c.languages}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
