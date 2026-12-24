// After `vite build`: give every page its own HTML file with the right <title>, description,
// canonical link and Open Graph tags, so search engines and link previews see each page
// properly (the app itself still renders in the browser). Also writes JPEG share images,
// sitemap.xml, robots.txt and the 404.html fallback for GitHub Pages.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { createServer } from 'vite';

// load the TypeScript sources through Vite, so they resolve exactly as in the app
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { pageSeo, articleSeo, headTags, pageUrl, SITE_URL } = await vite.ssrLoadModule('/src/seo.ts');
const { mountainNotes } = await vite.ssrLoadModule('/src/content/mountains.ts');
const { essays } = await vite.ssrLoadModule('/src/content/essays.ts');
const { album } = await vite.ssrLoadModule('/src/content/album.ts');
const { lately } = await vite.ssrLoadModule('/src/content/lately.ts');
await vite.close();

const DIST = 'dist';
const blog = JSON.parse(fs.readFileSync('src/content/blog.json', 'utf8'));
const template = fs.readFileSync(`${DIST}/index.html`, 'utf8');

// The Content-Security-Policy in firebase.json lets inline scripts run only by hash. Stop the
// build when index.html has one it does not list; the browser would block it on the live site.
// (Browsers read CRLF as LF, so a Windows checkout gives the same hash.)
const csp = JSON.parse(fs.readFileSync('../firebase.json', 'utf8'))
  .hosting.headers.flatMap((h) => h.headers)
  .find((h) => h.key === 'Content-Security-Policy').value;
for (const [, attrs, code] of template.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\b[^>]*>/gi)) {
  if (/\ssrc=/i.test(attrs)) continue;
  const hash = `'sha256-${createHash('sha256').update(code.replace(/\r\n/g, '\n')).digest('base64')}'`;
  if (!csp.includes(hash)) throw new Error(`Inline script in index.html is not allowed by the CSP: add ${hash} to script-src in firebase.json`);
}

// Every size the album points to must exist, otherwise that photo is an empty tile on the site.
const missing = album
  .flatMap((p) => [p.small, p.large, p.hires, ...p.thumbs.map(([file]) => file)])
  .filter((file) => file && !fs.existsSync(path.join(DIST, file)));
if (missing.length) throw new Error(`Album images not found in public/:\n  ${[...new Set(missing)].join('\n  ')}`);

// Same for the home "Dạo này" entries: a photo id with a typo would just leave the photo out.
const unknown = lately.map((e) => e.photo).filter((id) => id && !album.some((p) => p.id === id));
if (unknown.length) throw new Error(`src/content/lately.ts: no album photo with id ${unknown.join(', ')}`);

// the template's own title / description / og tags are replaced per page
const strip = (html) =>
  html
    .replace(/\s*<title>[\s\S]*?<\/title>/, '')
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace(/\s*<meta property="og:[^>]*>/g, '');

const base = strip(template);

// share previews: JPEG 1200x630 (WebP is not read by every chat app)
fs.mkdirSync(`${DIST}/og`, { recursive: true });
const ogCache = new Map();
async function ogImage(src) {
  if (ogCache.has(src)) return ogCache.get(src);
  const name = path.basename(src).replace(/\.[a-z]+$/i, '') + '.jpg';
  const file = path.join(DIST, src);
  let out = src;
  if (fs.existsSync(file)) {
    await sharp(file).resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 80 }).toFile(`${DIST}/og/${name}`);
    out = `og/${name}`;
  }
  ogCache.set(src, out);
  return out;
}

async function write(route, seo, lang) {
  seo = { ...seo, image: await ogImage(seo.image) };
  const html = base
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('</head>', `    ${headTags(route, seo, lang)}\n  </head>`);
  const dir = route === '/' ? DIST : path.join(DIST, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

const pages = ['/', '/story', '/work', '/photography', '/mountains', '/writing'];
for (const p of pages) await write(p, pageSeo(p, 'en'), 'en');

// writing: posts, mountain notes and essays, in their original Vietnamese
const articles = [
  ...blog.map((b) => ({ slug: b.slug, title: b.vi.title, excerpt: b.vi.excerpt, date: b.date, thumb: b.thumb })),
  ...mountainNotes.map((m) => ({ slug: m.slug, title: `${m.title}, ${m.year}`, excerpt: m.paragraphs[0], date: m.date })),
  ...essays.map((e) => ({ slug: e.slug, title: e.title.vi, excerpt: e.paragraphs.vi[0], date: e.date })),
];
for (const a of articles) await write(`/writing/${a.slug}`, articleSeo(a), 'vi');

// unknown paths still load the app, but should not be indexed
fs.writeFileSync(
  `${DIST}/404.html`,
  base.replace('</head>', `    <title>${pageSeo('/404', 'en').title}</title>\n    <meta name="robots" content="noindex" />\n  </head>`),
);

const today = new Date().toISOString().slice(0, 10);
const urls = [...pages.map((p) => [p, today]), ...articles.map((a) => [`/writing/${a.slug}`, a.date])];
fs.writeFileSync(
  `${DIST}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(([p, d]) => `  <url><loc>${pageUrl(p)}</loc><lastmod>${d}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
);
fs.writeFileSync(`${DIST}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`prerendered ${pages.length + articles.length} pages, ${ogCache.size} share images`);
