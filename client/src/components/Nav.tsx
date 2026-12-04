import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const links = [
  { id: 'work', label: 'Work with me', short: 'Work' },
  { id: 'career', label: 'Career', short: 'Career' },
  { id: 'photography', label: 'Photography', short: 'Photos' },
  { id: 'outdoors', label: 'Running & climbing', short: 'Outdoors' },
];

// Floating glass pill. The active section is tracked with IntersectionObserver and the
// highlight slides between links with a shared layout animation.
export default function Nav() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['top', ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <motion.nav
      className="nav glass"
      aria-label="Sections"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <a href="#top" className="nav__mark" aria-label="Back to top">
        <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
          <path d="M2 26 12 10l5 8 4-5 9 13z" fill="currentColor" />
        </svg>
      </a>
      <ul>
        {links.map((l) => (
          <li key={l.id}>
            <a href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}>
              {active === l.id && <motion.span layoutId="nav-pill" className="nav__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="nav__label nav__label--long">{l.label}</span>
              <span className="nav__label nav__label--short">{l.short}</span>
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
