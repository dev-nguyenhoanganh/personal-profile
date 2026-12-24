import { asset } from '@/asset';

export type HobbyId = 'running' | 'mountains' | 'photography' | 'walking' | 'music' | 'writing';

// widest file of each photo; the walking one is only 1080px wide to begin with
const wide: Record<HobbyId, number> = {
  running: 1440,
  mountains: 1440,
  photography: 1440,
  walking: 1080,
  music: 1440,
  writing: 1440,
};

// Home hobby card picture: the owner's own photo, already cropped to 5:4 around its subject.
export default function HobbyPhoto({ id, alt }: { id: HobbyId; alt: string }) {
  return (
    <span className="hobby__photo">
      <img
        src={asset(`images/hobbies/${id}-720.webp`)}
        srcSet={`${asset(`images/hobbies/${id}-720.webp`)} 720w, ${asset(`images/hobbies/${id}-${wide[id]}.webp`)} ${wide[id]}w`}
        sizes="(max-width: 700px) 92vw, 680px"
        width={1080}
        height={864}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </span>
  );
}
