import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';

const MIN = 1;
const MAX = 4;
const STEP = 1.5;

type View = { s: number; x: number; y: number };
const REST: View = { s: 1, x: 0, y: 0 };

// Zoom and pan for a photo in the lightbox. The stage (the frame that clips the photo) takes the
// gestures: wheel or pinch to zoom toward the pointer, double-click / double-tap to toggle,
// drag to pan once zoomed. `content` is moved with a CSS transform, and the view resets
// whenever `resetKey` changes (a new photo).
export function useZoom<S extends HTMLElement, C extends HTMLElement>(resetKey: unknown) {
  const stageRef = useRef<S>(null);
  const contentRef = useRef<C>(null);
  const [view, setView] = useState<View>(REST);
  const [dragging, setDragging] = useState(false);
  const viewRef = useRef(view);
  viewRef.current = view;

  // keep the photo covering the frame: it can't be dragged past its own edges
  const clamp = useCallback((v: View): View => {
    const el = contentRef.current;
    const s = Math.min(MAX, Math.max(MIN, v.s));
    if (!el || s === 1) return { s, x: 0, y: 0 };
    const mx = ((s - 1) * el.offsetWidth) / 2;
    const my = ((s - 1) * el.offsetHeight) / 2;
    return { s, x: Math.min(mx, Math.max(-mx, v.x)), y: Math.min(my, Math.max(-my, v.y)) };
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
    const stage = stageRef.current;
    if (!stage) return;
    const pts = new Map<number, { x: number; y: number }>();
    let pinch: { d: number; s: number } | null = null;
    let lastTap = 0;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const [px, py] = fromCentre(e);
      zoomAt(viewRef.current.s * Math.exp(-e.deltaY * 0.0025), px, py);
    };
    // the caption over the photo is for reading, not for gestures
    const ignored = (e: Event) => e.target instanceof Element && !!e.target.closest('[data-zoom-ignore]');
    const onDouble = (e: { clientX: number; clientY: number }) => {
      if (viewRef.current.s > 1) setView(REST);
      else zoomAt(2.5, ...fromCentre(e));
    };
    const onDbl = (e: MouseEvent) => {
      if (!ignored(e)) onDouble(e);
    };
    const onDown = (e: PointerEvent) => {
      if ((e.pointerType === 'mouse' && e.button !== 0) || ignored(e)) return;
      stage.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: viewRef.current.s };
      }
      if (e.pointerType === 'touch' && pts.size === 1) {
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
        const [a, b] = [...pts.values()];
        const [px, py] = fromCentre({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
        setDragging(true);
        zoomAt((pinch.s * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.d, px, py);
      } else if (pts.size === 1 && viewRef.current.s > 1) {
        setDragging(true);
        const dx = e.clientX - prev.x;
        const dy = e.clientY - prev.y;
        setView((v) => clamp({ s: v.s, x: v.x + dx, y: v.y + dy }));
      }
    };
    const onUp = (e: PointerEvent) => {
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (pts.size === 0) setDragging(false);
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('dblclick', onDbl);
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);
    return () => {
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('dblclick', onDbl);
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
    };
    // re-attach when the lightbox opens on a new photo (the stage mounts with it)
  }, [zoomAt, clamp, resetKey]);

  const style: CSSProperties = { transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.s})` };

  return {
    stageRef,
    contentRef,
    style,
    scale: view.s,
    zoomed: view.s > 1,
    dragging,
    canZoomIn: view.s < MAX,
    canZoomOut: view.s > MIN,
    zoomIn,
    zoomOut,
    reset,
  };
}
