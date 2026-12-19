// Where the home hero ends, for the smoke background (which keeps the hero's photo clear).
// Hero registers its element here; the bottom edge is measured only when the hero's size
// or the window changes, so scrolling just subtracts scrollY instead of reading layout.

let hero: HTMLElement | null = null;
let docBottom = 0;
let sizes: ResizeObserver | null = null;
const listeners = new Set<() => void>();

const measure = () => {
  if (!hero) return;
  // offsetTop ignores transforms, so page-enter animations do not skew the measurement
  let top = 0;
  for (let el: HTMLElement | null = hero; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
  docBottom = top + hero.offsetHeight;
  listeners.forEach((fn) => fn());
};

export function registerSmokeHero(el: HTMLElement) {
  hero = el;
  sizes?.disconnect();
  sizes = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
  sizes?.observe(el);
  window.addEventListener('resize', measure);
  measure();
  return () => {
    if (hero !== el) return;
    hero = null;
    sizes?.disconnect();
    sizes = null;
    window.removeEventListener('resize', measure);
    listeners.forEach((fn) => fn());
  };
}

/**
 * Share of a fixed full-screen layer, from the top, the hero still covers; null when no hero
 * is mounted. `height` is that layer's CSS height (the smoke canvas), which on phones can be
 * taller than innerHeight while the browser's toolbars are showing.
 */
export function heroBottom(height = window.innerHeight): number | null {
  if (!hero) return null;
  return Math.max(0, (docBottom - window.scrollY) / height);
}

export function onSmokeHeroChange(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
