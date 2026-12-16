// Page titles, descriptions and share images for every route. Used twice:
//  - at build time by scripts/prerender.mjs, which writes a real HTML file per page so
//    search engines and link previews (Facebook, Zalo, Slack…) see the right tags;
//  - in the browser by applySeo(), which keeps the tags in step as you move around.
// Relative imports only: this file also runs under plain Node.
import { copy, type Lang } from './content/copy';

// Public address of the site, no trailing slash. Firebase Hosting by default; the GitHub
// Pages build passes VITE_SITE_URL. Optional chaining keeps this safe under plain Node.
export const SITE_URL: string = (import.meta.env?.VITE_SITE_URL as string | undefined) ?? 'https://work-nguyenhoanganh.web.app';
export const SITE_NAME = 'Nguyen Hoang Anh';
const DEFAULT_IMAGE = 'images/summit-1600.webp';

export type Seo = {
  title: string;
  description: string;
  image: string; // path under the site root, no leading slash
  type?: 'website' | 'article' | 'profile';
  published?: string; // ISO date, articles only
  noindex?: boolean; // keep the page out of search results (the 404 page)
};

const clip = (s: string, n = 160) => {
  const t = s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length <= n ? t : t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';
};

const pageImage: Record<string, string> = {
  '/': DEFAULT_IMAGE,
  '/story': 'images/hakone-1800.webp',
  '/work': 'images/summit-1600.webp',
  '/photography': 'images/tateyama-sunset-2000.webp',
  '/mountains': 'images/tateyama-climb-1400.webp',
  '/writing': 'images/edo-tokyo-1400.webp',
};

// Meta for a fixed page. Unknown paths get the "not found" page, kept out of search results.
export function pageSeo(path: string, lang: Lang): Seo {
  const t = copy[lang];
  const name = t.hero.name;
  const tiles = t.explore.tiles as Record<string, string>;
  const image = pageImage[path] ?? DEFAULT_IMAGE;
  switch (path) {
    case '/story':
      return { title: `${t.nav.story[0]} · ${name}`, description: clip(`${tiles.story} ${t.story.lede}`), image, type: 'profile' };
    case '/work':
    case '/career':
      return { title: `${t.nav.work[0]} · ${name}`, description: clip(`${tiles.work} ${t.career.lede}`), image: pageImage['/work'], type: 'profile' };
    case '/photography':
      return { title: `${t.nav.photography[0]} · ${name}`, description: clip(t.photography.lede), image };
    case '/mountains':
      return { title: `${t.nav.mountains[0]} · ${name}`, description: clip(tiles.mountains), image };
    case '/writing':
      return { title: `${t.nav.writing[0]} · ${name}`, description: clip(`${tiles.writing} ${t.writing.lede}`), image };
    case '/':
      return { title: `${name} — Frontend engineer`, description: clip(t.hero.tagline), image: DEFAULT_IMAGE, type: 'profile' };
    default:
      return { title: `${t.notFound.seo} · ${name}`, description: clip(t.notFound.body), image: DEFAULT_IMAGE, noindex: true };
  }
}

// Meta for one piece of writing.
export function articleSeo(a: { title: string; excerpt: string; date: string; thumb?: string | null }): Seo {
  return {
    title: `${a.title} · Silence Times`,
    description: clip(a.excerpt),
    image: a.thumb && !/^https?:/.test(a.thumb)
        ? a.thumb.replace('%BASE%', '').replace(/^\/?(personal-profile\/)?/, '')
        : 'images/edo-tokyo-1400.webp',
    type: 'article',
    published: a.date,
  };
}

// Each page is served as a folder (index.html inside), so the address it settles on ends in a slash
export const pageUrl = (path: string) => SITE_URL + (path === '/' ? '/' : `${path}/`);

const abs = (p: string) => (/^https?:/.test(p) ? p : `${SITE_URL}/${p.replace(/^\//, '')}`);

// The <head> tags for a page, as an HTML string (build time).
export function headTags(path: string, seo: Seo, lang: Lang): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const url = pageUrl(path);
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="${seo.type ?? 'website'}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:image" content="${abs(seo.image)}" />`,
    `<meta property="og:locale" content="${lang === 'vi' ? 'vi_VN' : 'en_US'}" />`,
    `<meta property="og:locale:alternate" content="${lang === 'vi' ? 'en_US' : 'vi_VN'}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${abs(seo.image)}" />`,
  ];
  if (seo.published) tags.push(`<meta property="article:published_time" content="${seo.published}" />`);
  return tags.join('\n    ');
}

// Keep the live document's tags in step with the page being shown (browser only).
export function applySeo(path: string, seo: Seo, lang: Lang) {
  document.title = seo.title;
  document.documentElement.lang = lang;
  const url = pageUrl(path);
  const set = (sel: string, attr: string, key: string, value: string) => {
    let el = document.head.querySelector<HTMLElement>(sel);
    if (!el) {
      el = document.createElement(sel.startsWith('link') ? 'link' : 'meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute(sel.startsWith('link') ? 'href' : 'content', value);
  };
  set('meta[name="description"]', 'name', 'description', seo.description);
  set('link[rel="canonical"]', 'rel', 'canonical', url);
  set('meta[property="og:url"]', 'property', 'og:url', url);
  set('meta[property="og:title"]', 'property', 'og:title', seo.title);
  set('meta[property="og:description"]', 'property', 'og:description', seo.description);
  set('meta[property="og:image"]', 'property', 'og:image', abs(seo.image));
  // only the 404 page asks not to be indexed; leaving it takes the tag away again
  if (seo.noindex) set('meta[name="robots"]', 'name', 'robots', 'noindex');
  else document.head.querySelector('meta[name="robots"]')?.remove();
}
