import { useLayoutEffect, useRef, useState } from 'react';
import { useMedia } from '@/hooks/useMedia';

const BUTTON = 64; // the button that opens the text, with the gap above it
const LINES = 112; // four lines of text: never fold to less
const STACKED = 196; // seven lines, where the photo sits above the text

// Folds the text of a Slides block so that the column beside the photo ends where the photo
// does. The photo keeps its usual height, and grows only when the column can't get that short.
export function useFold() {
  const beside = useMedia('(min-width: 901px)');
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<{ fold: number; full: number; photo: number }>();
  const main = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const column = main.current;
    const clip = text.current;
    const words = clip?.firstElementChild;
    if (!column || !clip || !words) return;
    const measure = () => {
      const above = clip.getBoundingClientRect().top - column.getBoundingClientRect().top;
      const below = parseFloat(getComputedStyle(column).paddingBottom);
      const frame = parseFloat(getComputedStyle(column).getPropertyValue('--frame'));
      const usual = Math.min(680, window.innerHeight);
      const fold = Math.round(beside ? Math.max(usual - above - BUTTON - below, LINES) : STACKED);
      const next = {
        fold,
        full: Math.ceil(words.getBoundingClientRect().height),
        photo: Math.round(above + fold + BUTTON + below - frame * 2),
      };
      setSize((was) =>
        was && was.fold === next.fold && was.full === next.full && was.photo === next.photo ? was : next,
      );
    };
    // tells us the first size too, before anything is painted
    const watch = new ResizeObserver(measure);
    watch.observe(column);
    watch.observe(words);
    window.addEventListener('resize', measure);
    return () => {
      watch.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [beside]);

  // text that would fit in the button's place needs no button
  const folds = !!size && size.full > size.fold + BUTTON;

  return {
    main,
    text,
    open,
    setOpen,
    folds,
    height: size && (folds && !open ? size.fold : size.full),
    photoHeight: beside ? size?.photo : undefined,
  };
}
