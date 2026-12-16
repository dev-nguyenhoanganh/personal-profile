import { facts } from '@/content/copy';
import { useLang } from '@/i18n';
import { GlassButton, GlassCard } from '@/components/Glass';
import Reveal from '@/components/Reveal';
import Doodle from '@/components/Doodle';

export default function Work() {
  const { t } = useLang();
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="section__head text-pane">
        <Reveal>
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />{t.work.status}
          </p>
          <h2 id="work-title" className="doodled">{t.work.title}
            <Doodle kind="heart" />
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">{t.work.intro}</p>
        </Reveal>
      </div>

      <div className="offers">
        {t.work.offers.map((o, i) => (
          <Reveal key={o.title} delay={i * 0.08}>
            <GlassCard className="offer">
              <h3>{o.title}</h3>
              <p>{o.body}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="stack text-pane" aria-label={t.work.stackLabel}>
        <p className="stack__label">{t.work.stackLabel}</p>
        <ul className="stack__list">
          {facts.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="work__cta">
        <GlassCard className="cta">
          <div>
            <h3>{t.work.ctaTitle}</h3>
            <p>{t.work.ctaBody}</p>
          </div>
          <div className="cta__actions">
            {facts.email && (
              <GlassButton href={`mailto:${facts.email}`} variant="primary">
                {t.work.email}
              </GlassButton>
            )}
            {facts.linkedin && (
              <GlassButton href={facts.linkedin} external>
                LinkedIn
              </GlassButton>
            )}
            <GlassButton href={facts.github} variant={facts.email ? 'ghost' : 'primary'} external>
              GitHub
            </GlassButton>
            <GlassButton href={facts.facebook} external>
              Facebook
            </GlassButton>
          </div>
        </GlassCard>
      </Reveal>
    </section>
  );
}
