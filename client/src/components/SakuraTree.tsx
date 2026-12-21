import { useEffect, useRef, type CSSProperties } from 'react';
import { asset } from '@/asset';

// The footer scene: a hand-drawn isometric patch of grass with a cherry tree and someone
// reading against its trunk. The picture itself stays still; a thin SVG layer on top carries
// the motion, all on one 14s breath of wind: a page turns slowly while the air is calm, then
// a gust crosses the scene, shakes a handful of petals loose and flips the next page fast.
// Positions come from a fixed seed, so the prerendered page and the browser draw the same.
// With reduced motion only the picture is shown (see .sakura in global.css).

// the picture's own size; the overlay uses the same coordinates
const W = 1561;
const H = 1541;

// small deterministic random, same numbers on every render
function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PINKS = ['#fbd9e2', '#f6c2d2', '#f3a9c0', '#fde4ec'];

// petals the gust shakes out of the crown: they start inside it and land on the grass
const GUST = Array.from({ length: 26 }, (_, i) => {
  const rnd = seeded(300 + i);
  const x = 380 + rnd() * 860;
  const y = 170 + rnd() * 440;
  return {
    x,
    y,
    dx: 260 + rnd() * 320,
    dy: 820 + rnd() * 240 - y,
    turn: 240 + rnd() * 360,
    delay: rnd() * 1.6,
    size: 1.4 + rnd() * 0.8,
    fill: PINKS[Math.floor(rnd() * PINKS.length)],
  };
});

// a few petals that keep drifting down even when the air is still
const DRIFT = Array.from({ length: 5 }, (_, i) => {
  const rnd = seeded(400 + i);
  return {
    x: 360 + rnd() * 900,
    y: 280 + rnd() * 300,
    delay: -rnd() * 14,
    dur: 11 + rnd() * 6,
    size: 1.2 + rnd() * 0.5,
    fill: PINKS[Math.floor(rnd() * PINKS.length)],
  };
});

// one sakura petal, centred on 0 0, with the little notch at its tip
const PETAL = 'M0 -13 C9 -13 15 -4 11 6 C8 13 -8 13 -11 6 C-15 -4 -9 -13 -3 -12 L0 -8 Z';

export default function SakuraTree() {
  const ref = useRef<HTMLDivElement>(null);

  // only let the wind blow while the footer is on screen
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => el.classList.toggle('is-playing', entry.isIntersecting), {
      rootMargin: '80px 0px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="sakura" aria-hidden="true" ref={ref}>
      <img
        className="sakura__scene"
        src={asset('images/sakura-reader-880.webp')}
        srcSet={[480, 880, 1320].map((w) => `${asset(`images/sakura-reader-${w}.webp`)} ${w}w`).join(', ')}
        sizes="(max-width: 720px) min(86vw, 360px), clamp(280px, 28vw, 420px)"
        width={W}
        height={H}
        loading="lazy"
        decoding="async"
        alt=""
      />
      <svg className="sakura__fx" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
        {/* the gust: soft strokes that sweep across from the left */}
        <g className="sakura__wind" fill="none" strokeLinecap="round">
          <path d="M-60 420 C200 380 420 460 700 410 S1180 360 1620 400" />
          <path d="M-60 640 C240 610 480 690 760 640 S1240 600 1620 630" />
          <path d="M-60 250 C260 220 520 280 820 240 S1300 210 1620 236" />
        </g>

        {/* the page that turns, laid over the open book on the reader's knees */}
        <g transform="translate(684 930) rotate(-16)">
          <path className="sakura__page" d="M0 0 L58 -9 L56 -34 L-2 -24 Z" />
        </g>

        {GUST.map((p, i) => (
          <g key={i} transform={`translate(${p.x.toFixed(0)} ${p.y.toFixed(0)})`}>
            <path
              className="sakura__gust"
              d={PETAL}
              fill={p.fill}
              style={
                {
                  '--dx': `${p.dx.toFixed(0)}px`,
                  '--dy': `${p.dy.toFixed(0)}px`,
                  '--turn': `${p.turn.toFixed(0)}deg`,
                  '--s': p.size.toFixed(2),
                  animationDelay: `${p.delay.toFixed(2)}s`,
                } as CSSProperties
              }
            />
          </g>
        ))}
        {DRIFT.map((p, i) => (
          <g key={i} transform={`translate(${p.x.toFixed(0)} ${p.y.toFixed(0)})`}>
            <path
              className="sakura__drift"
              d={PETAL}
              fill={p.fill}
              style={
                {
                  '--s': p.size.toFixed(2),
                  animationDelay: `${p.delay.toFixed(2)}s`,
                  animationDuration: `${p.dur.toFixed(1)}s`,
                } as CSSProperties
              }
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
