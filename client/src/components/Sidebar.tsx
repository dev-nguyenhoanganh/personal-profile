import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLang } from '@/i18n';
import { href, useRouter } from '@/router';
import { useTheme } from '@/theme';
import { toggleMusic, useMusic } from '@/music';
import { lockScroll } from '@/hooks/useSmoothScroll';
import { isWithin, navigation, navLabel, type NavIcon, type NavItem } from '@/content/navigation';

const WIDE = '(min-width: 1024px)';
const ease = [0.22, 1, 0.36, 1] as const;

function useMedia(query: string) {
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

const icons: Record<NavIcon, string> = {
  story: 'M5 4.5h9.5A3.5 3.5 0 0 1 18 8v11.5H8.5A3.5 3.5 0 0 1 5 16zM9 9h5M9 12.5h5',
  work: 'M4 8.5h16v10H4zM9 8.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2.5M4 13h16',
  camera: 'M4 8h3.5L9 5.5h6L16.5 8H20v11H4zM12 16.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  album: 'M5 5h14v14H5zM5 15l4-4 4 4 2-2 4 4M14.5 9.5h.01',
  mountain: 'M3 19 9.5 8l4 6.5 2.5-3.5L21 19z',
  pen: 'M15 5l4 4L9 19H5v-4zM13 7l4 4',
  heart: 'M12 19s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 2.5C19 14.6 12 19 12 19z',
  folder: 'M4 6.5h5.5l2 2H20V18H4z',
};

function Icon({ name }: { name: NavIcon }) {
  return (
    <svg className="sidebar__icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
      <path d="M2 26 12 10l5 8 4-5 9 13z" fill="currentColor" />
    </svg>
  );
}

// True while the given part of the home hero still fills most of the screen. The hero is
// meant to be quiet, so the menu steps aside there and slides in with the next section. The
// wide sidebar waits for the whole hero (its About pane sits where the sidebar would); the
// phone top bar only for the first screen.
function useHeroCovering(path: string, selector: string) {
  const [covering, setCovering] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const hero = document.querySelector(selector) ?? document.querySelector('.hero');
      setCovering(!!hero && hero.getBoundingClientRect().bottom > window.innerHeight * 0.45);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    // The new page mounts only after the page transition, so a check right after the route
    // change finds no hero yet. Watch the DOM instead: when the hero appears (or leaves),
    // measure again. Mutations are batched into one check per frame.
    const watch = new MutationObserver(queue);
    watch.observe(document.body, { childList: true, subtree: true });
    check();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(raf);
      watch.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [path, selector]);
  return covering;
}

// Soft piano on/off: a note while off, three little bars that breathe while it plays
function MusicToggle() {
  const { lang } = useLang();
  const on = useMusic();
  const label = lang === 'vi' ? (on ? 'Tắt nhạc' : 'Bật nhạc nhẹ') : on ? 'Turn music off' : 'Play soft music';
  return (
    <motion.button
      type="button"
      className="theme-toggle music-toggle"
      data-on={on ? '' : undefined}
      onClick={toggleMusic}
      whileTap={{ scale: 0.85 }}
      aria-label={label}
      title={label}
      aria-pressed={on}>
      {on ? (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className="music-toggle__bars">
          <rect x="5" y="8" width="2.6" height="8" rx="1.3" />
          <rect x="10.7" y="5" width="2.6" height="14" rx="1.3" />
          <rect x="16.4" y="9" width="2.6" height="6" rx="1.3" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M9 18.5V6.2l10-2.2v12.2" />
          <circle cx="6.6" cy="18.5" r="2.4" />
          <circle cx="16.6" cy="16.2" r="2.4" />
        </svg>
      )}
    </motion.button>
  );
}

// Language switch, music and light/dark toggle
function Tools() {
  const { lang, setLang } = useLang();
  const { theme, toggle } = useTheme();
  return (
    <div className="nav-tools">
      <div className="lang" role="group" aria-label="Language">
        {(['vi', 'en'] as const).map((l) => (
          <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <MusicToggle />
      <motion.button
        type="button"
        className="theme-toggle"
        onClick={toggle}
        whileTap={{ scale: 0.85, rotate: -20 }}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={theme === 'dark'}>
        <motion.svg key={theme} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
          {theme === 'dark' ? (
            <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
          ) : (
            <>
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
            </>
          )}
        </motion.svg>
      </motion.button>
    </div>
  );
}

function Entry({ item, depth, onNavigate }: { item: NavItem; depth: number; onNavigate?: () => void }) {
  const { t, lang } = useLang();
  const { path } = useRouter();
  const current = path === item.path;
  const within = isWithin(item, path);
  const [open, setOpen] = useState(within);
  const label = navLabel(item.label, t, lang);
  const kids = item.children ?? [];
  const listId = `sub-${item.id}`;

  return (
    <li>
      <div className="sidebar__row">
        <a
          href={href(item.path)}
          className="sidebar__link"
          data-depth={depth}
          aria-current={current ? 'page' : undefined}
          data-within={within && !current ? '' : undefined}
          onClick={onNavigate}>
          {current && <motion.span layoutId="sidebar-pill" className="sidebar__pill" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
          {item.icon && <Icon name={item.icon} />}
          <span className="sidebar__label">{label}</span>
        </a>
        {kids.length > 0 && (
          <button
            type="button"
            className="sidebar__fold"
            aria-expanded={open}
            aria-controls={listId}
            aria-label={`${label}: ${open ? (lang === 'vi' ? 'thu gọn' : 'collapse') : lang === 'vi' ? 'mở rộng' : 'expand'}`}
            onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        )}
      </div>
      <AnimatePresence initial={false}>
        {kids.length > 0 && open && (
          <motion.ul
            id={listId}
            className="sidebar__sub"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}>
            {kids.map((c) => (
              <Entry key={c.id} item={c} depth={depth + 1} onNavigate={onNavigate} />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

function Menu({ onNavigate }: { onNavigate?: () => void }) {
  const { lang } = useLang();
  return (
    <nav className="sidebar__nav" aria-label={lang === 'vi' ? 'Các trang' : 'Pages'}>
      {navigation.map((g) => (
        <div key={g.id} className="sidebar__group">
          <p className="sidebar__heading" id={`nav-${g.id}`}>
            {g.label[lang]}
          </p>
          <ul aria-labelledby={`nav-${g.id}`}>
            {g.items.map((item) => (
              <Entry key={item.id} item={item} depth={0} onNavigate={onNavigate} />
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Brand({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useLang();
  const { path } = useRouter();
  return (
    <a href={href('/')} className="sidebar__brand" aria-current={path === '/' ? 'page' : undefined} onClick={onNavigate}>
      <span className="sidebar__mark">
        <Mark />
      </span>
      <span className="sidebar__who">
        <span className="sidebar__name">{t.hero.name}</span>
        <span className="sidebar__role">{t.hero.role}</span>
      </span>
    </a>
  );
}

// Site menu. Wide screens: a panel fixed to the left edge. Narrow screens: a small bar with a
// Menu button that slides the same panel in as a drawer.
export default function Sidebar() {
  const wide = useMedia(WIDE);
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const drawerOpen = open && !wide;
  const { path } = useRouter();
  const stepAside = useHeroCovering(path, '.hero') && wide;
  const barAside = useHeroCovering(path, '.intro__screen') && !wide && !open ? '' : undefined;

  useEffect(() => {
    if (!drawerOpen) return;
    lockScroll(true);
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPop = () => setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('popstate', onPop);
    const opener = button.current;
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('popstate', onPop);
      opener?.focus({ preventScroll: true });
    };
  }, [drawerOpen]);

  if (wide) {
    return (
      <motion.aside
        className="sidebar lglass"
        data-aside={stepAside ? '' : undefined}
        initial={{ x: -24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease }}>
        <Brand />
        <Menu />
        <div className="sidebar__foot">
          <Tools />
        </div>
      </motion.aside>
    );
  }

  const close = () => setOpen(false);
  return (
    <>
      <motion.div
        className="topbar lglass"
        data-aside={barAside}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease }}>
        <a href={href('/')} className="topbar__mark" aria-label="Home">
          <Mark />
        </a>
        <button
          ref={button}
          type="button"
          className="topbar__menu"
          aria-expanded={drawerOpen}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M4 8h16M4 16h10" />
          </svg>
          Menu
        </button>
      </motion.div>
      <motion.div
        className="topbar-tools"
        data-aside={barAside}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8, ease }}>
        <Tools />
      </motion.div>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              key="scrim"
              className="sidebar-scrim"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.aside
              key="drawer"
              id="site-menu"
              className="sidebar sidebar--drawer lglass"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              data-lenis-prevent
              initial={{ x: '-105%' }}
              animate={{ x: 0 }}
              exit={{ x: '-105%' }}
              transition={{ duration: 0.45, ease }}>
              <div className="sidebar__top">
                <Brand onNavigate={close} />
                <button ref={closeBtn} type="button" className="sidebar__close" onClick={close} aria-label={lang === 'vi' ? 'Đóng menu' : 'Close menu'}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
              <Menu onNavigate={close} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
