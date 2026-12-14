import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLang } from '@/i18n';

// One paragraph of the hello. Each drifts at its own pace as it passes through the
// screen, so the text feels layered over the page rather than printed on it.
function Line({ text, depth, last }: { text: string; depth: number; last?: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [depth, -depth]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.8, 1], [0.15, 1, 1, 0.35]);
  return (
    <motion.p
      ref={ref}
      className={last ? 'about__line about__line--last' : 'about__line'}
      style={reduced ? undefined : { y, opacity }}>
      {text}
    </motion.p>
  );
}

// The rest of the hello, on a pane of liquid glass that scrolls over the pinned intro photo:
// who I am, in my own words.
export default function About() {
  const { t } = useLang();
  const parts = t.about.parts;
  return (
    <section className="about" aria-label={t.about.label}>
      <div className="about__glass">
      {parts.map((part, pi) => (
        <div className="about__part" key={pi}>
          {part.map((text, i) => (
            <Line
              key={i}
              text={text}
              depth={10 + ((i + pi) % 3) * 8}
              last={pi === parts.length - 1 && i === part.length - 1}
            />
          ))}
        </div>
      ))}
      </div>
    </section>
  );
}
