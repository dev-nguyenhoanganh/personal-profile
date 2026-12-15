import type { CSSProperties } from 'react';

// A cherry tree on a patch of grass for the footer: drawn in SVG from a fixed seed, so the
// prerendered page and the browser draw the same tree. The crown sways and a few petals
// drift down; with reduced motion both stay still (see .sakura in global.css).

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

const W = 640;
const H = 400;
const GROUND = 352;

// where the blossom clouds sit: [x, y, spread x, spread y, count]
const CLUSTERS: [number, number, number, number, number][] = [
  [150, 150, 70, 46, 70],
  [250, 104, 84, 52, 90],
  [356, 92, 80, 50, 90],
  [452, 122, 70, 44, 70],
  [520, 168, 52, 34, 46],
  [300, 160, 96, 46, 80],
  [196, 198, 60, 34, 46],
  [412, 186, 66, 34, 50],
  [96, 206, 44, 30, 34],
];
const PINKS = ['#fbe3ea', '#f8cfdc', '#f4b6c9', '#ef9fb7', '#fde9ef', '#f6c2d2'];

function buildBlossoms() {
  const rnd = seeded(7);
  const dots: { x: number; y: number; r: number; c: string; o: number }[] = [];
  for (const [cx, cy, sx, sy, n] of CLUSTERS) {
    for (let i = 0; i < n; i++) {
      // gaussian-ish spread: denser in the middle of each cloud
      const a = rnd() * Math.PI * 2;
      const d = Math.sqrt(rnd()) * (0.55 + rnd() * 0.45);
      dots.push({
        x: cx + Math.cos(a) * sx * d,
        y: cy + Math.sin(a) * sy * d,
        r: 3.2 + rnd() * 5.5,
        c: PINKS[Math.floor(rnd() * PINKS.length)],
        o: 0.55 + rnd() * 0.45,
      });
    }
  }
  // lighter dots on top, so the crown has a sunlit upper side
  return dots.sort((p, q) => q.y - p.y);
}

function buildGrass() {
  const rnd = seeded(21);
  const blades: string[] = [];
  for (let i = 0; i < 150; i++) {
    const x = rnd() * W;
    const h = 8 + rnd() * 16;
    const lean = (rnd() - 0.5) * 10;
    const y = GROUND + 6 + rnd() * 30;
    blades.push(`M${x.toFixed(1)} ${y.toFixed(1)} q${(lean / 2).toFixed(1)} ${(-h / 2).toFixed(1)} ${lean.toFixed(1)} ${(-h).toFixed(1)}`);
  }
  return blades.join(' ');
}

const BLOSSOMS = buildBlossoms();
const GRASS = buildGrass();
const PETALS = Array.from({ length: 14 }, (_, i) => {
  const rnd = seeded(100 + i);
  return { left: 8 + rnd() * 70, delay: -rnd() * 14, dur: 9 + rnd() * 7, size: 7 + rnd() * 5, drift: 60 + rnd() * 120 };
});

export default function SakuraTree() {
  return (
    <div className="sakura" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax meet">
        <defs>
          <linearGradient id="sk-bark" x1="0" x2="1">
            <stop offset="0" stopColor="#3a2620" />
            <stop offset="0.55" stopColor="#5a3c30" />
            <stop offset="1" stopColor="#2e1f1a" />
          </linearGradient>
          <linearGradient id="sk-hill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fae5a" />
            <stop offset="1" stopColor="#3e6b34" />
          </linearGradient>
          <radialGradient id="sk-glow" cx="0.5" cy="0.45" r="0.5">
            <stop offset="0" stopColor="#f7c3d2" stopOpacity="0.55" />
            <stop offset="1" stopColor="#f7c3d2" stopOpacity="0" />
          </radialGradient>
          <filter id="sk-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.1" />
          </filter>
        </defs>

        {/* grass */}
        <ellipse cx="320" cy={GROUND + 6} rx="330" ry="10" fill="#000" opacity="0.18" />
        <path
          d={`M-10 ${GROUND + 4} C120 ${GROUND - 14} 260 ${GROUND - 10} 360 ${GROUND - 2} S560 ${GROUND - 16} 650 ${GROUND - 4} L650 ${H} L-10 ${H} Z`}
          fill="url(#sk-hill)"
        />
        <path d={GRASS} stroke="#8fc067" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.75" />

        <g className="sakura__tree">
          {/* trunk and branches, tapering towards the tips */}
          <path
            d={`M146 ${GROUND + 2} C162 ${GROUND - 8} 166 300 172 270 C178 244 190 222 228 180 L246 194 C222 216 214 236 212 262 C210 296 214 ${GROUND - 10} 232 ${GROUND + 2} Z`}
            fill="url(#sk-bark)"
          />
          <g fill="none" stroke="url(#sk-bark)" strokeLinecap="round">
            <path d="M226 190 C262 160 300 140 352 112" strokeWidth="10" />
            <path d="M300 146 C350 140 404 136 452 124" strokeWidth="7" />
            <path d="M404 136 C440 150 484 160 520 170" strokeWidth="5" />
            <path d="M232 186 C220 160 232 128 252 104" strokeWidth="7" />
            <path d="M196 222 C168 210 136 192 108 204" strokeWidth="7" />
            <path d="M160 204 C152 184 150 168 150 150" strokeWidth="4.5" />
            <path d="M352 112 C366 100 372 92 380 80" strokeWidth="4" />
            <path d="M320 132 C318 112 306 98 292 88" strokeWidth="3.5" />
            <path d="M440 128 C452 112 456 104 466 96" strokeWidth="3" />
            <path d="M262 168 C282 172 300 178 316 186" strokeWidth="3.5" />
          </g>

          {/* soft volume under the flowers, then the flowers */}
          {CLUSTERS.map(([x, y, sx, sy], i) => (
            <ellipse key={i} cx={x} cy={y} rx={sx * 1.2} ry={sy * 1.2} fill="url(#sk-glow)" />
          ))}
          <g filter="url(#sk-soft)">
            {BLOSSOMS.map((b, i) => (
              <circle key={i} cx={b.x.toFixed(1)} cy={b.y.toFixed(1)} r={b.r.toFixed(1)} fill={b.c} opacity={b.o.toFixed(2)} />
            ))}
          </g>
        </g>

        {/* a few petals already on the grass */}
        <g fill="#f6c2d2" opacity="0.9">
          <ellipse cx="236" cy={GROUND + 12} rx="3.5" ry="2" />
          <ellipse cx="300" cy={GROUND + 20} rx="3" ry="1.8" />
          <ellipse cx="128" cy={GROUND + 16} rx="3" ry="1.8" />
          <ellipse cx="420" cy={GROUND + 10} rx="3.5" ry="2" />
          <ellipse cx="372" cy={GROUND + 26} rx="3" ry="1.6" />
        </g>
      </svg>

      {PETALS.map((p, i) => (
        <span
          key={i}
          className="sakura__petal"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 0.75,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
              '--drift': `${p.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
