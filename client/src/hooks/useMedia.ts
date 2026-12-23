import { useSyncExternalStore } from 'react';

// true while the media query matches
export function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(query).matches,
    () => true,
  );
}

// from this width up the menu is a sidebar; below it, a single bar on top
export const WIDE = '(min-width: 1024px)';
