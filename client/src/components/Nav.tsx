import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useLang } from '@/i18n';
import { href, useRouter } from '@/router';

const ids = ['story', 'work', 'career', 'photography', 'outdoors', 'writing'] as const;

// Floating glass pill with section links and the VI/EN switch. On the home page the
// active section is tracked with IntersectionObserver; on writing pages "Writing" stays lit.
export default function Nav() {
  const { t, lang, setLang } = useLang();
  const { path } = useRouter();
  const onHome = path === '/';
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!onHome) {
      setActive(path.startsWith('/writing') ? 'writing' : '');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['top', ...ids].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome, path]);

  return (
    <motion.nav
      className="nav glass"
      aria-label="Sections"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <a href={onHome ? '#top' : href('/')} className="nav__mark" aria-label="Home">
        <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
          <path d="M2 26 12 10l5 8 4-5 9 13z" fill="currentColor" />
        </svg>
      </a>
      <ul>
        {ids.map((id) => {
          const [long, short] = t.nav[id];
          const to = id === 'writing' && !onHome ? href('/writing') : onHome ? `#${id}` : href(`/#${id}`);
          return (
            <li key={id}>
              <a href={to} aria-current={active === id ? 'true' : undefined}>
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
