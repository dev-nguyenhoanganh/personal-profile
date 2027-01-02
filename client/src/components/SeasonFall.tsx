import { useEffect, useRef } from 'react';
import { startFall, type FallInit, type FallInput } from './fall';
import { heroBottom, onSmokeHeroChange } from '@/smokeHero';
import { useSeason } from '@/season';

// Snow, petals or leaves drifting down with the season (see fall.ts for the drawing).
// It appears in three places, never over anything you read or tap:
//   "page"  behind the content of every page, just in front of the smoke
//   "photo" on the home hero's photo, behind the greeting; it fades away once the About text
//           scrolls over the photo
//   "story" on the sky of the 2026 story, behind its photos: always maple leaves, like the story
// Each one stops completely while it is out of sight or the tab is hidden.
export default function SeasonFall({ on }: { on: 'page' | 'photo' | 'story' }) {
  const host = useRef<HTMLDivElement>(null);
  const send = useRef<(input: FallInput) => void>(() => {});
  const picked = useSeason().season;
  const season = on === 'story' && picked ? 'autumn' : picked;
  const latest = useRef(season);

  useEffect(() => {
    latest.current = season;
    send.current({ season });
  }, [season]);

  useEffect(() => {
    const box = host.current!;
    const story = on === 'story';
    const photo = on === 'photo' || story;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (photo && reduce) return; // the photo stays quiet

    let canvas: HTMLCanvasElement | null = null;
    let worker: Worker | null = null;
    let post: (input: FallInput) => void = () => {};

    // the hero photo is dark in both themes
    const isDark = () => photo || document.documentElement.dataset.theme === 'dark';
    const size = () => ({
      width: box.clientWidth || window.innerWidth,
      height: box.clientHeight || window.innerHeight,
      // sharp enough for thin petals, without paying for every pixel of a large screen
      dpr: Math.min(window.devicePixelRatio || 1, window.innerWidth > 1024 ? 1.5 : 2),
    });

    let inView = !photo;
    const seen = () => !document.hidden && (photo ? inView : (heroBottom() ?? 0) < 1);
    let visible = seen();
    const state = (): FallInit => ({ ...size(), reduce, dark: isDark(), visible, season: latest.current, atLeast: story ? 26 : 8 });

    const freshCanvas = () => {
      canvas?.remove();
      canvas = document.createElement('canvas');
      box.appendChild(canvas);
      return canvas;
    };
    const onMainThread = () => {
      worker?.terminate();
      worker = null;
      post = startFall(freshCanvas(), state(), (cb) => requestAnimationFrame(cb), (id) => cancelAnimationFrame(id)) ?? (() => {});
    };

    const c = freshCanvas();
    if ('transferControlToOffscreen' in c && typeof Worker !== 'undefined') {
      try {
        worker = new Worker(new URL('./fall.worker.ts', import.meta.url), { type: 'module' });
        const offscreen = c.transferControlToOffscreen();
        worker.onmessage = (e) => {
          if (e.data !== 'ready') onMainThread();
        };
        worker.onerror = onMainThread;
        worker.postMessage({ canvas: offscreen, ...state() }, [offscreen]);
        post = (input) => worker?.postMessage(input);
      } catch {
        onMainThread();
      }
    } else {
      onMainThread();
    }
    send.current = (input) => post(input);

    // only cheap reads here: this runs while scrolling
    let sleep = 0;
    const check = () => {
      const next = seen();
      if (next === visible) return;
      visible = next;
      clearTimeout(sleep);
      box.dataset.off = String(!next);
      // let the photo's fall fade out (see .fall in global.css) before it stops
      if (!next && photo && !document.hidden) sleep = window.setTimeout(() => post({ visible: false }), 700);
      else post({ visible: next });
    };
    const theme = new MutationObserver(() => post({ dark: isDark() }));
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    // the box is as tall as the large viewport, so a phone's address bar never resizes it
    const sizes = new ResizeObserver(() => post(size()));
    sizes.observe(box);

    let io: IntersectionObserver | null = null;
    let offHero = () => {};
    if (photo) {
      const screen = story ? box : box.closest('.hero')?.querySelector('.intro__screen');
      const from = story ? 0 : 0.3;
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.intersectionRatio > from;
          check();
        },
        { threshold: from },
      );
      if (screen) io.observe(screen);
    } else {
      offHero = onSmokeHeroChange(check);
      window.addEventListener('scroll', check, { passive: true });
    }
    document.addEventListener('visibilitychange', check);

    return () => {
      send.current = () => {};
      clearTimeout(sleep);
      post({ visible: false });
      worker?.terminate();
      canvas?.remove();
      theme.disconnect();
      sizes.disconnect();
      io?.disconnect();
      offHero();
      window.removeEventListener('scroll', check);
      document.removeEventListener('visibilitychange', check);
    };
  }, [on]);

  return <div ref={host} className={`fall fall--${on}`} aria-hidden="true" />;
}
