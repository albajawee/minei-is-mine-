# Mohammed Albajawee — Next.js Static Export

This repository is a faithful conversion of the single-page site to a Next.js project that statically exports and deploys cleanly to Vercel.

## Run locally

```powershell
npm install
npm run dev
```

## Build and static export

```powershell
npm run build
npm run export
```

This generates `out/` with `index.html` ready for static hosting.

## Deploy to Vercel

- Option A (Vercel CLI):

```powershell
npm i -g vercel
vercel
```

- Option B (GitHub): push this repo to GitHub and import in Vercel. Framework preset: Next.js. Build Command: `next build && next export`. Output Directory: `out`.

## Notes

- CSS, classes, and DOM structure are preserved. Tailwind is loaded via CDN as on the original page, with the same runtime config injected.
- Fonts and Font Awesome are referenced via the original CDNs.
- Inline scripts were migrated into React `useEffect` to preserve timing and behavior. DOM access is guarded for client-side execution.
- No images were embedded in the original HTML; gradient/icon UI is composed with Tailwind and Font Awesome. If later you add images/assets, place them under `public/` and reference with absolute paths.

## Smoke test

```powershell
npm run build
npm run export
npm run smoke
```

This builds, exports, serves `out/` and opens it with Puppeteer, asserting a key selector exists and saving a screenshot to `out/screenshot.png`.

## JSX differences applied

- `class` → `className`
- `for` → `htmlFor`
- Inline styles converted to React style objects only where required (animationDelay).

## License

No license specified; usage per project owner.
