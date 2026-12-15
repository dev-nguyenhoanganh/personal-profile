import { useSyncExternalStore } from 'react';
import { asset } from '@/asset';

// A soft piano track for the site, off until the visitor turns it on (browsers block sound
// that starts by itself anyway). One audio element for the whole app, so it keeps playing
// across page changes; the file is only fetched on the first play.
export const TRACK = 'audio/gymnopedie-1.mp3';
const VOLUME = 0.35;
const FADE_MS = 1200;

let audio: HTMLAudioElement | null = null;
let playing = false;
let fadeFrame = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function fadeTo(target: number, done?: () => void) {
  if (!audio) return;
  cancelAnimationFrame(fadeFrame);
  const el = audio;
  const from = el.volume;
  const start = performance.now();
  const step = (now: number) => {
    const k = Math.min(1, (now - start) / FADE_MS);
    el.volume = from + (target - from) * k;
    if (k < 1) fadeFrame = requestAnimationFrame(step);
    else done?.();
  };
  fadeFrame = requestAnimationFrame(step);
}

function play() {
  if (!audio) {
    audio = new Audio(asset(TRACK));
    audio.loop = true;
    audio.preload = 'auto';
  }
  audio.volume = 0;
  playing = true;
  emit();
  audio
    .play()
    .then(() => fadeTo(VOLUME))
    .catch(() => {
      playing = false;
      emit();
    });
}

function pause() {
  playing = false;
  emit();
  fadeTo(0, () => audio?.pause());
}

export function toggleMusic() {
  if (playing) pause();
  else play();
}

// no sound from a background tab; pick up again when the visitor comes back
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!audio || !playing) return;
    if (document.hidden) audio.pause();
    else void audio.play().catch(() => undefined);
  });
}

export function useMusic() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => playing,
    () => false,
  );
}
