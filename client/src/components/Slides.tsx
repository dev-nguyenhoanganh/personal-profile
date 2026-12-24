import { useRef, useState, type ReactNode } from 'react';
import { asset } from '@/asset';
import { useLang } from '@/i18n';

// The year stands out and the rest of the date sits around it, in reading order.
export type When = { before?: string; year: string; after?: string };

export type Stop = {
  id: string;
  when: When;
  title: string;
  detail?: string;
  tag?: string;
  logo?: ReactNode;
  body: ReactNode;
};

type Props = {
  photo: { src: string; alt: string; width: number; height: number };
  head: ReactNode;
  stops: Stop[];
  labelledBy: string;
};

const arrows = { prev: 'M19 12H5M11 6l-6 6 6 6', next: 'M5 12h14M13 6l6 6-6 6' };

// A photo with the chosen stop on it, a row of year cards that slides sideways, and under the
// cards everything written about the chosen one.
export default function Slides({ photo, head, stops, labelledBy }: Props) {
  const { t } = useLang();
  const [at, setAt] = useState(0);
  const row = useRef<HTMLUListElement>(null);
  const now = stops[at];

  const choose = (i: number) => {
    setAt(i);
    const el = row.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const edge = parseFloat(getComputedStyle(el).paddingLeft);
    el.scrollTo({ left: card.offsetLeft - edge, behavior: calm ? 'instant' : 'smooth' });
  };

  const arrow = (dir: keyof typeof arrows, to: number) => (
    <button type="button" aria-label={t.career[dir]} disabled={!stops[to]} onClick={() => choose(to)}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d={arrows[dir]} />
      </svg>
    </button>
  );

  return (
    <div className="slides text-pane">
      <div className="slides__photo">
        <img src={asset(photo.src)} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
        <div className="slides__now" key={now.id}>
          {now.logo && (
            <span className="slides__logo" aria-hidden="true">
              {now.logo}
            </span>
          )}
          <h3>{now.title}</h3>
          {now.detail && <p>{now.detail}</p>}
        </div>
      </div>

      <div className="slides__main">
        <div className="slides__head">
          <div>{head}</div>
          <div className="slides__nav">
            {arrow('prev', at - 1)}
            {arrow('next', at + 1)}
          </div>
        </div>
        <ul className="slides__row" ref={row} aria-labelledby={labelledBy}>
          {stops.map(({ id, title, when, tag }, i) => (
            <li key={id}>
              <button type="button" className="slides__card" aria-pressed={i === at} onClick={() => choose(i)}>
                <span className="slides__title">{title}</span>
                <span className="slides__date">
                  {when.before} <strong>{when.year}</strong> {when.after}
                </span>
                {tag && <span className="slides__tag">{tag}</span>}
              </button>
            </li>
          ))}
        </ul>
        <div className="slides__text" key={now.id}>
          {now.body}
        </div>
      </div>
    </div>
  );
}
