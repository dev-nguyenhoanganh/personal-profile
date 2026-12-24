import { facts } from '@/content/copy';
import { useLang } from '@/i18n';
import { GlassCard } from '@/components/Glass';
import Reveal from '@/components/Reveal';
import Timeline from '@/components/Timeline';

// The projects in detail, on a timeline.
export default function Projects() {
  const { t } = useLang();
  const c = t.career;

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="section__head text-pane">
        <Reveal>
          <h2 id="projects-title">{c.projectsTitle}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">{c.lede}</p>
        </Reveal>
      </div>

      <Timeline
        labelledBy="projects-title"
        stops={c.items.map((job) => ({
          id: job.period,
          content: (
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
          ),
        }))}
      />

      <Reveal className="stack text-pane">
        <h3 className="stack__label">{c.stackLabel}</h3>
        <ul className="stack__list">
          {facts.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
