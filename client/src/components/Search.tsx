import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { useLang } from '@/i18n';
import { href } from '@/router';
import { lockScroll } from '@/hooks/useSmoothScroll';
import type { HitGroup } from '@/content/searchIndex';
import type { Lang } from '@/content/copy';

type Engine = typeof import('@/content/searchIndex');
type Loaded = { find: (query: string, lang: Lang) => HitGroup[]; fold: Engine['fold']; tokensOf: Engine['tokensOf'] };

export function SearchIcon() {
  return (
    <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <circle cx="11" cy="11" r="6.2" />
      <path d="m15.8 15.8 4.2 4.2" />
    </svg>
  );
}

// Wrap the words that were typed in <mark>, accents or not
function highlight(text: string, query: string, { fold, tokensOf }: Loaded) {
  const words = tokensOf(query).sort((a, b) => b.length - a.length);
  const out: ReactNode[] = [];
  let last = 0;
  // folded text is only letters, digits and spaces, so a word starts at 0 or after a space
  for (const m of fold(text).matchAll(new RegExp(`(^| )(${words.join('|')})`, 'gu'))) {
    const from = m.index + m[1].length;
    out.push(text.slice(last, from), <mark key={from}>{text.slice(from, from + m[2].length)}</mark>);
    last = from + m[2].length;
  }
  return [...out, text.slice(last)];
}

// Site search. It opens exactly over the phone top bar, so the bar seems to turn into the
// search field; on wide screens it opens in the middle, near the top.
export default function Search({ onClose }: { onClose: () => void }) {
  const { t, lang } = useLang();
  const s = t.search;
  const [query, setQuery] = useState('');
  const [engine, setEngine] = useState<Loaded | null>(null);
  const [failed, setFailed] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let live = true;
    import('@/content/searchIndex')
      .then(async (m) => ({ find: await m.loadSearch(), fold: m.fold, tokensOf: m.tokensOf }))
      .then((e) => live && setEngine(e))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  // focus inside the tap itself (a layout effect), or iOS keeps its keyboard down
  useLayoutEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    input.current?.focus({ preventScroll: true });
    lockScroll(true);
    return () => {
      lockScroll(false);
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    window.addEventListener('popstate', onClose);
    return () => window.removeEventListener('popstate', onClose);
  }, [onClose]);

  // the on-screen keyboard covers the page without resizing it: keep the results above it
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const fit = () => root.current?.style.setProperty('--finder-vh', `${vv.height}px`);
    fit();
    vv.addEventListener('resize', fit);
    return () => vv.removeEventListener('resize', fit);
  }, []);

  const groups = useMemo(() => engine?.find(query, lang) ?? [], [engine, query, lang]);
  const total = groups.reduce((n, g) => n + g.total, 0);
  const asked = query.trim() !== '';

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return; // still typing an accent
    const links = [...(root.current?.querySelectorAll<HTMLElement>('.finder__hit') ?? [])];
    const at = links.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      links[Math.min(at + 1, links.length - 1)]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      (at > 0 ? links[at - 1] : input.current)?.focus();
    } else if (e.key === 'Enter' && document.activeElement === input.current) {
      e.preventDefault();
      links[0]?.click();
    } else if (e.key === 'Tab') {
      // stay inside the dialog
      const stops = [...(root.current?.querySelectorAll<HTMLElement>('input, button, a') ?? [])];
      const edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? stops[stops.length - 1] : stops[0]).focus();
      }
    }
  };

  return (
    <>
      <motion.div
        className="sidebar-scrim"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      />
      <motion.div
        ref={root}
        className="finder"
        role="dialog"
        aria-modal="true"
        aria-label={s.title}
        onKeyDown={onKeyDown}
        initial={{ opacity: 0, scaleX: 0.94 }}
        animate={{ opacity: 1, scaleX: 1 }}
        exit={{ opacity: 0, scaleX: 0.94 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
        <div className="finder__bar lglass">
          <SearchIcon />
          <input
            ref={input}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder={s.placeholder}
            aria-label={s.placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="sidebar__close" onClick={onClose} aria-label={s.close}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <p className="sr-only" role="status">
          {asked && engine ? `${total} ${s.results}` : ''}
        </p>

        {asked && (
          <div className="finder__results lglass">
            <div className="finder__scroll" data-lenis-prevent>
              {!engine && <p className="finder__note">{failed ? s.failed : s.loading}</p>}
              {engine && total === 0 && <p className="finder__note">{s.empty}</p>}
              {engine &&
                groups.map((g) => (
                  <section key={g.kind} aria-labelledby={`finder-${g.kind}`}>
                    <h2 id={`finder-${g.kind}`} className="sidebar__heading">
                      {s.kinds[g.kind]} · {g.total}
                    </h2>
                    <ul>
                      {g.hits.map((h) => (
                        <li key={h.to}>
                          <a className="finder__hit" href={href(h.to)} onClick={onClose}>
                            {h.thumb && <img src={h.thumb} alt="" loading="lazy" decoding="async" />}
                            <span className="finder__text">
                              <span className="finder__title">{highlight(h.title, query, engine)}</span>
                              {h.meta && <span className="finder__meta">{highlight(h.meta, query, engine)}</span>}
                              {h.snippet && <span className="finder__meta">{highlight(h.snippet, query, engine)}</span>}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
}
