import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useLang } from '@/i18n';
import { GlassCard } from '@/components/Glass';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';

// Timeline whose rail fills as you scroll through it, then side project and education.
export default function Career() {
  const { t } = useLang();
  const c = t.career;
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="career" className="section career" aria-labelledby="career-title">
      <div className="section__head">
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
                      · {c.teamOf} {job.team}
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

      <div className="career__extra">
        <Reveal>
          <GlassCard className="side">
            <p className="eyebrow">{c.sideEyebrow}</p>
            <h3>{c.side.title}</h3>
            <p>{c.side.body}</p>
            <ul className="chips">
              {c.side.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
        <Reveal delay={0.1}>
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
