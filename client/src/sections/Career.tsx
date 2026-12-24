import { useLang } from '@/i18n';
import { schools, workplaces, type Milestone } from '@/content/milestones';
import { logos } from '@/content/logos';
import Reveal from '@/components/Reveal';
import Slides, { type Stop } from '@/components/Slides';
import { asset } from '@/asset';

type Kind = 'work' | 'study';

// stands in for a logo until there is one in content/logos.ts
const placeholder: Record<Kind, string> = {
  work: 'M4 8.5h16v10.5H4zM9 8.5V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.5M4 13h16',
  study: 'M2.5 9.5 12 5l9.5 4.5L12 14zM6.5 11.5V16c1.6 1.4 3.5 2 5.5 2s3.9-.6 5.5-2v-4.5M21.5 9.5V15',
};

function Logo({ id, kind }: { id: string; kind: Kind }) {
  return logos[id] ? (
    <img src={asset(logos[id])} alt="" width={80} height={80} loading="lazy" />
  ) : (
    <svg viewBox="0 0 24 24" width="32" height="32">
      <path d={placeholder[kind]} />
    </svg>
  );
}

// Workplaces and schools on one road, newest first. The projects have their own section below.
export default function Career() {
  const { t, lang } = useLang();
  const c = t.career;

  const stops = (kind: Kind, items: Milestone[]): Stop[] =>
    items.map((m) => ({
      id: m.id,
      when: m.when,
      title: m.title[lang],
      detail: m.detail?.[lang],
      tag: kind === 'work' ? c.workTag : c.studyTag,
      logo: <Logo id={m.id} kind={kind} />,
      body: (
        <>
          {m.note && <p className="slides__note">{m.note[lang]}</p>}
          {m.classes && (
            <ul className={m.classes.some((x) => x.note) ? 'slides__classes' : 'chips'}>
              {m.classes.map((x) => (
                <li key={x.name}>
                  {x.note ? (
                    <>
                      <strong>{x.name}</strong>
                      <p className="slides__note">{x.note[lang]}</p>
                    </>
                  ) : (
                    x.name
                  )}
                </li>
              ))}
            </ul>
          )}
        </>
      ),
    }));
  const road = [...stops('work', workplaces), ...stops('study', schools)].sort(
    (a, b) => Number(b.when.year) - Number(a.when.year),
  );

  return (
    <section id="career" className="section career" aria-labelledby="career-title">
      <Slides
        photo={{ src: 'images/work-paraglider.webp', alt: c.photoAlt, width: 1193, height: 1123 }}
        labelledBy="career-title"
        stops={road}
        head={
          <>
            <p className="eyebrow">{c.eyebrow}</p>
            <h2 id="career-title">{c.title}</h2>
            <p className="lede">{c.roadLede}</p>
          </>
        }
      />

      <div className="career__extra text-pane">
        <Reveal>
          <p className="eyebrow">{c.languagesLabel}</p>
          <p>{c.languages}</p>
        </Reveal>
      </div>
    </section>
  );
}
