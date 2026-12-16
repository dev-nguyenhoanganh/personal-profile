import { useEffect, useRef, useState, type MouseEvent, type ReactNode, type RefObject } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLang } from '@/i18n';
import Reveal from '@/components/Reveal';
import { href } from '@/router';
import Doodle from '@/components/Doodle';
import { scrollToElement } from '@/hooks/useSmoothScroll';

const pad = (n: number) => String(n).padStart(2, '0');
const pill = { type: 'spring', stiffness: 380, damping: 34 } as const;

// "My story" from the previous site, told as chapters. On wide screens a sticky glass index
// on the left marks the chapter in view and jumps to any chapter. On phones the index turns
// into a small pill under the top bar ("02 / 05 · University") that opens the same list.
export default function Story() {
  const { t } = useLang();
  const chapters = t.story.chapters;
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const body = useRef<HTMLDivElement>(null);

  // The chapter in view is the last one whose top has passed a third of the way down the
  // screen, so a short chapter still lights up after jumping to it.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight / 3;
      let i = 0;
      refs.current.forEach((el, n) => {
        if (el && el.getBoundingClientRect().top <= line) i = n;
      });
      setActive(i);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Glide to a chapter and hand it keyboard focus, so Tab carries on from there.
  const goTo = (i: number) => (e: MouseEvent<HTMLAnchorElement>) => {
    const el = refs.current[i];
    if (!el) return;
    e.preventDefault();
    scrollToElement(el);
    history.replaceState(null, '', `#chapter-${i + 1}`);
    el.focus({ preventScroll: true });
  };

  const links = (layoutId: string, onPick?: () => void) => (
    <ol>
      {chapters.map((c, i) => (
        <li key={c.label}>
          <a
            href={`#chapter-${i + 1}`}
            aria-current={i === active ? 'true' : undefined}
            onClick={(e) => {
              goTo(i)(e);
              onPick?.();
            }}>
            {i === active && <motion.span layoutId={layoutId} className="story__pill" transition={pill} />}
            <span className="story__num">{pad(i + 1)}</span>
            <span>{c.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <section id="story" className="section story" aria-labelledby="story-title">
      <div className="section__head text-pane">
        <Reveal>
          <p className="eyebrow">{t.story.eyebrow}</p>
          <h2 id="story-title" className="doodled">{t.story.title}
            <Doodle kind="leaf" />
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">{t.story.lede}</p>
        </Reveal>
      </div>

      <div className="story__body" ref={body}>
        <nav className="story__index" aria-label={t.story.indexLabel}>
          {links('story-pill')}
        </nav>
        <ChapterJump body={body} active={active} links={links} />
        <div className="story__chapters">
          {chapters.map((c, i) => (
            <article
              key={c.label}
              id={`chapter-${i + 1}`}
              className="chapter text-pane"
              tabIndex={-1}
              ref={(el) => {
                refs.current[i] = el;
              }}>
              <Reveal>
                <p className="chapter__label">
                  {pad(i + 1)} · {c.label}
                </p>
                <h3>{c.title}</h3>
                {c.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {'link' in c && c.link && (
                  <a className="chapter__link" href={href(`/writing/${c.link.slug}`)}>
                    {c.link.label} →
                  </a>
                )}
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type JumpProps = {
  body: RefObject<HTMLDivElement | null>;
  active: number;
  links: (layoutId: string, onPick?: () => void) => ReactNode;
};

// Phone/tablet chapter pill (CSS shows it only at ≤900px). It appears once the chapters
// reach the top of the screen, fills a thin progress line as you read, and steps away
// again before the footer.
function ChapterJump({ body, active, links }: JumpProps) {
  const { t } = useLang();
  const total = t.story.chapters.length;
  const [shown, setShown] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = body.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setShown(r.top < 140 && r.bottom > vh * 0.3);
      setProgress(Math.min(1, Math.max(0, (vh * 0.5 - r.top) / (r.height - vh * 0.2))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [body]);

  // the list closes on Escape (focus back on the pill), on a tap outside, or once the pill hides
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);
  const visible = shown || open;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={root}
          className="story__jump"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
          <button
            ref={toggle}
            type="button"
            className="story__jump-toggle"
            aria-expanded={open}
            aria-controls="story-jump-list"
            onClick={() => setOpen((o) => !o)}>
            <span className="sr-only">{t.story.jumpLabel} </span>
            <span className="story__num">
              {pad(active + 1)} / {pad(total)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="story__jump-label">{t.story.chapters[active].label}</span>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
            <span className="story__progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${progress})` }} />
            </span>
          </button>
          {open && (
            <nav id="story-jump-list" className="story__jump-list" aria-label={t.story.indexLabel}>
              {links('story-jump-pill', () => setOpen(false))}
            </nav>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
