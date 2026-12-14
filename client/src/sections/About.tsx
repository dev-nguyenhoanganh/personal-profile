import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLang } from '@/i18n';

// One paragraph of the hello. It fades up as it scrolls into view; the pane itself moves
// over the pinned photo, which gives the parallax.
function Line({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0.25, 1, 1, 0.5]);
  return (
    <motion.p ref={ref} className="about__line" style={reduced ? undefined : { opacity }}>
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
            <Line key={i} text={text} />
          ))}
        </div>
      ))}
      </div>
    </section>
  );
}
