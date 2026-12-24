import { facts } from '@/content/copy';
import { useLang } from '@/i18n';
import Reveal from '@/components/Reveal';
import Slides from '@/components/Slides';
import { asset } from '@/asset';
import Journey from '@/components/Journey';

// The projects in detail, year by year.
export default function Projects() {
  const { t } = useLang();
  const c = t.career;

  const stops = c.items.map((job) => ({
              id: `project-${job.when.year}-${job.role.toLowerCase().replace(/[^a-z]+/g, '-')}`,
              when: job.when,
              title: job.role,
              detail: `${job.project} · ${c.teamSize.replace('{n}', String(job.team))}`,
              body: (
                <>
                  <ul className="journey__points">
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
            }));

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      {new URLSearchParams(location.search).has('slides') ? (
        <Slides photo={asset('images/album/coastal-road-1600.webp')} label={c.projectsTitle} prev="Dự án trước" next="Dự án sau"
          head={<><h2 id="projects-title">{c.projectsTitle}</h2><p className="lede">{c.lede}</p></>} items={stops.map((stop) => ({ stop }))} />
      ) : (<>
      <div className="section__head text-pane">
        <Reveal>
          <h2 id="projects-title">{c.projectsTitle}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">{c.lede}</p>
        </Reveal>
      </div>

      <Journey
        label={c.projectsTitle}
        groups={[
          {
            id: 'projects',
            stops: stops,
          },
        ]}
      />
      </>)}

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
