import { motion } from 'motion/react';
import { useLang } from '@/i18n';
import { href, useRouter } from '@/router';
import { useTheme } from '@/theme';

const pages = ['story', 'work', 'photography', 'mountains', 'writing'] as const;

// Floating glass pill: one link per page plus the VI/EN switch. The highlight slides
// to the current page with a shared layout animation.
export default function Nav() {
  const { t, lang, setLang } = useLang();
  const { path } = useRouter();
  const { theme, toggle } = useTheme();
  const active = pages.find((p) => path === `/${p}` || path.startsWith(`/${p}/`)) ?? '';

  return (
    <>
    <motion.nav
      className="nav glass"
      aria-label="Pages"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <a href={href('/')} className="nav__mark" aria-label="Home" aria-current={path === '/' ? 'page' : undefined}>
        <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
          <path d="M2 26 12 10l5 8 4-5 9 13z" fill="currentColor" />
        </svg>
      </a>
      <ul>
        {pages.map((id) => {
          const [long, short] = t.nav[id];
          return (
            <li key={id}>
              <a href={href(`/${id}`)} aria-current={active === id ? 'page' : undefined}>
                {active === id && (
                  <motion.span layoutId="nav-pill" className="nav__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="nav__label nav__label--long">{long}</span>
                <span className="nav__label nav__label--short">{short}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </motion.nav>
    {/* language + theme live in their own small pill so the page links have room on phones */}
    <motion.div
      className="nav-tools glass"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.75, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <div className="lang" role="group" aria-label="Language">
        {(['vi', 'en'] as const).map((l) => (
          <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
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
    </motion.div>
    </>
  );
}
