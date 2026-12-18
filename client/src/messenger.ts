// Opens a Messenger chat in the app when the phone has it, and on the web otherwise.
// The link itself stays a plain https://m.me URL (prerendered HTML, no JS, new-tab clicks);
// only a normal tap on a phone is rerouted:
// - Android: an intent:// URL pinned to the Messenger package. m.me is also claimed by the
//   Facebook app, so a bare m.me link can open Facebook or show an app chooser instead.
//   Without Messenger installed, Chrome follows browser_fallback_url to m.me.
// - iOS / iPadOS: m.me is a Universal Link of Messenger, so going there in the same tab opens
//   the app when it is installed and the m.me page when it is not. A new tab can skip the app.
// - Desktop keeps the default: m.me in a new tab, which Meta forwards to its web chat.
import type { MouseEvent } from 'react';

export type MessengerPlatform = 'android' | 'ios' | 'desktop';

export function detectPlatform(nav: Pick<Navigator, 'userAgent' | 'maxTouchPoints'> = navigator): MessengerPlatform {
  const ua = nav.userAgent;
  if (/Android/i.test(ua)) return 'android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
  // iPadOS reports a Mac user agent; a touch screen gives it away
  if (/Macintosh/i.test(ua) && nav.maxTouchPoints > 1) return 'ios';
  return 'desktop';
}

export function androidIntentUrl(webUrl: string): string {
  const url = new URL(webUrl);
  const scheme = url.protocol.replace(':', '');
  const path = `${url.host}${url.pathname}${url.search}`;
  return `intent://${path}#Intent;scheme=${scheme};package=com.facebook.orca;S.browser_fallback_url=${encodeURIComponent(webUrl)};end`;
}

export function openMessenger(event: MouseEvent<HTMLAnchorElement>, webUrl: string) {
  // ctrl/cmd/shift/middle clicks keep the browser's own behaviour
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const platform = detectPlatform();
  if (platform === 'desktop') return;
  event.preventDefault();
  window.location.href = platform === 'android' ? androidIntentUrl(webUrl) : webUrl;
}
