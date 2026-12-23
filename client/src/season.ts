import { useSyncExternalStore } from 'react';

// Which season falls over the site: the current one by default, or whatever the visitor
// picked in the menu (a season, or nothing at all). The choice is kept in this browser.

export const SEASONS = ['spring', 'summer', 'autumn', 'winter'] as const;
export type Season = (typeof SEASONS)[number];
export type SeasonChoice = Season | 'auto' | 'off';

const KEY = 'season';
const listeners = new Set<() => void>();

const isChoice = (v: string | null): v is SeasonChoice => v === 'auto' || v === 'off' || SEASONS.includes(v as Season);

/**
 * Seasons by the solar terms used in Vietnam and Japan (each starts early in its month):
 * spring February-April, in time for the Tet peach blossom, then three months each.
 */
export function seasonOf(date: Date): Season {
  return SEASONS[Math.floor(((date.getMonth() + 11) % 12) / 3)];
}

function read(): SeasonChoice {
  const saved = localStorage.getItem(KEY);
  return isChoice(saved) ? saved : 'auto';
}

let choice: SeasonChoice | null = null;
const current = () => (choice ??= read());

export function setSeasonChoice(next: SeasonChoice) {
  choice = next;
  if (next === 'auto') localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, next);
  listeners.forEach((fn) => fn());
}

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};

/** The visitor's choice, and the season it comes down to (null when switched off). */
export function useSeason(): { choice: SeasonChoice; season: Season | null } {
  const picked = useSyncExternalStore(subscribe, current, () => 'auto' as const);
  return { choice: picked, season: picked === 'off' ? null : picked === 'auto' ? seasonOf(new Date()) : picked };
}
