import { useLang } from '@/i18n';
import { schools, workplaces } from '@/content/milestones';
import Reveal from '@/components/Reveal';
import Milestones from '@/components/Milestones';
import Doodle from '@/components/Doodle';

// Workplaces, then schools, on one road back in time. The projects have their own section below.
export default function Career() {
  const { t } = useLang();
  const c = t.career;

  return (
    <section id="career" className="section career" aria-labelledby="career-title">
      <div className="section__head text-pane">
        <Reveal>
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 id="career-title" className="doodled">{c.title}
            <Doodle kind="squiggle" />
          </h2>
          <p className="career__more">
            <a href="#projects">{c.projectsNote}</a>
          </p>
        </Reveal>
      </div>

      <Milestones kind="work" label={c.workLabel} items={workplaces} />
      <Milestones kind="study" label={c.studyLabel} items={schools} />

      <div className="career__extra text-pane">
        <Reveal>
          <p className="eyebrow">{c.languagesLabel}</p>
          <p>{c.languages}</p>
        </Reveal>
      </div>
    </section>
  );
}
