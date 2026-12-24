import { facts } from '@/content/copy';
import { useLang } from '@/i18n';
import Reveal from '@/components/Reveal';
import Slides from '@/components/Slides';

// The projects in detail, one card each.
export default function Projects() {
  const { t } = useLang();
  const c = t.career;

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <Slides
        photo={{ src: 'images/album/coastal-road-1600.webp', alt: c.projectsAlt, width: 1600, height: 1067 }}
        labelledBy="projects-title"
        head={
          <>
            <h2 id="projects-title">{c.projectsTitle}</h2>
            <p className="lede">{c.lede}</p>
          </>
        }
        stops={c.items.map((job) => ({
          id: `${job.when.before} ${job.when.year}`,
          when: job.when,
          title: job.role,
          detail: `${job.project} · ${c.teamSize.replace('{n}', String(job.team))}`,
          body: (
            <>
              <ul className="slides__points">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <ul className="chips" aria-label={c.tech}>
                {job.tech.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </>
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
