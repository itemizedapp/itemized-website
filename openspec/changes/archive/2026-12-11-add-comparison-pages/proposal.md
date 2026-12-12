# Proposal

## Why

`itemizedapp.com` currently compares itemized only against Grocy (`/compare/grocy/`). Visitors evaluating self-hosted or mobile pantry and inventory tools also frequently compare itemized against Homebox (durable home assets), KitchenOwl (self-hosted recipes, meal planning, and grocery lists), and cloud-hosted pantry apps such as Pantry Check and NoWaste. Adding dedicated, fair, factual comparisons and a `/compare/` hub captures those high-intent searches cleanly without cluttering `PRIMARY_NAV`.

## What Changes

- **Add a comparison hub page (`/compare/`):**
  - Create `src/pages/compare/index.astro` summarizing all four comparisons (Grocy, Homebox, KitchenOwl, Pantry Check & NoWaste) with positioning summaries, links to each detail page, CTAs to the live demo and self-host guide, and 2-level `BreadcrumbList` structured data (`Home -> Compare`).
- **Add three new dedicated comparison pages:**
  - `/compare/homebox/` (`src/pages/compare/homebox.astro`): fair, factual comparison between itemized and Homebox (durable household assets, bins, warranties, manuals, and BOM/insurance exports vs. perishable pantry, fridge, and freezer inventory, expiration rules, grocery barcodes, synced shopping, and QR labels), explicitly noting that many households run both side by side.
  - `/compare/kitchenowl/` (`src/pages/compare/kitchenowl.astro`): fair, factual comparison between itemized and KitchenOwl (recipes, meal planning, shared household expenses, native Flutter apps, and smart grocery lists vs. per-item pantry/expiry tracking, nested storage locations, retail UPC/EAN scanning, built-in QR label printing, and first-party Home Assistant App + HACS integration).
  - `/compare/pantry-check-nowaste/` (`src/pages/compare/pantry-check-nowaste.astro`): fair, factual 4-column comparison (`Area | itemized | Pantry Check | NoWaste`) and 3-card `.grid-3` "Which to choose" section, contrasting instant cloud/App Store convenience against self-hosted SQLite data ownership, unlimited items/locations/members without subscriptions or cloud accounts, USB/Bluetooth scanners, LAN thermal QR label printing, and Home Assistant integration (describing their pricing models factually without hardcoding dollar figures).
- **Update `/compare/grocy/` and extract shared comparison components:**
  - Update `src/pages/compare/grocy.astro` to use 3-level `BreadcrumbList` (`Home -> Compare -> itemized vs. Grocy`) and include sibling comparison cross-links.
  - Extract shared comparison metadata and reusable Astro component(s) (`src/components/CompareSiblings.astro` and/or `src/components/ComparisonPage.astro`) so all four comparison pages stay consistent and maintainable.
- **Expand footer navigation, contextual cross-links, responsive table CSS, and browser test coverage:**
  - Expand `FOOTER_GROUPS` in `src/lib/site.ts` from 3 columns to 4 (`Product`, `Setup`, `Compare`, `Project`), placing `All comparisons` and all four comparison pages under `Compare` while leaving `PRIMARY_NAV` unchanged at 5 items.
  - Update contextual comparison cross-links on `/`, `/about/`, and `/home-assistant/`.
  - Update `src/styles/site.css` so the 4-column footer and 4-column comparison table (`.compare-table-4`, stacking via `.stack-table` below `900px`) render without horizontal overflow across 320px, 768px, and 1280px viewports.
  - Register `/compare/`, `/compare/homebox/`, `/compare/kitchenowl/`, and `/compare/pantry-check-nowaste/` in `tests/pages.ts` for Playwright accessibility, no-JS, and viewport-width checks.

## Capabilities

### New Capabilities
<!-- None; new routes extend the existing seo-landing-pages capability. -->

### Modified Capabilities
- `seo-landing-pages`: Add the `/compare/` hub page and the three new comparison pages (`/compare/homebox/`, `/compare/kitchenowl/`, `/compare/pantry-check-nowaste/`), and update `/compare/grocy/` for 3-level breadcrumbs and sibling comparison cross-links.
- `site-chrome-and-design`: Expand the footer from 3 to 4 grouped columns with responsive tablet/desktop breakpoints, include all new comparison routes in sitemap coverage, and extend `.stack-table` responsive rules for 4-column comparison tables (`.compare-table-4`).

## Impact

- Shared metadata & components: `src/lib/site.ts`, `src/lib/comparisons.ts`, `src/components/CompareSiblings.astro`, `src/components/ComparisonPage.astro` (or equivalent shared comparison components), `src/styles/site.css`
- Comparison pages: `src/pages/compare/index.astro`, `src/pages/compare/grocy.astro`, `src/pages/compare/homebox.astro`, `src/pages/compare/kitchenowl.astro`, `src/pages/compare/pantry-check-nowaste.astro`
- Cross-links & verification: `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/home-assistant.astro`, `tests/pages.ts`
