import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue, type PanInfo } from 'motion/react';
import HobbyPhoto, { type HobbyId } from '@/components/HobbyPhoto';
import { href } from '@/router';

export type Hobby = { id: HobbyId; title: string; alt: string; body: string[]; link: string };

type Props = {
  items: Hobby[];
  label: string; // accessible name of the whole slider
  labels: { prev: string; next: string; more: string };
};

const SPRING = { type: 'spring', stiffness: 210, damping: 30, mass: 0.9 } as const;
// a drag past this share of the width, or a quick flick, moves on to the next hobby
const DRAG_SHARE = 0.18;
const FLICK = 450;

type SlideProps = { item: Hobby; index: number; active: boolean; x: MotionValue<number>; width: number; more: string };

function HobbySlide({ item, index, active, x, width, more }: SlideProps) {
  // how far this slide is from the middle: 0 when it is showing, ±1 when it is one slide away
  const away = useTransform(x, (v) => (width ? v / width + index : 0));
  const opacity = useTransform(away, [-0.7, 0, 0.7], [0, 1, 0]);
  // the words trail the photo a little, so the two halves feel like separate layers
  const shift = useTransform(away, [-1, 0, 1], [-70, 0, 70]);
  return (
    <li className="hobby" aria-roledescription="slide" inert={!active}>
      <HobbyPhoto id={item.id} alt={item.alt} />
      <motion.div className="hobby__body" style={{ opacity, x: shift }}>
        <h3 className="hobby__title">{item.title}</h3>
        {item.body.map((p) => (
          <p key={p} className="hobby__text">
            {p}
          </p>
        ))}
        {item.link && (
          <a className="hobby__link" href={href(item.link)} draggable={false}>
            {more} <span aria-hidden="true">→</span>
          </a>
        )}
      </motion.div>
    </li>
  );
}

// One hobby at a time on a single sheet of glass: the photo on one side, the words on the other.
// Drag or swipe the sheet, pick a name, or use the arrows (buttons and keys). Every slide stays
// in the page, so the sheet keeps the height of the tallest one and never jumps. It does not
// play by itself, because the words need time to read.
export default function HobbySlider({ items, label, labels }: Props) {
  const n = items.length;
  const viewRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const indexRef = useRef(index);
  const dragged = useRef(false);
  const x = useMotionValue(0);
  const reduced = useReducedMotion();

  const go = useCallback(
    (to: number) => {
      const i = (to + n) % n;
      indexRef.current = i;
      setIndex(i);
      const target = -i * (viewRef.current?.clientWidth ?? 0);
      if (reduced) x.set(target);
      else animate(x, target, SPRING);
    },
    [n, reduced, x],
  );

  // keep the current slide in place when the width changes
  useLayoutEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const measure = () => {
      setWidth(view.clientWidth);
      x.stop();
      x.set(-indexRef.current * view.clientWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(view);
    return () => ro.disconnect();
  }, [x]);

  useEffect(() => () => x.stop(), [x]);

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    go(index + step);
  };

  const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    const far = Math.abs(offset.x) > width * DRAG_SHARE || Math.abs(velocity.x) > FLICK;
    const step = far ? -Math.sign(offset.x) : 0;
    // a drag stops at either end; only the arrows go round
    go(Math.max(0, Math.min(n - 1, index + step)));
  };

  // letting go of a drag on top of a link must not open it
  const onClickCapture = (e: MouseEvent) => {
    if (!dragged.current) return;
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <section className="hobby-slider" aria-roledescription="carousel" aria-label={label} onKeyDown={onKey}>
      <div className="hobby-slider__bar">
        <div className="hobby-slider__names">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className="glass hobby-slider__name"
              aria-current={i === index || undefined}
              onClick={() => go(i)}>
              {i === index && <motion.span layoutId="hobby-name" className="hobby-slider__mark" transition={SPRING} />}
              <span>{item.title}</span>
            </button>
          ))}
        </div>
        <div className="hobby-slider__arrows">
          <button type="button" className="glass hobby-slider__arrow" onClick={() => go(index - 1)} aria-label={labels.prev}>
            ←
          </button>
          <button type="button" className="glass hobby-slider__arrow" onClick={() => go(index + 1)} aria-label={labels.next}>
            →
          </button>
        </div>
      </div>

      <div className="hobby-slider__sheet">
        <div ref={viewRef} className="hobby-slider__view">
          <motion.ul
            className="hobby-slider__track"
            style={{ x }}
            drag="x"
            dragDirectionLock
            dragConstraints={{ left: -(n - 1) * width, right: 0 }}
            dragElastic={0.12}
            dragMomentum={false}
            onPointerDownCapture={() => (dragged.current = false)}
            onDragStart={() => (dragged.current = true)}
            onDragEnd={onDragEnd}
            onClickCapture={onClickCapture}>
            {items.map((item, i) => (
              <HobbySlide key={item.id} item={item} index={i} active={i === index} x={x} width={width} more={labels.more} />
            ))}
          </motion.ul>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {`${items[index].title}, ${index + 1} / ${n}`}
      </p>
    </section>
  );
}
