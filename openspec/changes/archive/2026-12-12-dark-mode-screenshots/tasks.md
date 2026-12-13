# Tasks

## 1. Screenshot component and styling

- [x] 1.1 Create `src/components/Screenshot.astro` rendering `<picture>` with `<source media="(prefers-color-scheme: dark)" srcset={darkSrc} />` (deriving `-dark.png` from `src` by default) and `<img src={src} ... />`, and verify `npm run check` passes with no Astro or TypeScript errors.
- [x] 1.2 Add `.lp-stage picture, .shot-stage picture { display: block; }` to `src/styles/site.css` and verify framed screenshots render without extra baseline spacing.

## 2. Adopt `<Screenshot>` on marketing pages

- [x] 2.1 Update `src/pages/index.astro` hero stage (`inventory.png`) to use `<Screenshot>` while keeping `loading="eager"`, `fetchpriority="high"`, and JSON-LD `screenshot` pointing to `/docs/assets/inventory.png`, and verify built `dist/index.html` emits the expected `<picture>` markup and JSON-LD.
- [x] 2.2 Update `src/pages/features.astro` single- and multi-screenshot blocks to use `<Screenshot>` and verify built `dist/features/index.html` emits `<picture>` elements for every feature screenshot.
- [x] 2.3 Update `src/pages/label-printing.astro` (`scanner.png`, `settings-printers.png`) and `src/pages/mobile.astro` (`mobile-pwa.png`) to use `<Screenshot>` and verify `npm run check` and built HTML output.

## 3. Link checking and browser verification

- [x] 3.1 Extend `scripts/checks/links.mjs` to validate internal asset URLs in `source[srcset]` and verify `npm run check:dist` fails if a dark screenshot asset is missing and passes when all assets are present.
- [x] 3.2 Add `tests/screenshots.spec.ts` verifying light vs. dark `img.currentSrc` selection (`<name>.png` vs. `<name>-dark.png`) and `naturalWidth > 0` across `/`, `/features/`, `/label-printing/`, and `/mobile/` (including with JavaScript disabled), and verify `npm run test:browser` passes.

## 4. OpenSpec apply workflow configuration

- [x] 4.1 Update `openspec/config.yaml` with `rules.tasks` and `operations.apply.guidance` requiring `npm run fetch:docs`, `npm run check`, `npm run build`, `npm run check:dist`, and `npm run test:browser` on apply, and verify `openspec status --change "dark-mode-screenshots" --json` reflects the updated guidance cleanly.

## 5. End-to-end verification

- [x] 5.1 Run `npm run fetch:docs` (against updated `../itemized/dist/docs` containing `*-dark.png`), `npm run check`, `npm run build`, `npm run check:dist`, and `npm run test:browser`, confirming all checks pass with zero errors.
