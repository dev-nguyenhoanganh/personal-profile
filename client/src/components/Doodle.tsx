import { motion } from 'motion/react';

// Little hand-drawn marks that sketch themselves in when they scroll into view.
const paths = {
  sun: [
    'M24 14c5 0 9 4 9 9.5S29 33 24 33s-9-4-9-9.5S19 14 24 14z',
    'M24 4v5M24 38v5M6 23.5h5M37 23.5h5M11 10l3.5 3.5M33.5 33.5 37 37M37 10l-3.5 3.5M14.5 33.5 11 37',
  ],
  leaf: ['M8 40C10 20 22 8 42 6c-1 20-12 32-32 34z', 'M8 40C16 30 24 22 34 14'],
  peak: ['M3 40 17 15l7 11 6-8 15 22', 'M14 21l3 3 3-3'],
  squiggle: ['M2 24c5-8 9-8 13 0s9 8 13 0 9-8 13 0'],
  heart: ['M24 40S6 29 6 17c0-6 5-10 10-10 4 0 7 2 8 6 1-4 4-6 8-6 5 0 10 4 10 10 0 12-18 23-18 23z'],
};

export type DoodleKind = keyof typeof paths;

export default function Doodle({ kind, className = '' }: { kind: DoodleKind; className?: string }) {
  return (
    <svg className={`doodle doodle--${kind} ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      {paths[kind].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.3 + i * 0.25, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  );
}
