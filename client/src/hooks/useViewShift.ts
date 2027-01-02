import { useEffect } from 'react';

// iPhone Safari can slide the visible area down inside the page's viewport, for example with its
// toolbar hidden. Fixed boxes then sit too high and the menu bar ends up under the clock. The
// distance goes into --view-shift for the bar to add back. Not while pinch-zoomed, where the
// same number only says which part of the page one is looking at, nor with the keyboard open.
export function useViewShift() {
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    let last = 0;
    const update = () => {
      const zoomed = Math.abs(vv.scale - 1) > 0.01;
      const keyboard = window.innerHeight - vv.height > 150;
      const shift = zoomed || keyboard ? 0 : Math.max(0, Math.round(vv.offsetTop));
      if (shift === last) return;
      last = shift;
      document.documentElement.style.setProperty('--view-shift', `${shift}px`);
    };
    update();
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    return () => {
      vv.removeEventListener('resize', update);
      vv.removeEventListener('scroll', update);
      document.documentElement.style.removeProperty('--view-shift');
    };
  }, []);
}
