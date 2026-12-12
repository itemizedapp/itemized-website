# Tasks

## 1. Navigation, Shared Comparison Metadata, and Responsive CSS

- [x] 1.1 Update `src/lib/site.ts` to add `NAV.compare` (`/compare/`), `NAV.compareHomebox` (`/compare/homebox/`), `NAV.compareKitchenowl` (`/compare/kitchenowl/`), and `NAV.comparePantryCheckNoWaste` (`/compare/pantry-check-nowaste/`), and expand `FOOTER_GROUPS` into four groups (`Product`, `Setup`, `Compare`, `Project`) moving `itemized vs. Grocy` into `Compare` alongside `All comparisons` and the three new comparison links while keeping `PRIMARY_NAV` at 5 items; verify TypeScript checks pass via `npm run check`.
- [x] 1.2 Create `src/lib/comparisons.ts` holding typed comparison metadata (`slug`, `href`, `title`, `navLabel`, `shortSummary`) and extract `src/components/CompareSiblings.astro` and `src/components/ComparisonPage.astro` (supporting 3-column and 4-column tables, 4 key-difference cards using icons defined in `src/components/Icon.astro`, `.grid-2`/`.grid-3` "Which to choose" cards, an optional callout slot, sibling cross-links, 3-level `BreadcrumbList` JSON-LD, and `#try-it` CTA band); verify TypeScript checks pass via `npm run check`.
- [x] 1.3 Update `src/styles/site.css` to support the 4-column `.footer-top` grid (`repeat(4, minmax(0, 1fr))` with full-width `.footer-brand` from `768px` to `959px` and `1.5fr repeat(4, minmax(0, 1fr))` at `>= 960px`) and add `.compare-table-4` rules that stack via `.stack-table` below `900px` and render 4 balanced columns (`16% / 30% / 27% / 27%`) at `>= 900px`; verify `npm run build` succeeds and zero overflow appears on existing pages.

## 2. Comparison Hub, Grocy Update, and Site Cross-Links

- [x] 2.1 Create `src/pages/compare/index.astro` (`/compare/`) summarizing all four comparisons (`Grocy`, `Homebox`, `KitchenOwl`, `Pantry Check & NoWaste`) with concise cards, links to each detail page, `<= 160` char `<meta name="description">`, 2-level `BreadcrumbList` (`Home -> Compare`), and CTAs to `SITE.demo` and `NAV.selfHost`; verify via `npm run build && npm run check:dist`.
- [x] 2.2 Refactor `src/pages/compare/grocy.astro` (`/compare/grocy/`) to use `ComparisonPage.astro` (or `CompareSiblings.astro`) with 3-level `BreadcrumbList` (`Home -> Compare -> itemized vs. Grocy`) and sibling comparison links while preserving all existing Grocy comparison content and CTAs; verify via `npm run build && npm run check:dist`.
- [x] 2.3 Update contextual comparison links on `src/pages/index.astro`, `src/pages/about.astro`, and `src/pages/home-assistant.astro` to link clearly to `/compare/` (and `/compare/grocy/` where appropriate); verify all internal links and anchors pass via `npm run build && npm run check:links`.

## 3. Three New Comparison Pages

- [x] 3.1 Create `src/pages/compare/homebox.astro` (`/compare/homebox/`) with `<= 160` char description, 3-level `BreadcrumbList`, fair 3-column comparison table (durable assets, warranties, manuals, bins, and BOM/insurance vs. perishable pantry/fridge/freezer inventory, expiration rules, grocery barcodes, synced shopping, QR labels, and Go + SQLite vs. SQLite/PostgreSQL), "Choose Homebox if..." / "Choose itemized if..." cards, an explicit note/callout explaining how many households run both side by side, and sibling cross-links; verify via `npm run build && npm run check:dist`.
- [x] 3.2 Create `src/pages/compare/kitchenowl.astro` (`/compare/kitchenowl/`) with `<= 160` char description, 3-level `BreadcrumbList`, fair 3-column comparison table (recipes, meal planning, smart grocery lists, shared expenses, and native Flutter apps vs. per-item pantry/expiry tracking, nested storage locations, retail UPC/EAN scanning, built-in QR label printing, first-party Home Assistant App + HACS SSE integration, and Go + SQLite vs. Python/Flask + Flutter), "Choose KitchenOwl if..." / "Choose itemized if..." cards, and sibling cross-links; verify via `npm run build && npm run check:dist`.
- [x] 3.3 Create `src/pages/compare/pantry-check-nowaste.astro` (`/compare/pantry-check-nowaste/`) with `<= 160` char description, 3-level `BreadcrumbList`, fair 4-column `.compare-table-4` comparison (`Area`, `itemized`, `Pantry Check`, `NoWaste`) covering hosting/data ownership, free vs. paid pricing models (without hardcoded dollar amounts), household sharing, storage/expiration tracking, scanning/shopping/receipts, and label printing + Home Assistant, plus 3-card `.grid-3` "Which to choose" guidance and sibling cross-links; verify via `npm run build && npm run check:dist`.

## 4. End-to-End Verification and Browser Coverage

- [x] 4.1 Register `/compare/`, `/compare/homebox/`, `/compare/kitchenowl/`, and `/compare/pantry-check-nowaste/` in `tests/pages.ts` and run full static and browser verification (`npm run check`, `npm run build`, `npm run check:dist`, `npm run test:browser`) to confirm zero TypeScript, link, SEO, em-dash, casing, sitemap, axe-core WCAG 2.1 AA, no-JS, or 320px/768px/1280px overflow errors.

## Workflow follow-up

- Review rendered pages and diffs in `itemized-website` before committing and opening a PR.
- Archive `add-comparison-pages` after implementation and review are complete.
