import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const SPRING = { type: 'spring', stiffness: 210, damping: 30, mass: 0.9 } as const;
const ARROWS = { prev: 'M15 6l-6 6 6 6', next: 'M9 6l6 6-6 6' };

type Props<Id extends string> = {
  name: string; // unique on the page, ties the gliding pill to this bar
  label: string; // accessible name of the group
  items: { id: Id; label: ReactNode }[];
  value: Id;
  onPick: (id: Id) => void;
  // a filter is switched on ("pressed"); a slide is the one showing ("current")
  kind?: 'pressed' | 'current';
  arrows: { prev: string; next: string };
  // what the arrows do; left out, they slide the bar itself and stop at either end
  onStep?: (dir: -1 | 1) => void;
};

// A row of choices on one bar of liquid glass. When they do not all fit, the bar slides sideways:
// an edge fades while there is more behind it, and the picked one glides to the middle.
export default function GlassTabs<Id extends string>(props: Props<Id>) {
  const { name, label, items, value, onPick, kind = 'pressed', arrows, onStep } = props;
  const row = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState({ before: false, after: false });
  const behavior: ScrollBehavior = useReducedMotion() ? 'auto' : 'smooth';

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const mark = () => {
      const before = el.scrollLeft > 4;
      const after = el.scrollLeft < el.scrollWidth - el.clientWidth - 4;
      setMore((m) => (m.before === before && m.after === after ? m : { before, after }));
    };
    mark();
    el.addEventListener('scroll', mark, { passive: true });
    // the bar follows the screen; the choices follow the language and late fonts
    const ro = new ResizeObserver(mark);
    ro.observe(el);
    for (const child of el.children) ro.observe(child);
    return () => {
      el.removeEventListener('scroll', mark);
      ro.disconnect();
    };
  }, [items.length]);

  useEffect(() => {
    const el = row.current;
    const btn = el?.querySelector<HTMLElement>(`[data-id="${value}"]`);
    if (!el || !btn) return;
    el.scrollTo({ left: btn.offsetLeft - (el.clientWidth - btn.offsetWidth) / 2, behavior });
  }, [value, behavior]);

  const step = (dir: -1 | 1) => {
    const el = row.current;
    if (onStep) onStep(dir);
    else el?.scrollBy({ left: dir * el.clientWidth * 0.7, behavior });
  };
  const arrow = (side: 'prev' | 'next') => (
    <button
      type="button"
      className="glass-tabs__arrow"
      aria-label={arrows[side]}
      disabled={!onStep && !(side === 'prev' ? more.before : more.after)}
      onClick={() => step(side === 'prev' ? -1 : 1)}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d={ARROWS[side]} />
      </svg>
    </button>
  );

  return (
    <div className="glass-tabs lglass">
      {arrow('prev')}
      <motion.div
        ref={row}
        layoutScroll
        className="glass-tabs__row"
        data-before={more.before || undefined}
        data-after={more.after || undefined}
        role="group"
        aria-label={label}>
        {items.map((item) => {
          const on = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              className="glass-tabs__tab"
              data-id={item.id}
              data-on={on || undefined}
              aria-pressed={kind === 'pressed' ? on : undefined}
              aria-current={kind === 'current' && on ? 'true' : undefined}
              onClick={() => onPick(item.id)}>
              {on && <motion.span layoutId={name} className="glass-tabs__pill" transition={SPRING} />}
              <span className="glass-tabs__label">{item.label}</span>
            </button>
          );
        })}
      </motion.div>
      {arrow('next')}
    </div>
  );
}
