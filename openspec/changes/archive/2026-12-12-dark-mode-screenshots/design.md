# Design

## Context

`itemized-website` fetches `/docs/` (including `/docs/assets/*.png`) into `public/docs/` during `prebuild` via `scripts/fetch-docs.mjs` — reading `../itemized/dist/docs` locally when present outside CI, or downloading `itemized-docs.tar.gz` from `itemizedapp/itemized/releases/latest` in CI. The marketing site already adapts colors via `@media (prefers-color-scheme: dark)` CSS tokens and is tested with JavaScript disabled (`tests/no-js.spec.ts`). See `proposal.md` for motivation and scope boundaries.

## Goals / Non-Goals

**Goals:**
- Render system-matched light and dark product screenshots on `/`, `/features/`, `/label-printing/`, and `/mobile/` with zero JavaScript and zero flash or double-download.
- Enforce strict build-time validation so missing dark screenshot assets fail `npm run check:dist`.
- Verify light vs. dark screenshot selection in Playwright (including with JavaScript disabled).
- Configure `openspec/config.yaml` so OpenSpec `apply` runs refresh docs/screenshots and execute the site's build and verification suite.

**Non-Goals:**
- Changing static `/docs/` HTML pages, `README.md`, or in-app `/help` (those stay light-only).
- Changing `public/og-card.png` (`scripts/generate-og-card.mjs`) or JSON-LD `screenshot` metadata (`inventory.png`).
- Generating app screenshots inside `itemized-website`; dark assets are captured in the companion `../itemized` change `dark-mode-screenshots`.

## Decisions

### 1. Native HTML `<picture>` via a shared `<Screenshot>` component
Create `src/components/Screenshot.astro` accepting `src`, `alt`, `width`, `height`, optional `darkSrc`, `loading` (`'lazy' | 'eager'`, default `'lazy'`), `fetchpriority`, and `decoding` (default `'async'`). It derives `darkSrc` deterministically from `src` (`src.replace(/\.png$/i, '-dark.png')` unless overridden) and renders:

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset={darkSrc} />
  <img src={src} alt={alt} width={width} height={height} loading={loading} ... />
</picture>
```

- **Rationale:** Native `<picture>` requires zero JavaScript, respects OS `prefers-color-scheme` immediately on initial paint and on live OS theme switches, and lets the browser download only the active variant.
- **Alternative considered:** Rendering two `<img>` tags toggled via CSS `display: none` — rejected because it causes browsers to preload/fetch hidden images or duplicate DOM `alt` semantics, and `<picture>` is standard HTML.

### 2. Styling `<picture>` inside `.lp-stage` and `.shot-stage`
Add `.lp-stage picture, .shot-stage picture { display: block; }` in `src/styles/site.css`.
- **Rationale:** Ensures `<picture>` behaves identically to `<img>` inside block and flex `.shot-stage` containers without inline-baseline whitespace below the frame.

### 3. Strict `source[srcset]` validation in `scripts/checks/links.mjs`
Extend `scripts/checks/links.mjs` to query `source[srcset]` alongside `a[href], link[href], img[src], script[src]`. Parse comma-separated `srcset` entries (taking the URL token before any width/density descriptor) and resolve every non-external internal path against `dist/`.
- **Rationale:** Guarantees that any broken or missing `*-dark.png` file fails `npm run check:dist` loudly rather than silently falling back to light mode in dark-mode browsers.
- **Alternative considered:** Conditionally omitting `<source>` at build time if `*-dark.png` is missing in `public/docs/assets/` — rejected per strict rollout preference so regressions cannot go unnoticed.

### 4. Playwright light/dark screenshot verification
Add `tests/screenshots.spec.ts` verifying `/`, `/features/`, `/label-printing/`, and `/mobile/` under both `emulateMedia({ colorScheme: 'light' })` and `emulateMedia({ colorScheme: 'dark' })` (plus a no-JS check). For each screenshot `<img>` (scrolling lazy images into view first), assert `complete && naturalWidth > 0` and verify `currentSrc` ends with `/docs/assets/<name>.png` in light mode and `/docs/assets/<name>-dark.png` in dark mode.

### 5. OpenSpec `apply` configuration in `openspec/config.yaml`
Uncomment and configure `rules.tasks` and `operations.apply.guidance` in `openspec/config.yaml` so every OpenSpec apply runs `npm run fetch:docs`, `npm run check`, `npm run build`, `npm run check:dist`, and `npm run test:browser`.

## Risks / Trade-offs

- **CI dependency on upstream `itemized` release** → Because `scripts/checks/links.mjs` strictly checks `*-dark.png` and `.github/workflows/checks.yml` runs `npm run build` (`prebuild` fetches `itemized-docs.tar.gz` from `itemizedapp/itemized/releases/latest`), the companion `../itemized` change must be applied and released with `*-dark.png` in `itemized-docs.tar.gz` before merging the `itemized-website` PR to `main`. Locally, `scripts/fetch-docs.mjs` picks up `../itemized/dist/docs` automatically once `make docs-screenshots && make docs-build` has run in `../itemized`.
- **Lazy-loaded images in Playwright** → Below-the-fold screenshots on `/features/` use `loading="lazy"`, so `tests/screenshots.spec.ts` must scroll each image into view before asserting `naturalWidth > 0` and `currentSrc`.
