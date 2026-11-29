# Tasks

## 1. Sync Docs Assets & Iconography

- [x] 1.1 Run `npm run fetch:docs` to sync the local docs bundle into `public/docs/` and verify `public/docs/use/shopping-mode.html`, `public/docs/assets/shopping-mode.png`, and `public/docs/assets/shopping-mode-transfer.png` exist.
- [x] 1.2 Add a `store` inline SVG icon path to `src/components/Icon.astro` and verify `npm run check` passes with no TypeScript or Astro template errors.

## 2. Features Page Shopping Mode Section

- [x] 2.1 Add the `shopping-mode` feature group (`kicker: 'Shopping Mode'`, `icon: 'store'`) immediately after `shopping-list` in `src/lib/features.ts` covering shared store layouts and synced household trips, staged cart scanning and trip controls, and checkout with deferred batch label printing and Transfer Mode put-away, along with framed screenshots `/docs/assets/shopping-mode.png` and `/docs/assets/shopping-mode-transfer.png` (`2560x1600`) and zero em dashes; verify `npm run check` passes.
- [x] 2.2 Update `src/pages/features.astro` to add a secondary CTA button inside the `shopping-mode` section linking to `/docs/use/shopping-mode.html` and update the page `<meta name="description">` to include synced Shopping Mode; verify `npm run build` generates `dist/features/index.html` containing `#shopping-mode`, both screenshot `<img>` tags, and the docs link.

## 3. Home Page, Install Page & Metadata Updates

- [x] 3.1 Update `src/pages/index.astro` (hero lede, meta description, steps 1/4/5 of `workflowSteps`, and the shopping card in `dailyWorkflows` linking to `/features/#shopping-mode`) and `src/lib/site.ts` (`SITE.tagline`) to highlight Shopping Mode with zero em dashes; verify `npm run build` generates `dist/index.html` with the updated Shopping Mode copy and `#shopping-mode` link.
- [x] 3.2 Update `src/pages/install.astro` meta description and mobile PWA screenshot caption to mention Shopping Mode trips alongside grocery checks and live camera barcode scanning; verify `npm run check` passes.

## 4. End-to-End Verification

- [x] 4.1 Run `npm run check && npm run build && npm run check:dist` and verify all Astro typechecks, internal link checks (including `/docs/use/shopping-mode.html` and both Shopping Mode screenshots), SEO metadata checks, script hygiene checks, and zero-em-dash checks pass.
- [x] 4.2 Run `npm run test:browser` and verify Playwright axe-core WCAG 2.1 AA accessibility checks, 320px/768px/1280px zero-overflow width checks, and no-JS navigation checks pass across all routes.
