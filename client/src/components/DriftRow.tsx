import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type RefObject } from 'react';

type Props = {
  label: string;
  className?: string;
  /** px per second, read every frame so it can follow the size of the stage; negative runs left */
  speed: () => number;
  /** which end of the list is on screen first */
  from?: 'start' | 'end';
  /** true while the row should stand still */
  still: RefObject<boolean>;
  /** a hand takes hold of the row, or lets go */
  onHold?: (held: boolean) => void;
  /** Enter on the row: opens the item in the middle */
  onPick?: (index: number) => void;
  /** the <li> items, all the same width; the row must be longer than the screen by one item */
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
export default function DriftRow({ label, className = '', speed, from = 'start', still, onHold, onPick, children }: Props) {
  const rowRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const at = useRef(0); // how far the ring is turned, in px
  const pace = useRef(0); // px per second right now
  const ring = useRef(0); // length of the whole ring, in px
  const drag = useRef<{ id: number; from: number; x: number; t: number; moved: boolean } | null>(null);
  const pulled = useRef(false); // the last press was a pull, so the click it ends with means nothing
  const latest = useRef(speed);
  latest.current = speed;

  // every item keeps its place in the list and is shifted by whole turns of the ring
  const place = () => {
    const items = listRef.current!.children;
    const width = ring.current / items.length;
    for (let i = 0; i < items.length; i++) {
      const x = mod(i * width + at.current + width, ring.current) - width;
      (items[i] as HTMLElement).style.transform = `translate3d(${(x - i * width).toFixed(2)}px, 0, 0)`;
    }
  };

  useEffect(() => {
    const row = rowRef.current!;
    const list = listRef.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sizes = new ResizeObserver(() => {
      // measured on an item, not on the list: the ring has to close exactly where items do
      const item = list.children[0];
      const next =
        (item.getBoundingClientRect().width + parseFloat(getComputedStyle(item).marginRight)) * list.children.length;
      if (!next) return;
      // keep the same photo in place when the size changes
      if (ring.current) at.current *= next / ring.current;
      else if (from === 'end') at.current = row.clientWidth;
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
    if (e.button !== 0 || drag.current) return;
    pulled.current = false;
    drag.current = { id: e.pointerId, from: e.clientX, x: e.clientX, t: e.timeStamp, moved: false };
    // a finger on the row stops it at once; the mouse has stopped it already by being there
    if (e.pointerType !== 'mouse') onHold?.(true);
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.from) < DRAG_FROM) return;
      d.moved = true;
      pulled.current = true;
      pace.current = 0;
      rowRef.current!.setPointerCapture(e.pointerId);
      rowRef.current!.dataset.dragging = '';
      onHold?.(true);
    } else {
      const dt = Math.max(1, e.timeStamp - d.t) / 1000;
      pace.current += ((e.clientX - d.x) / dt - pace.current) * 0.4;
      at.current += e.clientX - d.x;
      place();
    }
    d.x = e.clientX;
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
        return Math.abs(r.left + r.right - middle.left - middle.right);
      };
      const items = [...listRef.current!.children];
      onPick(items.reduce((best, el, i) => (off(el) < off(items[best]) ? i : best), 0));
      return;
    }
    const dir = { ArrowRight: -1, ArrowLeft: 1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    at.current += (dir * ring.current) / listRef.current!.children.length;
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
      onClickCapture={click}
      onKeyDown={key}>
      <ul ref={listRef} className="drift__list">
        {children}
      </ul>
    </div>
  );
}
