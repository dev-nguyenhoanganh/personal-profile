# Personal Profile

Nguyễn Hoàng Anh's personal site, in Vietnamese and English. It holds my story, work and career history, photography, a photo album, mountain notes and a small corner that leads to my old blog, [Silence Times](https://silencetimes.blogspot.com/). Over time it will also host smaller sub-projects of its own.

- Live: https://work-nguyenhoanganh.web.app
- Preview (latest `develop`): https://dev-nguyenhoanganh.github.io/personal-profile/

## Stack

- Vite + React 19 + TypeScript. A fully static site, no server.
- [Motion](https://motion.dev) for page and scroll animation, [Lenis](https://lenis.darkroom.engineering) for smooth scrolling.
- A hand-written WebGL shader for the animated gradient background, and CSS/SVG "liquid glass" surfaces.
- A tiny History-API router (`src/router.tsx`) instead of a routing library.
- A prerender step that writes one HTML file per page with its own title, description and Open Graph tags.
- Light and dark themes, and everything respects `prefers-reduced-motion`.

## Getting started

Requires Node 22 (the version CI uses).

```bash
cd client
npm install
npm run dev        # http://localhost:9000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on port 9000 (override with `PORT`) |
| `npm run lint` | ESLint, zero warnings allowed |
| `npm run build` | Type check, Vite build, then prerender into `client/dist` |
| `npm run preview` | Serve the built `dist` locally |
| `npm run images` | Resize photos from `raw-photos/` to WebP in `public/images/` |
| `npm run album` | Build the album images and `src/content/album.data.json` |

`npm run lint` and `npm run build` must both pass before opening a pull request.

## Project structure

```
.
├── client/                  # the site
│   ├── public/              # static files: images/, favicon
│   ├── scripts/             # optimize-images, build-album, prerender
│   └── src/
│       ├── App.tsx          # providers, page switch, page transitions
│       ├── router.tsx       # History-API router, base-path aware
│       ├── seo.ts           # titles, descriptions, share images per route
│       ├── i18n.tsx         # VI/EN language context
│       ├── theme.tsx        # light/dark theme
│       ├── components/      # Sidebar, Glass, ShaderBackground, Reveal...
│       ├── sections/        # blocks used on the home page (Hero, Story, Work...)
│       ├── pages/           # one component per route
│       ├── content/         # all copy and data, plus the menu config (see below)
│       └── styles/          # global.css
├── .github/workflows/       # deploy-pages.yml, deploy-firebase.yml
├── firebase.json            # Firebase Hosting config (SPA rewrite, asset caching)
└── CLAUDE.md                # working notes for coding agents
```

## Editing content

Text and data live in `client/src/content/`, separate from components:

- `copy.ts`: every piece of page copy, in both `vi` and `en`. Contact links come from `facts.email` and `facts.linkedin`.
- `navigation.ts`: the sidebar menu (see [Adding a page](#adding-a-page)).
- `mountains.ts`: mountain notes.
- `gallery.ts`: the Photography page.
- `album.ts` + `album.data.json`: the Album page (the JSON is generated, don't edit it by hand).
- `essays.ts`: longer pieces, opened from the Story and home pages. The old Silence Times posts stay on [their own blog](https://silencetimes.blogspot.com/).

Vietnamese copy uses "mình" and "bạn", and keeps technical terms in English.

### Photos

Original photos go in `client/raw-photos/`, which is git-ignored, so full-size files never reach the repo. Both scripts strip EXIF and GPS data.

- Single images: add the file name and widths to the `jobs` list in `scripts/optimize-images.mjs`, then run `npm run images`.
- Album: name files `raw-photos/album/<trip>--<slug>.jpg`, then run `npm run album`.

## Adding a page

The site menu is a sidebar built from one config file, `src/content/navigation.ts`. Entries are grouped under small headings, and an entry can hold `children`, which fold open under it. That makes it the place to plug in a new sub-project with several pages of its own.

A new page touches a few files:

1. Create the component in `src/pages/MyPage.tsx`.
2. Lazy-load it in `src/App.tsx` and add its path to the switch in `Page`.
3. Add an entry to `navigation` in `src/content/navigation.ts`, in an existing group or a new one. The label is either a key of `nav` in `copy.ts` or the text itself, e.g. `{ vi: 'Đám cưới', en: 'Our wedding' }`.
4. Add its title, description and share image in `src/seo.ts` (`pageSeo` and `pageImage`).
5. Add the path to the `pages` list in `scripts/prerender.mjs`, so it gets its own HTML file and a sitemap entry.
6. If the page belongs to the reading path, add it to `readingOrder` and `ending` in `copy.ts` and end the page with `<NextChapter page="…" />`, which shows a closing quote and leads to the next page.

`navigation.ts` has a commented-out example of a sub-project with child pages to copy from.

A group marked `quiet: true` (currently Work) shows below a thin line, without a heading and in lighter text.

## Branches and deployment

| Branch | Deploys to | Workflow |
| --- | --- | --- |
| `develop` | GitHub Pages (preview) | `deploy-pages.yml` |
| `main` | Firebase Hosting (live) | `deploy-firebase.yml` |

- Work on a `feature/...` or `fix/...` branch and open a pull request into `develop`, following `.github/PULL_REQUEST_TEMPLATE.md`.
- A release is a pull request from `develop` into `main`.
- Both `develop` and `main` are protected: no force-push or deletion, changes only through pull requests with code scanning, and commits must be signed.

The site is built for two base paths. Firebase serves it from the domain root (`/`). The Pages build sets `BASE_PATH=/personal-profile/` and `VITE_SITE_URL`, since Pages serves it from a sub-folder. The router and SEO helpers read these, so links work in both places.

The Firebase workflow needs the `FIREBASE_SERVICE_ACCOUNT_WORK_NGUYENHOANGANH` repository secret.

## License

[MIT](LICENSE)
