import { useEffect, useRef, useState } from 'react';
import type { Stop } from '@/components/Journey';

const tones = ['', 'wall__card--sky wall__card--tall', 'wall__card--sand', 'wall__card--tall', 'wall__card--sky', 'wall__card--sand wall__card--tall'];

function Card({ stop, tag, tone, more }: { stop: Stop; tag: string; tone: string; more: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { when, title, detail, logo, body } = stop;
  const date = (
    <p className="wall__when">
      {when.before && <span>{when.before} </span>}
      <strong>{when.year}</strong>
      {when.after && <span> {when.after}</span>}
    </p>
  );
  return (
    <article className={`wall__card text-pane ${tone}`}>
      <div className="wall__pic" aria-hidden="true">
        {logo}
      </div>
      <div className="wall__text">
        {date}
        <h4>{title}</h4>
        {detail && <p className="wall__detail">{detail}</p>}
        <p className="wall__tag">{tag}</p>
        <button type="button" className="wall__more" aria-label={`${more}: ${title}`} onClick={() => dialog.current?.showModal()}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <circle cx="6" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="18" cy="12" r="2" />
          </svg>
        </button>
      </div>
      <dialog ref={dialog} className="wall__dialog" data-lenis-prevent aria-label={title} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        {date}
        <h4>{title}</h4>
        <div className="journey__text">{body}</div>
      </dialog>
    </article>
  );
}

export default function Wall({ items, more }: { items: { stop: Stop; tag: string }[]; more: string }) {
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const fit = () => setCols(innerWidth > 900 ? 3 : innerWidth > 700 ? 2 : 1);
    fit();
    addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, []);
  return (
    <div className="wall">
      {Array.from({ length: cols }, (_, c) => (
        <div key={c} className="wall__col">
          {items.map(({ stop, tag }, i) => i % cols === c && <Card key={stop.id} stop={stop} tag={tag} tone={tones[i % tones.length]} more={more} />)}
        </div>
      ))}
    </div>
  );
}
