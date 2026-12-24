import { useEffect, useRef } from 'react';
import { startSmoke, type SmokeInit, type SmokeInput } from './smoke';
import { heroBottom, onSmokeHeroChange } from '@/smokeHero';

// A lightweight full-screen WebGL background (no three.js): two glowing ribbons of
// smoke, orange and pale blue, braided around each other as they rise up the left of
// the page in an endless S. By night the orange burns on warm near-black beside an ice
// blue; by day they are apricot and pale-blue silk on cream paper. The ribbon sits
// still behind the content, untouched by page scroll, and keeps rising on its own,
// slowly and continuously, like water flowing upward.
// The smoke is drawn in a worker on an OffscreenCanvas, so it keeps moving while the
// page scrolls or is touched; browsers without OffscreenCanvas WebGL draw it here instead.
// The home hero keeps its photo clear: the smoke starts below it.
// The canvas is sized to the large viewport (100lvh), not innerHeight: on iPhone the address
// bar grows and shrinks while scrolling and fires resize each time; resizing the buffer then
// cleared it and stretched the smoke, so the page flickered. Only a real size change (new
// width, rotation, a taller viewport) resizes the buffer now.
// It pauses when the tab is hidden and draws still frames (no drift) when
// the user prefers reduced motion. Everything is drawn here: no images.

export default function ShaderBackground() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The canvas is made here rather than in JSX: once handed to a worker it cannot be used
    // again, so every (re)start, including React's dev double-run, gets a fresh one.
    let canvas: HTMLCanvasElement | null = null;
    let worker: Worker | null = null;
    let send: (input: SmokeInput) => void = () => {};

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = () => document.documentElement.dataset.theme === 'dark';
    // The canvas's own CSS box (100vw x 100lvh); innerWidth/innerHeight until it is laid out.
    const size = () => ({
      width: canvas?.clientWidth || window.innerWidth,
      height: canvas?.clientHeight || window.innerHeight,
    });
    let width = 0;
    let height = 0;
    const hero = () => heroBottom(height || undefined);
    const state = (): SmokeInit => {
      ({ width, height } = size());
      return { reduce, width, height, heroBottom: hero(), dark: isDark(), visible: !document.hidden };
    };

    const freshCanvas = () => {
      canvas?.remove();
      canvas = document.createElement('canvas');
      canvas.className = 'shader-bg';
      host.current!.appendChild(canvas);
      return canvas;
    };

    const onMainThread = () => {
      worker?.terminate();
      worker = null;
      const c = freshCanvas();
      const update = startSmoke(c, state(), (cb) => requestAnimationFrame(cb), (id) => cancelAnimationFrame(id));
      if (update) send = update;
      else c.dataset.fallback = 'true';
    };

    const c = freshCanvas();
    if ('transferControlToOffscreen' in c && typeof Worker !== 'undefined') {
      try {
        worker = new Worker(new URL('./smoke.worker.ts', import.meta.url), { type: 'module' });
        const offscreen = c.transferControlToOffscreen();
        worker.onmessage = (e) => {
          if (e.data === 'ready') c.dataset.offscreen = 'true';
          else onMainThread(); // no WebGL on OffscreenCanvas here
        };
        worker.onerror = onMainThread;
        worker.postMessage({ canvas: offscreen, ...state() }, [offscreen]);
        send = (input) => worker?.postMessage(input);
      } catch {
        onMainThread();
      }
    } else {
      onMainThread();
    }

    // Only cheap reads below: no layout is measured while scrolling.
    let lastHero = hero();
    const onScroll = () => {
      const next = hero();
      if (next === lastHero) return;
      lastHero = next;
      send({ heroBottom: next });
    };
    // Measuring the canvas here is fine: resize is not a scroll path. When the address bar
    // is all that moved, the canvas box (100lvh) stays the same and only the hero edge is sent.
    const onResize = () => {
      const next = size();
      const changed = next.width !== width || next.height !== height;
      ({ width, height } = next);
      lastHero = hero();
      send(changed ? { width, height, heroBottom: lastHero } : { heroBottom: lastHero });
    };
    const onVisibility = () => send({ visible: !document.hidden });
    const theme = new MutationObserver(() => send({ dark: isDark() }));
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const offHero = onSmokeHeroChange(onResize);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      send({ visible: false });
      worker?.terminate();
      canvas?.remove();
      theme.disconnect();
      offHero();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <div ref={host} aria-hidden="true" />;
}
