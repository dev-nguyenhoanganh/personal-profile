// Draws the smoke off the main thread, on the canvas ShaderBackground hands over with
// transferControlToOffscreen(). The worker keeps its own frame loop, so scrolling, touch and
// layout work on the page can no longer hold the smoke still.
import { startSmoke, type SmokeInit, type SmokeInput } from './smoke';

type Scope = {
  onmessage: ((e: MessageEvent) => void) | null;
  postMessage(message: unknown): void;
  requestAnimationFrame?: (cb: (now: number) => void) => number;
  cancelAnimationFrame?: (id: number) => void;
};

const scope = self as unknown as Scope;

// Workers get requestAnimationFrame alongside OffscreenCanvas in current browsers; a ~60 fps
// timer stands in where they do not.
const raf = scope.requestAnimationFrame
  ? (cb: (now: number) => void) => scope.requestAnimationFrame!(cb)
  : (cb: (now: number) => void) => setTimeout(() => cb(performance.now()), 16) as unknown as number;
const cancel = scope.cancelAnimationFrame ? (id: number) => scope.cancelAnimationFrame!(id) : (id: number) => clearTimeout(id);

let update: ((input: SmokeInput) => void) | null = null;

scope.onmessage = (e) => {
  const msg = e.data as (SmokeInit & { canvas: OffscreenCanvas }) | SmokeInput;
  if ('canvas' in msg) {
    update = startSmoke(msg.canvas, msg, raf, cancel);
    scope.postMessage(update ? 'ready' : 'no-webgl');
  } else {
    update?.(msg);
  }
};
