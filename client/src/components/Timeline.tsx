import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import Reveal from '@/components/Reveal';

type Stop = { id: string; content: ReactNode };

// Cards down a rail that sits outside them and fills as you scroll through the list.
export default function Timeline({ stops, labelledBy }: { stops: Stop[]; labelledBy?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol className="timeline" ref={ref} aria-labelledby={labelledBy}>
      <div className="timeline__rail" aria-hidden="true">
        <motion.div className="timeline__fill" style={{ scaleY: fill }} />
      </div>
      {stops.map((s) => (
        <li key={s.id} className="timeline__item">
          <span className="timeline__dot" aria-hidden="true" />
          <Reveal>{s.content}</Reveal>
        </li>
      ))}
    </ol>
  );
}
