import { useRef, useState, type ReactNode } from 'react';
import type { Stop } from '@/components/Journey';

type Item = { stop: Stop; tag?: string };

// A photo on the left with the chosen stop on it; on the right a row of year cards that slides
// sideways, and under it everything written about the chosen one.
export default function Slides({ photo, head, items, label, prev, next }: { photo: string; head: ReactNode; items: Item[]; label: string; prev: string; next: string }) {
  const [at, setAt] = useState(0);
  const row = useRef<HTMLDivElement>(null);
  const { stop } = items[at];

  const go = (i: number) => {
    setAt(i);
    const el = row.current;
    const card = el?.children[i] as HTMLElement | undefined;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: calm ? 'instant' : 'smooth' });
  };
  const arrow = (d: string) => (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d={d} />
    </svg>
  );

  return (
    <div className="slides text-pane">
      <div className="slides__photo" style={{ backgroundImage: `url(${photo})` }}>
        <div className="slides__now" key={stop.id}>
          {stop.logo && <span className="journey__logo">{stop.logo}</span>}
          <h4>{stop.title}</h4>
          {stop.detail && <p>{stop.detail}</p>}
        </div>
      </div>
      <div className="slides__main">
        <div className="slides__head">
          <div>{head}</div>
          <div className="slides__nav">
            <button type="button" aria-label={prev} disabled={at === 0} onClick={() => go(at - 1)}>{arrow('M19 12H5M11 6l-6 6 6 6')}</button>
            <button type="button" aria-label={next} disabled={at === items.length - 1} onClick={() => go(at + 1)}>{arrow('M5 12h14M13 6l6 6-6 6')}</button>
          </div>
        </div>
        <div className="slides__row" ref={row} role="group" aria-label={label} data-lenis-prevent-touch>
          {items.map(({ stop: s, tag }, i) => (
            <button key={s.id} type="button" className="slides__card" aria-pressed={i === at} onClick={() => go(i)}>
              <span className="slides__title">{s.title}</span>
              <span className="slides__date">
                {s.when.before} <strong>{s.when.year}</strong> {s.when.after}
              </span>
              {tag && <span className="slides__tag">{tag}</span>}
            </button>
          ))}
        </div>
        <div className="slides__text" key={stop.id} aria-live="polite">
          {stop.body}
        </div>
      </div>
    </div>
  );
}
