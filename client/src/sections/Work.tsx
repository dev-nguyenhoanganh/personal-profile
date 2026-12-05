import { motion } from 'motion/react';
import { profile, work } from '@/content/profile';
import { GlassButton, GlassCard } from '@/components/Glass';
import Reveal from '@/components/Reveal';

export default function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" /> {work.status}
          </p>
          <h2 id="work-title">Contact for work</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">{work.intro}</p>
        </Reveal>
      </div>

      <div className="offers">
        {work.offers.map((o, i) => (
          <Reveal key={o.title} delay={i * 0.08}>
            <GlassCard className="offer">
              <span className="offer__num">0{i + 1}</span>
              <h3>{o.title}</h3>
              <p>{o.body}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="stack" aria-label="Tools I use">
        <div className="stack__track">
          {[...work.stack, ...work.stack].map((s, i) => (
            <span key={i} aria-hidden={i >= work.stack.length ? 'true' : undefined}>
              {s}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal className="work__cta">
        <GlassCard className="cta">
          <div>
            <h3>Have a project or a role in mind?</h3>
            <p>Tell me about the product and the team. I reply in English, Vietnamese, or simple Japanese.</p>
          </div>
          <motion.div className="cta__actions">
            {profile.email && (
              <GlassButton href={`mailto:${profile.email}`} variant="primary">
                Email me
              </GlassButton>
            )}
            {profile.linkedin && (
              <GlassButton href={profile.linkedin} external>
                LinkedIn
              </GlassButton>
            )}
            <GlassButton href={profile.github} variant={profile.email ? 'ghost' : 'primary'} external>
              GitHub
            </GlassButton>
          </motion.div>
        </GlassCard>
      </Reveal>
    </section>
  );
}
