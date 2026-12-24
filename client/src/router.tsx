import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { jumpTo } from '@/hooks/useSmoothScroll';

// A tiny History-API router. Paths are relative to Vite's BASE_URL so the site works
// at the domain root on Firebase Hosting and under /personal-profile/ on GitHub Pages.
// Unknown paths fall back to index.html (Firebase rewrite, or the 404.html copy on Pages).

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

// Old addresses that now live somewhere else. The album used to be its own page; it is now
// a section of the Photography page, so old links land there instead of on Home.
const REDIRECTS: Record<string, string> = { '/album': '/photography#album' };

function currentPath() {
  const p = window.location.pathname.slice(BASE.length) || '/';
  return p.replace(/\/+$/, '') || '/';
}

// Swap a redirected address in place (no extra history entry), so Back still works.
function redirectInPlace() {
  const to = REDIRECTS[currentPath()];
  if (to) window.history.replaceState(null, '', href(to));
  return currentPath();
}

// Scroll to `#id` once the lazily loaded page has rendered it (gives up after ~3s).
function jumpToHashWhenReady(hash: string, delay = 460) {
  let tries = 0;
  const tick = () => {
    if (document.querySelector(hash)) jumpTo(hash);
    else if (++tries < 30) setTimeout(tick, 100);
  };
  setTimeout(tick, delay);
}

type Ctx = { path: string; navigate: (to: string) => void };
const RouterContext = createContext<Ctx>({ path: '/', navigate: () => {} });

// eslint-disable-next-line react-refresh/only-export-components
export function href(to: string) {
  return BASE + to;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(redirectInPlace);

  const navigate = useCallback((to: string) => {
    const [p, hash] = (REDIRECTS[to.split('#')[0]] ?? to).split('#');
    window.history.pushState(null, '', href(p || '/') + (hash ? `#${hash}` : ''));
    setPath(currentPath());
    // for a page that is already open and has to react to the new address (the album)
    window.dispatchEvent(new Event('routechange'));
    // wait for the page transition to swap content before jumping
    if (hash) jumpToHashWhenReady(`#${hash}`, 600);
    else setTimeout(() => jumpTo(0), 460);
  }, []);

  // a deep link such as /photography#album (or the old /album) opens at that section
  useEffect(() => {
    const { hash } = window.location;
    if (hash.length > 1 && /^#[\w-]+$/.test(hash)) jumpToHashWhenReady(hash);
  }, []);

  useEffect(() => {
    const onPop = () => {
      setPath(redirectInPlace());
      // a same-page anchor also lands here when smooth scrolling is off (reduced motion)
      const { hash } = window.location;
      if (/^#[\w-]+$/.test(hash)) jumpToHashWhenReady(hash);
      else setTimeout(() => jumpTo(0), 460);
    };
    // intercept same-origin links inside the app
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || !url.pathname.startsWith(BASE)) return;
      const to = url.pathname.slice(BASE.length) || '/';
      if (a.getAttribute('href')!.startsWith('#')) return; // same-page anchor, see useSmoothScroll
      e.preventDefault();
      navigate(to + url.hash);
    };
    window.addEventListener('popstate', onPop);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('click', onClick);
    };
  }, [navigate]);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useRouter() {
  return useContext(RouterContext);
}
