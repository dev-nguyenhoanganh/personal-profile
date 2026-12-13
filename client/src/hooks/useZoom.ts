import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';

const MIN = 1;
const MAX = 4;
const STEP = 1.5;
// a one-finger swipe at rest changes the photo once it travels this far, or is flicked this fast
const SWIPE_DIST = 50; // px
const SWIPE_FLICK = 0.4; // px per ms, over at least SWIPE_FLICK_DIST
const SWIPE_FLICK_DIST = 20; // px
const SWIPE_SLOP = 10; // px before the gesture's direction is decided

type View = { s: number; x: number; y: number };
const REST: View = { s: 1, x: 0, y: 0 };

// Zoom and pan for a photo in the lightbox. Gestures are read on `surface` (the whole lightbox,
// so a pinch works wherever the fingers land, even on the dark area around a wide photo or on
// the caption): wheel or two-finger pinch to zoom toward the fingers / pointer, double-click /
// double-tap on the photo to toggle, drag to pan once zoomed. `stage` (the photo's frame, which
// lets the photo spill over the whole viewer once zoomed) gives the geometry, `content` is moved with a CSS transform, and the view resets
// whenever `resetKey` changes (a new photo).
//
// At rest (not zoomed), a one-finger horizontal swipe calls `onSwipe(1)` (finger moved left: next
// photo) or `onSwipe(-1)` (finger moved right: previous photo), and `swipe` follows the finger
// meanwhile so the photo can track it. Zoomed in, the same drag pans instead; a second finger turns
// it into a pinch.
export function useZoom<S extends HTMLElement, C extends HTMLElement, G extends HTMLElement = HTMLElement>(
  resetKey: unknown,
  onSwipe?: (step: 1 | -1) => void,
) {
  const surfaceRef = useRef<G>(null);
  const stageRef = useRef<S>(null);
  const contentRef = useRef<C>(null);
  const [view, setView] = useState<View>(REST);
  const [dragging, setDragging] = useState(false);
  const [swipe, setSwipe] = useState(0); // horizontal offset of the swipe under way, in px
  const viewRef = useRef(view);
  viewRef.current = view;
  const onSwipeRef = useRef(onSwipe);
  onSwipeRef.current = onSwipe;

  // Once zoomed, the photo spills out of its frame and fills the whole viewer (the surface), so
  // it may be dragged until its edges meet the screen's edges, never further. Along an axis where
  // the zoomed photo is still smaller than the screen it stays centred.
  const clamp = useCallback((v: View): View => {
    const el = contentRef.current;
    const stage = stageRef.current;
    const s = Math.min(MAX, Math.max(MIN, v.s));
    if (!el || !stage || s === 1) return { s, x: 0, y: 0 };
    const view = (surfaceRef.current ?? stage).getBoundingClientRect();
    const frame = stage.getBoundingClientRect();
    const axis = (pos: number, size: number, start: number, length: number, centre: number) => {
      const half = (s * size) / 2;
      const lo = start + length - centre - half; // right / bottom edge still reaches the screen's
      const hi = start - centre + half; // left / top edge still reaches the screen's
      return lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, pos));
    };
    return {
      s,
      x: axis(v.x, el.offsetWidth, view.left, view.width, frame.left + frame.width / 2),
      y: axis(v.y, el.offsetHeight, view.top, view.height, frame.top + frame.height / 2),
    };
  }, []);

  // zoom to scale `s`, keeping the point (px, py) — measured from the stage centre — still
  const zoomAt = useCallback(
    (s: number, px = 0, py = 0) => {
      setView((v) => {
        const next = Math.min(MAX, Math.max(MIN, s));
        const k = next / v.s;
        return clamp({ s: next, x: px - (px - v.x) * k, y: py - (py - v.y) * k });
      });
    },
    [clamp],
  );

  const fromCentre = (e: { clientX: number; clientY: number }) => {
    const r = stageRef.current!.getBoundingClientRect();
    return [e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)] as const;
  };

  const zoomIn = useCallback(() => zoomAt(viewRef.current.s * STEP), [zoomAt]);
  const zoomOut = useCallback(() => zoomAt(viewRef.current.s / STEP), [zoomAt]);
  const reset = useCallback(() => setView(REST), []);

  useEffect(() => setView(REST), [resetKey]);

  useEffect(() => {
    const surface = surfaceRef.current ?? stageRef.current;
    const stage = stageRef.current;
    if (!surface || !stage) return;
    const pts = new Map<number, { x: number; y: number }>();
    // the view, the finger spread and their midpoint when the second finger landed
    let pinch: { d: number; m: readonly [number, number]; v: View } | null = null;
    let lastTap = 0;
    let lastType = '';
    let moved = false; // a pan or pinch happened, so the tap that ends it must not close the viewer
    let downOnPhoto = false; // the press started on the photo, so its click must not close the viewer
    // a one-finger touch at rest: where it began, which way it is going once decided, and its
    // last two samples for the release speed
    let sw: {
      x0: number;
      y0: number;
      axis: 'x' | 'y' | null;
      t: number;
      x: number;
      pt: number;
      px: number;
    } | null = null;
    const endSwipe = () => {
      sw = null;
      setSwipe(0);
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const [px, py] = fromCentre(e);
      zoomAt(viewRef.current.s * Math.exp(-e.deltaY * 0.0025), px, py);
    };
    // buttons keep their own clicks; the caption is for reading (selecting text) with a mouse,
    // but a finger landing on it can still start a pinch
    const ignored = (e: PointerEvent | MouseEvent) =>
      e.target instanceof Element &&
      (!!e.target.closest('button') ||
        (!('pointerType' in e && e.pointerType === 'touch') && !!e.target.closest('[data-zoom-ignore]')));
    const onPhoto = (e: Event) => e.target instanceof Node && stage.contains(e.target);
    const onDouble = (e: { clientX: number; clientY: number }) => {
      if (viewRef.current.s > 1) setView(REST);
      else zoomAt(2.5, ...fromCentre(e));
    };
    const onDbl = (e: MouseEvent) => {
      // a double tap is handled on pointerdown; phones also send dblclick after it, which
      // would toggle the zoom straight back
      if (lastType === 'touch' || ignored(e) || !onPhoto(e)) return;
      onDouble(e);
    };
    const startPinch = () => {
      const [a, b] = [...pts.values()];
      pinch = {
        d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
        m: fromCentre({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 }),
        v: viewRef.current,
      };
    };
    const onDown = (e: PointerEvent) => {
      lastType = e.pointerType;
      if (pts.size === 0) downOnPhoto = false;
      if ((e.pointerType === 'mouse' && e.button !== 0) || ignored(e)) return;
      if (pts.size === 0) {
        moved = false;
        downOnPhoto = onPhoto(e);
      }
      surface.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) {
        endSwipe(); // a second finger: this is a pinch, not a swipe
        startPinch();
      }
      if (e.pointerType === 'touch' && pts.size === 1 && viewRef.current.s === 1 && onSwipeRef.current) {
        const t = performance.now();
        sw = { x0: e.clientX, y0: e.clientY, axis: null, t, x: e.clientX, pt: t, px: e.clientX };
      }
      if (e.pointerType === 'touch' && pts.size === 1 && onPhoto(e)) {
        const now = performance.now();
        if (now - lastTap < 300) onDouble(e);
        lastTap = now;
      }
    };
    const onMove = (e: PointerEvent) => {
      const prev = pts.get(e.pointerId);
      if (!prev) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && pinch) {
        // the point of the photo that was under the fingers' midpoint stays under it, so the
        // photo follows the hand: spreading zooms, moving both fingers pans
        const [a, b] = [...pts.values()];
        const [mx, my] = fromCentre({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
        const s = Math.min(MAX, Math.max(MIN, (pinch.v.s * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.d));
        const k = s / pinch.v.s;
        moved = true;
        setDragging(true);
        setView(clamp({ s, x: mx - (pinch.m[0] - pinch.v.x) * k, y: my - (pinch.m[1] - pinch.v.y) * k }));
      } else if (pts.size === 1 && sw) {
        const dx = e.clientX - sw.x0;
        const dy = e.clientY - sw.y0;
        if (!sw.axis && Math.hypot(dx, dy) > SWIPE_SLOP) {
          sw.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
          moved = true; // a swipe never closes the viewer, nor counts as the first half of a double tap
          lastTap = 0;
        }
        sw.pt = sw.t;
        sw.px = sw.x;
        sw.t = performance.now();
        sw.x = e.clientX;
        if (sw.axis === 'x') setSwipe(dx);
      } else if (pts.size === 1 && viewRef.current.s > 1) {
        const dx = e.clientX - prev.x;
        const dy = e.clientY - prev.y;
        if (Math.abs(dx) + Math.abs(dy) > 0) moved = true;
        setDragging(true);
        setView((v) => clamp({ s: v.s, x: v.x + dx, y: v.y + dy }));
      }
    };
    const onUp = (e: PointerEvent) => {
      if (sw && pts.has(e.pointerId)) {
        const dx = e.clientX - sw.x0;
        const speed = (sw.x - sw.px) / Math.max(1, sw.t - sw.pt); // over the last two moves
        const flick =
          Math.abs(speed) > SWIPE_FLICK && Math.abs(dx) > SWIPE_FLICK_DIST && Math.sign(speed) === Math.sign(dx);
        if (e.type === 'pointerup' && sw.axis === 'x' && (Math.abs(dx) > SWIPE_DIST || flick)) {
          onSwipeRef.current?.(dx < 0 ? 1 : -1);
        }
        endSwipe();
      }
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (pts.size === 0) setDragging(false);
    };
    // The pointer is captured on the surface, so the click that follows lands on the surface
    // itself, not on the photo (whose own handler keeps the viewer open). Swallow it when the
    // press began on the photo, or when it ended a pinch or a pan: only a plain tap or click on
    // the dark backdrop closes the viewer.
    const onClick = (e: MouseEvent) => {
      const keep = moved || downOnPhoto;
      moved = false;
      downOnPhoto = false;
      if (keep && !ignored(e)) e.stopPropagation();
    };
    // iOS Safari zooms the whole page on its own gesture events, even with touch-action: none
    const noPageZoom = (e: Event) => e.preventDefault();

    surface.addEventListener('wheel', onWheel, { passive: false });
    surface.addEventListener('dblclick', onDbl);
    surface.addEventListener('pointerdown', onDown);
    surface.addEventListener('pointermove', onMove);
    surface.addEventListener('pointerup', onUp);
    surface.addEventListener('pointercancel', onUp);
    surface.addEventListener('click', onClick, true);
    surface.addEventListener('gesturestart', noPageZoom, { passive: false });
    surface.addEventListener('gesturechange', noPageZoom, { passive: false });
    return () => {
      surface.removeEventListener('wheel', onWheel);
      surface.removeEventListener('dblclick', onDbl);
      surface.removeEventListener('pointerdown', onDown);
      surface.removeEventListener('pointermove', onMove);
      surface.removeEventListener('pointerup', onUp);
      surface.removeEventListener('pointercancel', onUp);
      surface.removeEventListener('click', onClick, true);
      surface.removeEventListener('gesturestart', noPageZoom);
      surface.removeEventListener('gesturechange', noPageZoom);
    };
    // re-attach when the lightbox opens on a new photo (the stage mounts with it)
  }, [zoomAt, clamp, resetKey]);

  const style: CSSProperties = { transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.s})` };

  return {
    surfaceRef,
    stageRef,
    contentRef,
    style,
    scale: view.s,
    zoomed: view.s > 1,
    dragging,
    swipe,
    swiping: swipe !== 0,
    canZoomIn: view.s < MAX,
    canZoomOut: view.s > MIN,
    zoomIn,
    zoomOut,
    reset,
  };
}
