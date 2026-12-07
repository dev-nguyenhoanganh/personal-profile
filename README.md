# Personal Profile

Nguyen Hoang Anh's personal site, in Vietnamese and English: story, work enquiries, career history, photography, mountain notes, and the Silence Times writing archive.

Live: https://dev-nguyenhoanganh.github.io/personal-profile/

## Stack

- Vite + React 19 + TypeScript (static site, no server)
- [Motion](https://motion.dev) for scroll and interaction animation, [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- A hand-written WebGL shader for the background gradient, and CSS/SVG "liquid glass" surfaces
- Respects `prefers-reduced-motion`

## Run

```bash
cd client
npm install
npm run dev      # http://localhost:9000
npm run build    # static output in client/dist
```

## Edit content

- Page copy (VI and EN): `client/src/content/copy.ts`. Set `facts.email` (and optionally `facts.linkedin`) to show the contact buttons.
- Mountain notes: `client/src/content/mountains.ts`.
- Silence Times posts (imported from the previous site): `client/src/content/blog.json`, images in `client/public/blog/`.

## Add photos

Put full-size JPGs in `client/raw-photos/` (git-ignored), list them in `client/scripts/optimize-images.mjs`, then run `npm run images`. This writes resized WebP files to `client/public/images/` and strips EXIF/GPS data.
