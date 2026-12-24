import { useEffect, useRef, useState, type ReactNode } from 'react';
import Reveal from '@/components/Reveal';

// The year stands out and the rest of the date sits around it, in reading order.
export type When = { before?: string; year: string; after?: string };

export type Stop = {
  id: string;
  when: When;
  title: string;
  detail?: string;
  logo?: ReactNode;
  body: ReactNode;
};
type Group = { id: string; label?: string; stops: Stop[] };

// one entry per year, pointing at the first stop of that year
const yearsOf = (stops: Stop[]) => stops.filter((s, i) => stops.findIndex((x) => x.when.year === s.when.year) === i);

// A list of years down the side, then one stop after another: the title over a very large year,
// and the writing beside it. The year being read is marked in the list, which follows the scroll
// (down the left on wide screens, along the top on phones).
export default function Journey({ groups, label }: { groups: Group[]; label: string }) {
  const root = useRef<HTMLDivElement>(null);
  const index = useRef<HTMLElement>(null);
  const [active, setActive] = useState(groups[0].stops[0].id);

  useEffect(() => {
    // the stop being read is the last one whose top has passed a line above the middle of the screen
    const stops = [...(root.current?.querySelectorAll('.journey__stop') ?? [])];
    const seen = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.4;
        setActive((stops.findLast((el) => el.getBoundingClientRect().top <= line) ?? stops[0]).id);
      },
      { rootMargin: '-40% 0px -60% 0px' },
    );
    stops.forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  // on phones the years scroll sideways: keep the current one in the middle
  useEffect(() => {
    const nav = index.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current]');
    if (!nav || !link || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2 });
  }, [active]);

  return (
    <div className="journey text-pane" ref={root}>
      <nav className="journey__index" aria-label={label} ref={index}>
        {groups.map((g) => {
          const now = g.stops.find((s) => s.id === active)?.when.year;
          return (
            <ul key={g.id}>
              {yearsOf(g.stops).map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-label={`${s.when.year}, ${s.title}`}
                    aria-current={s.when.year === now ? 'true' : undefined}>
                    {s.when.year}
                  </a>
                </li>
              ))}
            </ul>
          );
        })}
      </nav>

      <div className="journey__groups">
        {groups.map((g) => (
          <div key={g.id}>
            {g.label && (
              <h3 id={`journey-${g.id}`} className="journey__label">
                {g.label}
              </h3>
            )}
            <ol className="journey__stops" aria-labelledby={g.label && `journey-${g.id}`}>
              {g.stops.map(({ id, when, title, detail, logo, body }) => (
                <li key={id} id={id} className="journey__stop">
                  <Reveal className="journey__row">
                    <div className="journey__head">
                      <h4>{title}</h4>
                      {detail && <p className="journey__detail">{detail}</p>}
                      <p className="journey__when">
                        {when.before && <span>{when.before} </span>}
                        <strong>{when.year}</strong>
                        {when.after && <span> {when.after}</span>}
                      </p>
                    </div>
                    <div className="journey__body">{body}</div>
                    {logo && (
                      <span className="journey__logo" aria-hidden="true">
                        {logo}
                      </span>
                    )}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
