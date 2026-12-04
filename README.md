# Personal Profile

Nguyen Hoang Anh's personal site: work enquiries, career history, and hobbies (photography, running, climbing).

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

All copy lives in `client/src/content/profile.ts`. Set `email` (and optionally `linkedin`) there to show the contact buttons.

## Add photos

Put full-size JPGs in `client/raw-photos/` (git-ignored), list them in `client/scripts/optimize-images.mjs`, then run `npm run images`. This writes resized WebP files to `client/public/images/` and strips EXIF/GPS data.
