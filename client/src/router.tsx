import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { jumpTo } from '@/hooks/useSmoothScroll';

// A tiny History-API router. Paths are relative to Vite's BASE_URL so the site works
// at the domain root on Firebase Hosting and under /personal-profile/ on GitHub Pages.
// Unknown paths fall back to index.html (Firebase rewrite, or the 404.html copy on Pages).

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

function currentPath() {
  const p = window.location.pathname.slice(BASE.length) || '/';
  return p.replace(/\/+$/, '') || '/';
}

type Ctx = { path: string; navigate: (to: string) => void };
const RouterContext = createContext<Ctx>({ path: '/', navigate: () => {} });

// eslint-disable-next-line react-refresh/only-export-components
export function href(to: string) {
  return BASE + to;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(currentPath);

  const navigate = useCallback((to: string) => {
    const [p, hash] = to.split('#');
    window.history.pushState(null, '', href(p || '/') + (hash ? `#${hash}` : ''));
    setPath(currentPath());
    // wait for the page transition to swap content before jumping
    setTimeout(() => jumpTo(hash ? `#${hash}` : 0), hash ? 600 : 460);
  }, []);

  useEffect(() => {
    const onPop = () => {
      setPath(currentPath());
      setTimeout(() => jumpTo(0), 460);
    };
    // intercept same-origin links inside the app
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || !url.pathname.startsWith(BASE)) return;
      const to = url.pathname.slice(BASE.length) || '/';
      if (to === window.location.pathname.slice(BASE.length) && url.hash) return; // same-page anchor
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
