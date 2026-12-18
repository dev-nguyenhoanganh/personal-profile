import { asset } from '@/asset';

export type HobbyId = 'running' | 'mountains' | 'photography' | 'walking';

// pixel size of the 1200px export, so the browser can reserve the space before it loads
const size: Record<HobbyId, [number, number]> = {
  running: [1200, 883],
  mountains: [1200, 1130],
  photography: [1200, 1009],
  walking: [1200, 910],
};

// a few cherry petals drifting across the scene: [left %, duration s, delay s]
const petals: [number, number, number][] = [
  [8, 7.5, 0],
  [22, 9, 3.2],
  [38, 8, 1.4],
  [54, 10, 5.1],
  [68, 8.5, 2.3],
  [82, 9.5, 4.4],
  [94, 7, 6.2],
];

// Home hobby card picture: the owner's isometric illustration, floating gently, with a few
// petals falling over it. Both motions stop under prefers-reduced-motion (see .hobby__scene).
export default function HobbyScene({ id, index }: { id: HobbyId; index: number }) {
  const [w, h] = size[id];
  return (
    <span className="hobby__scene">
      <img
        className="hobby__isle"
        src={asset(`images/hobbies/${id}-640.webp`)}
        srcSet={`${asset(`images/hobbies/${id}-640.webp`)} 640w, ${asset(`images/hobbies/${id}-1200.webp`)} 1200w`}
        sizes="(max-width: 640px) 90vw, 560px"
        width={w}
        height={h}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ animationDelay: `${-index * 1.6}s` }}
      />
      <span className="hobby__petals" aria-hidden="true">
        {petals.map(([left, dur, delay]) => (
          <i key={left} style={{ left: `${left}%`, animationDuration: `${dur}s`, animationDelay: `${-delay - index}s` }} />
        ))}
      </span>
    </span>
  );
}
