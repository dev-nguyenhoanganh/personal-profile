import { asset } from '@/asset';

export type HobbyId = 'running' | 'mountains' | 'photography' | 'walking' | 'music' | 'writing';

// Home hobby card picture: the owner's own photo, already cropped to 5:4 around its subject.
export default function HobbyPhoto({ id, alt }: { id: HobbyId; alt: string }) {
  return (
    <span className="hobby__photo">
      <img
        src={asset(`images/hobbies/${id}-720.webp`)}
        srcSet={`${asset(`images/hobbies/${id}-720.webp`)} 720w, ${asset(`images/hobbies/${id}-1080.webp`)} 1080w`}
        sizes="(max-width: 640px) 92vw, (max-width: 1099px) 46vw, 420px"
        width={1080}
        height={864}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}
