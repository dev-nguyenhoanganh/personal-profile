import { motion, useReducedMotion } from 'motion/react';

export type HobbyId = 'running' | 'mountains' | 'photography' | 'walking';

// Small line drawings for the hobby cards, in the same hand-drawn spirit as Doodle:
// soft filled shapes underneath, accent strokes on top that sketch in once in view.
type Shape = { d: string; dashed?: boolean };
type Art = { fills: { d: string; tone: 'sun' | 'soft' }[]; lines: Shape[] };

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

const art: Record<HobbyId, Art> = {
  running: {
    fills: [{ d: circle(122, 26, 13), tone: 'sun' }],
    lines: [
      { d: circle(86, 23, 4.4) },
      { d: 'M71 35l8-4.5 6.5 3.5 3.5 6.5h6.5' },
      { d: 'M79 31l-3.5 11 7.5 5.5-2 13' },
      { d: 'M75.5 42l-4.5 9-8.5 1' },
      { d: 'M8 72c26-6 52-6 78-2s50 4 66-2' },
      { d: 'M20 80c30-4 70-3 120 0', dashed: true },
    ],
  },
  mountains: {
    fills: [
      { d: circle(124, 22, 11), tone: 'sun' },
      { d: 'M6 80l42-52 22 28 14-16 40 40z', tone: 'soft' },
    ],
    lines: [
      { d: 'M6 80l42-52 22 28 14-16 40 40z' },
      { d: 'M38 41l10 6 8-7' },
      { d: 'M60 30l3-4 3 4', dashed: true },
    ],
  },
  photography: {
    fills: [
      { d: 'M56 26h48a12 12 0 0 1 12 12v26a12 12 0 0 1-12 12H56a12 12 0 0 1-12-12V38a12 12 0 0 1 12-12z', tone: 'soft' },
      { d: circle(80, 51, 15), tone: 'sun' },
    ],
    lines: [
      { d: 'M56 26h48a12 12 0 0 1 12 12v26a12 12 0 0 1-12 12H56a12 12 0 0 1-12-12V38a12 12 0 0 1 12-12z' },
      { d: 'M62 26l5-9h26l5 9' },
      { d: circle(80, 51, 15) },
      { d: circle(80, 51, 6) },
      { d: 'M18 30h12M14 44h10M132 36h14M136 50h10', dashed: true },
    ],
  },
  walking: {
    fills: [
      { d: circle(126, 20, 10), tone: 'sun' },
      { d: 'M40 62c-14 0-20-9-20-20 0-13 10-27 20-34 10 7 20 21 20 34 0 11-6 20-20 20z', tone: 'soft' },
    ],
    lines: [
      { d: 'M40 62c-14 0-20-9-20-20 0-13 10-27 20-34 10 7 20 21 20 34 0 11-6 20-20 20z' },
      { d: 'M40 82V42M40 52l-7-6M40 46l6-5' },
      { d: 'M76 84c4-10 18-12 26-20s4-16 18-24 24-6 34-12' },
      { d: 'M88 84c4-8 16-10 24-17', dashed: true },
    ],
  },
};

export default function HobbyArt({ id }: { id: HobbyId }) {
  const reduce = useReducedMotion();
  const { fills, lines } = art[id];
  return (
    <svg className="hobby__art" viewBox="0 0 160 90" aria-hidden="true">
      {fills.map((f) => (
        <path key={f.d} d={f.d} className={`hobby__fill hobby__fill--${f.tone}`} />
      ))}
      {lines.map((l, i) => (
        <motion.path
          key={l.d}
          d={l.d}
          className={l.dashed ? 'hobby__line hobby__line--dashed' : 'hobby__line'}
          initial={reduce || l.dashed ? false : { pathLength: 0 }}
          whileInView={reduce || l.dashed ? undefined : { pathLength: 1 }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  );
}
