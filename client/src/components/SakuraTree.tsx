import type { CSSProperties } from 'react';
import { asset } from '@/asset';

// The footer scene, made like a paper collage: a cherry tree (rendered once in 3D and cut out),
// a strip of grass and a cloud torn from my own photos, each with a white paper edge.
// The tree sways and a few petals drift down; with reduced motion everything stays still.

// small deterministic random, so the prerendered page and the browser place the same petals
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

const PETALS = Array.from({ length: 14 }, (_, i) => {
  const rnd = seeded(100 + i);
  return { left: 12 + rnd() * 60, delay: -rnd() * 14, dur: 9 + rnd() * 7, size: 7 + rnd() * 5, drift: 60 + rnd() * 120 };
});

export default function SakuraTree() {
  return (
    <div className="sakura" aria-hidden="true">
      <img className="sakura__cloud" src={asset('images/footer/cloud.webp')} alt="" loading="lazy" decoding="async" />
      <img className="sakura__tree" src={asset('images/footer/sakura-tree.webp')} alt="" loading="lazy" decoding="async" />
      <img className="sakura__grass" src={asset('images/footer/grass.webp')} alt="" loading="lazy" decoding="async" />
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
