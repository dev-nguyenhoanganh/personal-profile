import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';

// The phone/tablet top bar keeps a free space in its middle. A page can put a picker there
// (the trip being viewed, the chapter being read) instead of floating a second bar below.
type Slot = { slot: HTMLElement | null; setSlot: (el: HTMLElement | null) => void };
const SlotContext = createContext<Slot>({ slot: null, setSlot: () => {} });

export function HeaderSlotProvider({ children }: { children: ReactNode }) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  return <SlotContext.Provider value={{ slot, setSlot }}>{children}</SlotContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useHeaderSlot = () => useContext(SlotContext);

type Props = {
  shown: boolean;
  hint: string; // read out before the label, e.g. "Chapter"
  listLabel: string;
  label: ReactNode;
  progress?: number; // 0..1, a thin line under the label
  children: (close: () => void) => ReactNode; // an <ol> of links or buttons
};

export default function HeaderPicker({ shown, hint, listLabel, label, progress, children }: Props) {
  const { slot } = useHeaderSlot();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLElement>(null);
  const listId = useId();

  // the list opens at the current entry and closes on Escape or a tap outside
  useEffect(() => {
    if (!open) return;
    const box = list.current;
    const now = box?.querySelector<HTMLElement>('[aria-current], [aria-pressed="true"]');
    if (box && now) box.scrollTop = now.offsetTop - (box.clientHeight - now.offsetHeight) / 2;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  if (!slot) return null;
  return createPortal(
    <AnimatePresence>
      {(shown || open) && (
        <motion.div
          ref={root}
          className="picker"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}>
          <button
            ref={toggle}
            type="button"
            className="picker__toggle"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            onClick={() => setOpen((o) => !o)}>
            <span className="sr-only">{hint} </span>
            <span className="picker__label">{label}</span>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
            {progress !== undefined && (
              <span className="picker__progress" aria-hidden="true">
                <span style={{ transform: `scaleX(${progress})` }} />
              </span>
            )}
          </button>
          {open && (
            <nav ref={list} id={listId} className="picker__list" aria-label={listLabel} data-lenis-prevent>
              {children(() => setOpen(false))}
            </nav>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    slot,
  );
}
