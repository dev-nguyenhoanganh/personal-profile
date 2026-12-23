// Draws the seasonal fall off the main thread, on the canvas SeasonFall hands over, for the
// same reason as smoke.worker.ts: scrolling and layout on the page cannot make it stutter.
import { startFall, type FallInit, type FallInput } from './fall';

type Scope = {
  onmessage: ((e: MessageEvent) => void) | null;
  postMessage(message: unknown): void;
  requestAnimationFrame?: (cb: (now: number) => void) => number;
  cancelAnimationFrame?: (id: number) => void;
};

const scope = self as unknown as Scope;

const raf = scope.requestAnimationFrame
  ? (cb: (now: number) => void) => scope.requestAnimationFrame!(cb)
  : (cb: (now: number) => void) => setTimeout(() => cb(performance.now()), 16) as unknown as number;
const cancel = scope.cancelAnimationFrame ? (id: number) => scope.cancelAnimationFrame!(id) : (id: number) => clearTimeout(id);

let update: ((input: FallInput) => void) | null = null;

scope.onmessage = (e) => {
  const msg = e.data as (FallInit & { canvas: OffscreenCanvas }) | FallInput;
  if ('canvas' in msg) {
    update = startFall(msg.canvas, msg, raf, cancel);
    scope.postMessage(update ? 'ready' : 'no-2d');
  } else {
    update?.(msg);
  }
};
