# Proposal

## Why

Itemized now ships a full **Shopping Mode** workflow (shared store layouts, real-time synced household trips, staged cart scanning, deferred batch label printing, and Transfer Mode put-away), documented in `itemized/docs/use/shopping-mode.md` with dedicated screenshots (`shopping-mode.png` and `shopping-mode-transfer.png`). The marketing website currently only describes the automatic shopping list and omits Shopping Mode, leaving a major everyday household workflow invisible to prospective users.

## What Changes

- Add a dedicated **Shopping Mode** feature group (`#shopping-mode`) to `/features/` in `src/lib/features.ts` and `src/pages/features.astro`, positioned immediately after `#shopping-list`, covering:
  - Shared store layouts (custom aisle category ordering, excluded categories with automatic subcategory inheritance, and automatic visibility of new categories under Unordered) and real-time synced household trips with no session codes.
  - Staged cart scanning (minimum-stock progress tracking, per-trip Dismiss and restore, scanning or tapping rows to stage purchases without committing inventory or printing yet, on-the-spot creation of unknown products, upfront Going to freezer toggling for freeze due dates, Cart tab editing, and Cancel Trip).
  - Checkout, deferred batch label printing (or consolidated PDF), and Transfer Mode put-away (Scan Location, location picker, or Confirm Default, exiting automatically once placed or on Done).
  - Framed, docs-sourced screenshots `/docs/assets/shopping-mode.png` and `/docs/assets/shopping-mode-transfer.png` plus a direct link to `/docs/use/shopping-mode.html`.
- Update the Home page (`/`) in `src/pages/index.astro` to highlight Shopping Mode in the hero lede, the 5-step purchase-to-tracking workflow, and the everyday kitchen workflow cards (updating the shopping card to cover both the automatic shopping list and synced Shopping Mode).
- Update page meta descriptions on `/`, `/features/`, and `/install/` (plus the mobile PWA caption on `/install/`) to reflect Shopping Mode while adhering to the calm, concrete, em-dash-free marketing voice.
- Sync the fetched docs bundle (`public/docs/`) via `npm run fetch:docs` during build verification so the new Shopping Mode docs page and screenshots are present and verified by link, SEO, accessibility, and responsive checks.

## Capabilities

### New Capabilities

<!-- None. Shopping Mode extends the existing landing and features marketing content capability. -->

### Modified Capabilities

- `landing-and-features`: Expand verified product claims, Home page hero/workflow/daily-workflow highlights, and the grouped Features page (new `#shopping-mode` section with docs-sourced `shopping-mode.png` and `shopping-mode-transfer.png` screenshots) to document Shopping Mode accurately.

## Impact

- **Affected code**: `src/lib/features.ts`, `src/pages/features.astro`, `src/pages/index.astro`, `src/pages/install.astro`, and `src/lib/site.ts` (tagline/metadata alignment if needed).
- **Docs asset dependency**: Relies on `/docs/assets/shopping-mode.png`, `/docs/assets/shopping-mode-transfer.png`, and `/docs/use/shopping-mode.html` from the fetched `itemized` docs bundle (`../itemized/dist/docs` locally, or the latest `itemized` GitHub release tarball in CI).
- **Verification**: Full Astro check, static build, link/SEO/script/em-dash checks (`npm run check:dist`), and Playwright accessibility, no-JS, and responsive width tests (`npm run test:browser`).
