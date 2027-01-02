import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react';
import { useLang } from '@/i18n';
import { asset } from '@/asset';
import { tall, wide, YEAR_BOX, YEAR_PATH, type StoryPhoto } from '@/content/story2026';
import DriftRow from '@/components/DriftRow';
import SeasonFall from '@/components/SeasonFall';

// The story's own pace: 153px per second on its 1080px frame, the same for both rows. A wide
// photo is 434 of those px tall, so a row's height on screen gives the scale.
const PACE = 153 / 434;

const file = (id: string, w: number) => asset(`images/story-2026/${id}-${w}.webp`);

// the lower row runs to the right, so its photos stand in reverse to arrive in story order
const ROWS = [
  { name: 'wide', photos: wide, widths: [420, 840], sizes: '400px', dir: -1 },
  { name: 'tall', photos: [...tall].reverse(), widths: [300, 600], sizes: '270px', dir: 1 },
] as const;

// Home: the "2026" story, a year of photos in two rows that pass each other for ever over the
// maple leaves. They rest under the mouse and while the keyboard is on them. Pulling a row
// moves it with the hand; on a touch screen a swipe or a tap also stops both rows, and the
// next tap (or the button) sets them off again.
export default function YearStory() {
  const { t, lang } = useLang();
  const y = t.year;
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [stopped, setStopped] = useState(false);
  // why the rows stand still; read by every frame, so not state
  const held = useRef({ stopped: false, hover: false, focus: false });
  const still = useRef(false);
  const hold = (why: Partial<typeof held.current>) => {
    Object.assign(held.current, why);
    still.current = Object.values(held.current).some(Boolean);
  };
  const stop = (on: boolean) => {
    hold({ stopped: on });
    setStopped(on);
  };

  // the photos only start to load when the reader comes close
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: '900px 0px' },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  const speed = (dir: number) => () => dir * PACE * (ref.current?.querySelector('li')?.clientHeight ?? 0);
  const mouse = (hover: boolean) => (e: PointerEvent) => {
    if (e.pointerType === 'mouse') hold({ hover });
  };
  const byHand = (e: PointerEvent, next: boolean) => {
    if (e.pointerType !== 'mouse') stop(next);
  };

  const photo = (p: StoryPhoto, row: (typeof ROWS)[number], copy: number) => (
    <li key={p.id} className="year__photo">
      {near && (
        <img
          src={file(p.id, row.widths[0])}
          srcSet={row.widths.map((w) => `${file(p.id, w)} ${w}w`).join(', ')}
          sizes={row.sizes}
          alt={copy ? '' : p.alt[lang]}
          decoding="async"
          draggable={false}
        />
      )}
    </li>
  );

  return (
    <section ref={ref} className="year" aria-labelledby="year-title">
      {near && (
        <img
          className="year__sky"
          src={file('maple-sky', 1200)}
          srcSet={`${file('maple-sky', 1200)} 1200w, ${file('maple-sky', 2000)} 2000w`}
          sizes="(max-width: 700px) 240vw, 100vw"
          alt=""
        />
      )}
      <SeasonFall on="story" />

      <div className="year__head">
        <h2 id="year-title" className="year__thanks">
          <span>{y.thanks[0]} </span>
          <span>{y.thanks[1]}</span>
        </h2>
        <svg className="year__number" viewBox={YEAR_BOX} role="img" aria-label="2026">
          <path fillRule="evenodd" d={YEAR_PATH} />
        </svg>
      </div>

      <div
        className="year__rows"
        onPointerEnter={mouse(true)}
        onPointerLeave={mouse(false)}
        onFocus={(e: FocusEvent) => hold({ focus: e.target.matches(':focus-visible') })}
        onBlur={() => hold({ focus: false })}>
        {ROWS.map((row) => (
          <DriftRow
            key={row.name}
            label={y[row.name]}
            className={`year__row--${row.name}`}
            speed={speed(row.dir)}
            from={row.dir > 0 ? 'end' : 'start'}
            still={still}
            onTap={(e) => byHand(e, !held.current.stopped)}
            onPull={(e) => byHand(e, true)}>
            {(copy) => row.photos.map((p) => photo(p, row, copy))}
          </DriftRow>
        ))}
      </div>

      <div className="year__foot">
        <button
          type="button"
          className="year__toggle"
          aria-label={stopped ? y.play : y.pause}
          onClick={() => stop(!stopped)}>
          <svg viewBox="0 0 18 18" aria-hidden="true">
            {stopped ? <path d="M5 2.5v13l10.5-6.5z" /> : <path d="M4 3h3.5v12H4zM10.5 3H14v12h-3.5z" />}
          </svg>
        </button>
      </div>
    </section>
  );
}
