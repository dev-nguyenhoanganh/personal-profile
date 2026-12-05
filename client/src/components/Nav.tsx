import { motion } from 'motion/react';
import { useLang } from '@/i18n';
import { href, useRouter } from '@/router';

const pages = ['story', 'work', 'photography', 'mountains', 'writing'] as const;

// Floating glass pill: one link per page plus the VI/EN switch. The highlight slides
// to the current page with a shared layout animation.
export default function Nav() {
  const { t, lang, setLang } = useLang();
  const { path } = useRouter();
  const active = pages.find((p) => path === `/${p}` || path.startsWith(`/${p}/`)) ?? '';

  return (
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
      <div className="lang" role="group" aria-label="Language">
        {(['vi', 'en'] as const).map((l) => (
          <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </motion.nav>
  );
}
