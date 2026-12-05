import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { career, education } from '@/content/profile';
import { GlassCard } from '@/components/Glass';
import Reveal from '@/components/Reveal';

// Timeline whose rail fills as you scroll through it.
export default function Career() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="career" className="section career" aria-labelledby="career-title">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">Luvina Software · 2020 — now</p>
          <h2 id="career-title">Career</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">From mockups to leading frontend teams: each step added one more part of shipping a product.</p>
        </Reveal>
      </div>

      <ol className="timeline" ref={ref}>
        <div className="timeline__rail" aria-hidden="true">
          <motion.div className="timeline__fill" style={{ scaleY: fill }} />
        </div>
        {career.map((c) => (
          <li key={c.period} className="timeline__item">
            <span className="timeline__dot" aria-hidden="true" />
            <Reveal>
              <GlassCard as="article" className="job">
                <header className="job__head">
                  <p className="job__period">{c.period}</p>
                  <h3>{c.role}</h3>
                  <p className="job__project">
                    {c.project} <span>· team of {c.team}</span>
                  </p>
                </header>
                <ul className="job__points">
                  {c.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <ul className="chips" aria-label="Technologies">
                  {c.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <div className="education">
          <div>
            <p className="eyebrow">Education</p>
            <p className="education__school">{education.school}</p>
            <p>
              {education.degree} · {education.year}
            </p>
          </div>
          <div>
            <p className="eyebrow">Languages</p>
            <p>{education.languages}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
