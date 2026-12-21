import { useEffect } from 'react';
import Lenis from 'lenis';

let instance: Lenis | null = null;

// Jump to a position without animation (used on page changes).
export function jumpTo(target: number | string) {
  if (instance) {
    // re-measure first: the new page may be taller than the one Lenis last measured
    instance.resize();
    instance.scrollTo(target, { immediate: true, force: true, offset: typeof target === 'string' ? -24 : 0 });
  } else if (typeof target === 'number') window.scrollTo(0, target);
  else document.querySelector(target)?.scrollIntoView();
}

// Glide to an element (instantly for reduced-motion users, who have no Lenis). Both paths
// honour the element's CSS scroll-margin-top, so it lands clear of any fixed bar.
export function scrollToElement(el: HTMLElement) {
  if (instance) instance.scrollTo(el, { offset: -24 });
  else el.scrollIntoView({ block: 'start' });
}

// Glide to a page position (a straight jump for reduced-motion users, who have no Lenis).
export function glideTo(y: number) {
  if (instance) instance.scrollTo(y);
  else window.scrollTo({ top: y, behavior: 'instant' });
}

// Hold the page still while an overlay (the mobile menu) is open.
export function lockScroll(locked: boolean) {
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  }
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

// Inertial smooth scrolling (skipped for reduced-motion users). In-page anchor links
// are routed through Lenis so they glide instead of jumping.
export default function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    instance = lenis;
    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    });
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href')!;
      if (id.length < 2) return;
      e.preventDefault();
      lenis.scrollTo(id, { offset: -24 });
      history.replaceState(null, '', id);
    };
    document.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('click', onClick);
      lenis.destroy();
      instance = null;
    };
  }, []);
}
