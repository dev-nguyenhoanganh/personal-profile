import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

// A tiny History-API router. Paths are relative to Vite's BASE_URL so the site works
// under /personal-profile/ on GitHub Pages. Unknown paths fall back to index.html via
// the 404.html copy made at build time.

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
    if (hash) {
      // wait for the home page to render before scrolling to the section
      requestAnimationFrame(() =>
        setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior }), 60),
      );
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  useEffect(() => {
    const onPop = () => setPath(currentPath());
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
