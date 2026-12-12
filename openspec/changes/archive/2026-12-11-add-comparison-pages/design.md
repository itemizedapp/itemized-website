# Design

## Context

`itemized-website` is a zero-client-JS Astro 5 static site (`output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`) where `npm run build` runs `prebuild` (`scripts/fetch-docs.mjs`) and builds `dist/` checked by `scripts/checks/{links,seo,scripts}.mjs` and Playwright (`tests/{a11y,no-js,widths}.spec.ts`). See `proposal.md` for motivation and scope.

## Goals / Non-Goals

**Goals:**
- Provide a `/compare/` hub plus four consistent, crawlable comparison pages (`/compare/grocy/`, `/compare/homebox/`, `/compare/kitchenowl/`, `/compare/pantry-check-nowaste/`).
- Keep `PRIMARY_NAV` compact at 5 links while surfacing `/compare/` and all four comparisons in a responsive 4-column footer (`Product`, `Setup`, `Compare`, `Project`) and contextual links.
- Share comparison data and layout components so all comparison pages share identical visual structure, 3-level `BreadcrumbList` metadata, and sibling cross-links without duplicating boilerplate.
- Ensure 320px, 768px, and 1280px viewports stay free of horizontal overflow, skipped heading levels, em dashes (`—`), mid-sentence `Itemized` capitalization, and `> 160` character meta descriptions.

**Non-Goals:**
- Adding client-side JavaScript, cookies, analytics, or external assets.
- Hardcoding volatile app-store dollar figures for Pantry Check or NoWaste (describe free/paid tiers structurally instead).
- Modifying `/docs/` upstream content or regenerating `public/og-card.png`.

## Decisions

### 1. Route & Hub Information Architecture
- **Choice:** Add `/compare/` (`src/pages/compare/index.astro`) as a hub alongside `/compare/grocy/`, `/compare/homebox/`, `/compare/kitchenowl/`, and `/compare/pantry-check-nowaste/`. Detail pages emit 3-level `BreadcrumbList` JSON-LD (`Home -> Compare -> itemized vs. X`); `/compare/` emits 2-level (`Home -> Compare`).
- **Rationale:** Matches Astro's directory routing and `trailingSlash: 'always'`, keeps brand keywords in URL slugs (including both `pantry-check` and `nowaste` for the combined page), and gives visitors a single hub to navigate between comparisons.
- **Alternatives considered:** Separate pages for Pantry Check and NoWaste, or a flat `/cloud-pantry-apps/` slug. Combined them on `/compare/pantry-check-nowaste/` per user scope so both app names remain directly discoverable while sharing the cloud-vs-self-hosted contrast.

### 2. Responsive 4-Column Footer Grid
- **Choice:** Expand `FOOTER_GROUPS` in `src/lib/site.ts` to 4 groups (`Product`, `Setup`, `Compare`, `Project`), moving `itemized vs. Grocy` into `Compare` alongside `All comparisons` and the 3 new comparisons. In `src/styles/site.css`:
  - `< 768px`: keep existing `.footer-fold` `<details>` accordion.
  - `768px` to `959px`: set `.footer-top { grid-template-columns: repeat(4, minmax(0, 1fr)); }` and `.footer-brand { grid-column: 1 / -1; }` so the brand summary sits above 4 balanced columns without squeezing columns on 768px tablets.
  - `>= 960px`: set `.footer-top { grid-template-columns: 1.5fr repeat(4, minmax(0, 1fr)); }` and `.footer-brand { grid-column: auto; }` for a clean 5-track single-row desktop footer.
- **Rationale:** Replacing `1.6fr repeat(3, 1fr)` naively with `1.6fr repeat(4, 1fr)` at 768px would narrow each link column and risk wrapping/overflow; spanning `.footer-brand` full-width on medium viewports preserves generous legibility.
- **Alternatives considered:** Keeping a 3-column footer and linking only `/compare/` in `Project`. Rejected so every comparison page stays directly linked in the global footer.

### 3. Shared Comparison Metadata & Components
- **Choice:** Define comparison metadata in `src/lib/comparisons.ts` (titles, slugs, short descriptions, and sibling labels) and extract reusable Astro components:
  - `src/components/CompareSiblings.astro`: renders a clean sibling-links strip/grid on each comparison page excluding the current route.
  - `src/components/ComparisonPage.astro` (or shared section components): renders the standardized comparison layout (`page-head` with jump nav, comparison table with `stack-table`, 4-card `.grid-2` key differences using icons verified in `src/components/Icon.astro`, 2- or 3-card `.grid-2`/`.grid-3` "Which to choose" section, optional callout slot such as Homebox's "Or run both side by side", `CompareSiblings`, and `#try-it` CTA band).
- **Rationale:** Keeps all four comparison pages visually uniform, avoids drifting section IDs or inconsistent CTA button styles, and lets `pantry-check-nowaste.astro` plug seamlessly into 4-column table + 3-card choice mode.
- **Alternatives considered:** Copying `grocy.astro` 3 times. Rejected to avoid duplicating ~190 lines of layout boilerplate across 4 files.

### 4. Responsive 4-Column Comparison Table (`.compare-table-4`)
- **Choice:** Keep `.stack-table.compare-table` (`22% / 39% / 39%` at `>= 768px`, stacking below `768px`) for the three 3-column comparisons, and add `.stack-table.compare-table-4` in `src/styles/site.css`:
  - At `768px–899px`, override `@media (max-width: 767px)` or use `@media (max-width: 899px)` specifically for `.compare-table-4` stacking rules (`thead` visually hidden, `tbody tr` and `td` block-stacked with `.row-head` and `td[data-label]::before`) so 768px tablet viewports stack cleanly instead of cramming 4 columns.
  - At `>= 900px`, apply balanced column widths (`.compare-table-4 th:first-child, .compare-table-4 td.row-head { width: 16%; }` and `28%` across the 3 product columns, or `16% / 30% / 27% / 27%`).
- **Rationale:** Preserves existing 768px 3-column desktop table behavior for Grocy/Homebox/KitchenOwl while ensuring the 4-column Pantry Check & NoWaste table passes Playwright `widths.spec.ts` at 320px, 768px, and 1280px with comfortable line lengths.

### 5. Contextual Cross-Links & Automated Verification
- **Choice:** Update `/` (`src/pages/index.astro`), `/about/` (`src/pages/about.astro`), and `/home-assistant/` (`src/pages/home-assistant.astro`) to link to `/compare/` (keeping `/compare/grocy/` or linking directly to `/compare/` with clear anchor text), and register `/compare/`, `/compare/homebox/`, `/compare/kitchenowl/`, and `/compare/pantry-check-nowaste/` in `tests/pages.ts`.
- **Rationale:** `@astrojs/sitemap` automatically indexes all new Astro routes, `scripts/checks/{links,seo,scripts}.mjs` automatically verify every built HTML file for canonical/meta/JSON-LD/em-dash/casing/headings, and `tests/pages.ts` extends Playwright axe-core WCAG 2.1 AA, no-JS, and 320/768/1280px overflow tests to every new route.

## Risks / Trade-offs

- **768px tablet layout crowding in 4-column footer or 4-column table** -> Mitigated by spanning `.footer-brand` across all columns from `768px` to `959px` and stacking `.compare-table-4` below `900px`, verified directly by `tests/widths.spec.ts`.
- **External app feature or pricing drift (especially Pantry Check and NoWaste)** -> Mitigated by focusing on core architectural contrasts (cloud vs. self-hosted, free tier structure vs. paid upgrades, no hardcoded dollar amounts) and noting factual differences calmly.
- **Strict automated SEO/copy checks (`scripts/checks/seo.mjs`)** -> All new pages target `<= 160` char descriptions (hard limit 165), zero em dashes (`—`), lowercase `itemized` mid-sentence, and continuous `h1 -> h2 -> h3` heading order inside `<main>`.
- **Note on `/` and `/about/` spec wording** -> When updating links on `/` and `/about/` to point to `/compare/` (or adding `/compare/` alongside `/compare/grocy/`), keep link text concise and verify no anchor or spec assumptions break during apply.
