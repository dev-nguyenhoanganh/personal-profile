import { motion, type HTMLMotionProps } from 'motion/react';

// A gentle fade and rise the first time content scrolls into view.
export default function Reveal({ delay = 0, y = 16, ...rest }: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, delay: Math.min(delay, 0.3), ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    />
  );
}
