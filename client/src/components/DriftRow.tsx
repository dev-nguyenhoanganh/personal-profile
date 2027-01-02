import { useEffect, useRef, type KeyboardEvent, type PointerEvent, type ReactNode, type RefObject } from 'react';

type Props = {
  label: string;
  className?: string;
  /** px per second, read every frame so it can follow the size of the stage; negative runs left */
  speed: () => number;
  /** which end of the content is on screen first */
  from?: 'start' | 'end';
  /** true while the row should stand still */
  still: RefObject<boolean>;
  /** a press that did not turn into a pull */
  onTap?: (e: PointerEvent) => void;
  /** a pull by hand has just begun */
  onPull?: (e: PointerEvent) => void;
  children: (copy: number) => ReactNode;
};

const COPIES = 2;
const DRAG_FROM = 6; // px the pointer travels before a press becomes a drag
const EASE = 7; // 1/s; how softly the row stops and starts by itself

// A row that drifts sideways for ever and can be grabbed and pulled either way. Its content is
// drawn twice side by side, and the position wraps at the width of one copy, so there is no
// end to reach. A pull works like sideways scrolling: the photos go exactly as far as the
// finger, the mouse or the trackpad does, and stop when it stops. With
// reduced motion it never moves by itself, but can still be pulled.
export default function DriftRow({ label, className = '', speed, from = 'start', still, onTap, onPull, children }: Props) {
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const at = useRef(0); // how far the track is shifted, 0 .. width of one copy
  const pace = useRef(0); // px per second right now
  const loop = useRef(0);
  const drag = useRef<{ id: number; from: number; x: number; moved: boolean } | null>(null);
  const latest = useRef(speed);
  latest.current = speed;

  const place = () => {
    const w = loop.current || 1;
    at.current = ((at.current % w) + w) % w;
    if (trackRef.current) trackRef.current.style.transform = `translate3d(${at.current - w}px, 0, 0)`;
  };

  useEffect(() => {
    const row = rowRef.current!;
    const track = trackRef.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const measure = () => {
      const next = track.scrollWidth / COPIES || 1;
      // keep the same photo in place when the size changes
      if (loop.current) at.current *= next / loop.current;
      else if (from === 'end') at.current = row.clientWidth;
      loop.current = next;
      place();
    };
    const sizes = new ResizeObserver(measure);
    sizes.observe(track);

    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!drag.current?.moved) {
        const target = still.current || reduce.matches ? 0 : latest.current();
        pace.current += (target - pace.current) * (1 - Math.exp(-EASE * dt));
        if (Math.abs(pace.current) > 0.5) {
          at.current += pace.current * dt;
          place();
        }
      }
      raf = requestAnimationFrame(frame);
    };
    // nothing runs while the row is off screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (!e.isIntersecting) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    });
    io.observe(row);

    // a sideways swipe on a trackpad; up and down still scrolls the page
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      pace.current = 0;
      at.current -= e.deltaX;
      place();
    };
    row.addEventListener('wheel', wheel, { passive: false });
    return () => {
      row.removeEventListener('wheel', wheel);
      cancelAnimationFrame(raf);
      io.disconnect();
      sizes.disconnect();
    };
  }, [still, from]);

  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { id: e.pointerId, from: e.clientX, x: e.clientX, moved: false };
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.from) < DRAG_FROM) return;
      d.moved = true;
      d.x = e.clientX;
      pace.current = 0;
      rowRef.current!.setPointerCapture(e.pointerId);
      rowRef.current!.dataset.dragging = '';
      onPull?.(e);
      return;
    }
    at.current += e.clientX - d.x;
    d.x = e.clientX;
    place();
  };
  const up = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    delete rowRef.current!.dataset.dragging;
    if (!d.moved && e.type === 'pointerup') onTap?.(e);
  };
  // on the window too: a press can end outside the row before it ever became a drag
  useEffect(() => {
    const drop = () => {
      if (drag.current && !drag.current.moved) drag.current = null;
    };
    window.addEventListener('pointerup', drop);
    return () => window.removeEventListener('pointerup', drop);
  }, []);

  const key = (e: KeyboardEvent) => {
    const dir = { ArrowRight: -1, ArrowLeft: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const photo = trackRef.current?.querySelector('li');
    at.current += dir * ((photo?.offsetWidth ?? 200) + parseFloat(getComputedStyle(photo!.parentElement!).columnGap || '0'));
    place();
  };

  return (
    <div
      ref={rowRef}
      className={`drift ${className}`}
      role="group"
      aria-label={label}
      tabIndex={0}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onDragStart={(e) => e.preventDefault()}
      onKeyDown={key}>
      <div ref={trackRef} className="drift__track">
        {Array.from({ length: COPIES }, (_, i) => (
          <ul key={i} className="drift__copy" aria-hidden={i > 0 || undefined}>
            {children(i)}
          </ul>
        ))}
      </div>
    </div>
  );
}
