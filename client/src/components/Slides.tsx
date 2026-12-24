import { useId, useRef, useState, type ReactNode } from 'react';
import { asset } from '@/asset';
import { useLang } from '@/i18n';
import { useFold } from '@/hooks/useFold';
import { scrollToElement } from '@/hooks/useSmoothScroll';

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
// cards what was written about the chosen one, folded to the height of the photo.
export default function Slides({ photo, head, stops, labelledBy }: Props) {
  const { t } = useLang();
  const [at, setAt] = useState(0);
  const row = useRef<HTMLUListElement>(null);
  const block = useRef<HTMLDivElement>(null);
  const textId = useId();
  const { main, text, open, setOpen, folds, height, photoHeight } = useFold();
  const now = stops[at];

  const choose = (i: number) => {
    setAt(i);
    setOpen(false);
    const el = row.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const edge = parseFloat(getComputedStyle(el).paddingLeft);
    el.scrollTo({ left: card.offsetLeft - edge, behavior: calm ? 'instant' : 'smooth' });
  };

  const toggle = () => {
    setOpen(!open);
    // closing a long text from its end: bring the top of the block back into view
    if (open && block.current && block.current.getBoundingClientRect().top < 0) scrollToElement(block.current);
  };

  const arrow = (dir: keyof typeof arrows, to: number) => (
    <button type="button" aria-label={t.career[dir]} disabled={!stops[to]} onClick={() => choose(to)}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d={arrows[dir]} />
      </svg>
    </button>
  );

  return (
    <div className="slides text-pane" ref={block}>
      <div className="slides__photo" style={{ height: photoHeight }}>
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

      <div className="slides__main" ref={main}>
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
        <div id={textId} className="slides__fold" ref={text} data-folded={(folds && !open) || undefined} style={{ height }}>
          <div>
            <div className="slides__text" key={now.id}>
              {now.body}
            </div>
          </div>
        </div>
        {folds && (
          <button type="button" className="btn btn--ghost slides__more" aria-expanded={open} aria-controls={textId} onClick={toggle}>
            {open ? t.career.less : t.career.more}
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
