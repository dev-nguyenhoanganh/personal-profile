import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type RefObject } from 'react';

type Props = {
  label: string;
  className?: string;
  /** which way the ring runs: a row, or a column from top to bottom */
  axis?: 'x' | 'y';
  /** px per second, read every frame so it can follow the size of the stage; negative runs left, or up */
  speed: () => number;
  /** which end of the list is on screen first */
  from?: 'start' | 'end';
  /** true while the row should stand still */
  still: RefObject<boolean>;
  /** a hand takes hold of the row, or lets go */
  onHold?: (held: boolean) => void;
  /** Enter on the row: opens the item in the middle */
  onPick?: (index: number) => void;
  /** the <li> items, with their gap as a margin at the end; together they must be longer than the
      screen by one item */
  children: ReactNode;
};

const DRAG_FROM = 6; // px the pointer travels before a press becomes a pull
const EASE = 4; // 1/s; how softly the row goes back to its own pace, or to standing still

const mod = (a: number, n: number) => ((a % n) + n) % n;

// A ring of items that drifts sideways for ever and can be pulled either way: an item that
// leaves on one side comes back in on the other, so after the last one the first follows.
// A pull works like sideways scrolling: the items go exactly as far as the finger, the mouse
// or the trackpad does. Let go and the row eases from that speed back into its own drift.
// With reduced motion it never moves by itself, but can still be pulled.
// A column is pulled with the mouse only: a finger or the wheel on it scrolls the page.
export default function DriftRow({ label, className = '', axis = 'x', speed, from = 'start', still, onHold, onPick, children }: Props) {
  const rowRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const at = useRef(0); // how far the ring is turned, in px
  const pace = useRef(0); // px per second right now
  const ring = useRef(0); // length of the whole ring, in px
  const spots = useRef<{ start: number; size: number }[]>([]); // where each item stands in the list
  const drag = useRef<{ id: number; from: number; x: number; t: number; moved: boolean } | null>(null);
  const pulled = useRef(false); // the last press was a pull, so the click it ends with means nothing
  const latest = useRef(speed);
  latest.current = speed;

  // every item keeps its place in the list and is shifted by whole turns of the ring
  const place = () => {
    const items = listRef.current!.children;
    spots.current.forEach(({ start, size }, i) => {
      const shift = (mod(start + at.current + size, ring.current) - size - start).toFixed(2);
      (items[i] as HTMLElement).style.transform =
        axis === 'x' ? `translate3d(${shift}px, 0, 0)` : `translate3d(0, ${shift}px, 0)`;
    });
  };

  useEffect(() => {
    const row = rowRef.current!;
    const list = listRef.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sizes = new ResizeObserver(() => {
      // measured on the items, not on the list: the ring has to close exactly where items do
      let next = 0;
      spots.current = [...list.children].map((item) => {
        const box = item.getBoundingClientRect();
        const style = getComputedStyle(item);
        const size =
          axis === 'x' ? box.width + parseFloat(style.marginRight) : box.height + parseFloat(style.marginBottom);
        const start = next;
        next += size;
        return { start, size };
      });
      if (!next) return;
      // keep the same photo in place when the size changes
      if (ring.current) at.current *= next / ring.current;
      else if (from === 'end') at.current = axis === 'x' ? row.clientWidth : row.clientHeight;
      ring.current = next;
      place();
    });
    sizes.observe(list);

    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!drag.current?.moved && ring.current) {
        const target = still.current || reduce.matches ? 0 : latest.current();
        pace.current += (target - pace.current) * (1 - Math.exp(-EASE * dt));
        if (Math.abs(pace.current) > 0.5) {
          at.current = mod(at.current + pace.current * dt, ring.current);
          place();
        }
      }
      raf = requestAnimationFrame(frame);
    };
    // nothing runs while the row is off screen
    const io = new IntersectionObserver((entries) => {
      cancelAnimationFrame(raf);
      if (!entries[entries.length - 1].isIntersecting) return;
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
    if (axis === 'x') row.addEventListener('wheel', wheel, { passive: false });
    return () => {
      row.removeEventListener('wheel', wheel);
      cancelAnimationFrame(raf);
      io.disconnect();
      sizes.disconnect();
    };
    // place only reads refs and the axis
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still, from, axis]);

  const along = (e: PointerEvent) => (axis === 'x' ? e.clientX : e.clientY);
  const down = (e: PointerEvent) => {
    if (e.button !== 0 || drag.current) return;
    pulled.current = false;
    if (axis === 'y' && e.pointerType === 'touch') return;
    drag.current = { id: e.pointerId, from: along(e), x: along(e), t: e.timeStamp, moved: false };
    // a finger on the row stops it at once; the mouse has stopped it already by being there
    if (e.pointerType !== 'mouse') onHold?.(true);
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) {
      if (Math.abs(along(e) - d.from) < DRAG_FROM) return;
      d.moved = true;
      pulled.current = true;
      pace.current = 0;
      rowRef.current!.setPointerCapture(e.pointerId);
      rowRef.current!.dataset.dragging = '';
      onHold?.(true);
    } else {
      const dt = Math.max(1, e.timeStamp - d.t) / 1000;
      pace.current += ((along(e) - d.x) / dt - pace.current) * 0.4;
      at.current += along(e) - d.x;
      place();
    }
    d.x = along(e);
    d.t = e.timeStamp;
  };
  const up = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    delete rowRef.current!.dataset.dragging;
    if (d.moved && e.timeStamp - d.t > 80) pace.current = 0; // held still before letting go
    onHold?.(false);
  };
  // a mouse press can end outside the row before it ever became a pull
  useEffect(() => {
    const drop = () => {
      if (drag.current && !drag.current.moved) drag.current = null;
    };
    window.addEventListener('pointerup', drop);
    return () => window.removeEventListener('pointerup', drop);
  }, []);

  const click = (e: MouseEvent) => {
    if (!pulled.current) return;
    pulled.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  const key = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && e.target === rowRef.current && onPick) {
      const middle = rowRef.current!.getBoundingClientRect();
      const off = (el: Element) => {
        const r = el.getBoundingClientRect();
        return axis === 'x'
          ? Math.abs(r.left + r.right - middle.left - middle.right)
          : Math.abs(r.top + r.bottom - middle.top - middle.bottom);
      };
      const items = [...listRef.current!.children];
      onPick(items.reduce((best, el, i) => (off(el) < off(items[best]) ? i : best), 0));
      return;
    }
    const keys: Record<string, number> = axis === 'x' ? { ArrowRight: -1, ArrowLeft: 1 } : { ArrowDown: -1, ArrowUp: 1 };
    const dir = keys[e.key];
    if (!dir) return;
    e.preventDefault();
    at.current += (dir * ring.current) / listRef.current!.children.length;
    place();
  };

  return (
    <div
      ref={rowRef}
      className={`drift drift--${axis} ${className}`}
      role="group"
      aria-label={label}
      tabIndex={0}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onDragStart={(e) => e.preventDefault()}
      onClickCapture={click}
      onKeyDown={key}>
      <ul ref={listRef} className="drift__list">
        {children}
      </ul>
    </div>
  );
}
