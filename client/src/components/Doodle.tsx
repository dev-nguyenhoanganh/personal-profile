import { motion } from 'motion/react';

// The site's one signature detail: a few hand-drawn contour lines, like the corner of a
// hiking map. They sketch in once when they come into view.
const lines = ['M4 34c6-10 14-14 22-12s14 6 18 0', 'M8 40c6-8 12-11 19-9s11 5 15 0', 'M14 28c4-6 9-8 14-7s8 3 11 0'];

export default function Doodle({ className = '' }: { kind?: string; className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      {lines.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  );
}
