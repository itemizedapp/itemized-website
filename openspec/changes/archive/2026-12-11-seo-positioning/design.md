# Design

## Context

`itemized-website` builds a static Astro 5 site (`output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`) where `npm run build` first runs `scripts/fetch-docs.mjs` (`prebuild`) to populate `public/docs/` with 40 static HTML docs pages and screenshots before Astro emits `dist/`. All built pages are checked post-build by `scripts/checks/{links,seo,scripts}.mjs` and Playwright (`tests/{a11y,no-js,widths}.spec.ts`). See `proposal.md` for motivation and scope.

## Goals / Non-Goals

**Goals:**
- Route high-intent pantry, food-expiration/expiry, Grocy-alternative, Home Assistant, and barcode/QR label-printing traffic to focused, crawlable pages without inflating `PRIMARY_NAV`.
- Keep shared data (`SITE`, `NAV`, `PRINTER_PROTOCOLS`) as single sources of truth so `/label-printing/`, `/configuration/#printing`, and `/home-assistant/` do not drift.
- Ensure `dist/sitemap-0.xml` automatically tracks all marketing routes and all `/docs/` HTML pages on every build.
- Enforce metadata length, valid JSON-LD, sitemap completeness, `robots.txt`, and heading continuity directly in `scripts/checks/seo.mjs`.
- Refresh `public/og-card.png` deterministically using already-installed `sharp` rather than manual image editing.

**Non-Goals:**
- Adding client-side JavaScript, cookies, analytics, or external font/script CDNs.
- Modifying the upstream `itemized` docs generator (`../itemized/docs/`), `itemized-ha-app`, or `itemized-hass`.
- Adding comparison pages for other apps beyond `/compare/grocy/` in this change (though `/compare/` directory routing leaves room for future comparisons).

## Decisions

### 1. URL Structure & Navigation Placement
- **Choice:** Use `/compare/grocy/`, `/home-assistant/`, and `/label-printing/`, keep `PRIMARY_NAV` at 5 links (`Features`, `Self-Host`, `Configuration`, `Install`, `Docs`), and place the new pages in the 3-column `FOOTER_GROUPS` plus contextual links on `/`, `/features/`, `/self-host/`, and `/configuration/`.
- **Rationale:** Matches Astro's `build.format: 'directory'` and `trailingSlash: 'always'` convention, gives `/compare/` a clean namespace if future comparisons are added, and keeps the desktop header single-row without wrapping at tablet widths.
- **Alternatives considered:** Adding top-nav dropdowns or using `/grocy-alternative/` at the root. Rejected dropdowns to preserve the zero-JS header simplicity and chose `/compare/grocy/` for clearer information architecture while still targeting `grocy alternative` in `<title>`, `<h1>`, and body copy.

### 2. Shared Data & Preserved Anchors
- **Choice:** Render the 6 printer driver cards on `/label-printing/` from `PRINTER_PROTOCOLS` in `src/lib/config.ts`, while condensing `/configuration/#printing` to a compact protocol summary table/list plus `BASE_URL` callout and a prominent CTA to `/label-printing/`. Similarly, keep `/self-host/#home-assistant` focused on quick-start install + My Home Assistant repository button while linking to `/home-assistant/` for the full App/Add-on + HACS breakdown.
- **Rationale:** Preserves every existing `#fragment` anchor (`/configuration/#printing`, `/self-host/#home-assistant`) checked by `scripts/checks/links.mjs` and existing docs links, while preventing duplicate long-form maintenance across two pages.

### 3. Automated `/docs/` Sitemap Discovery in `astro.config.mjs`
- **Choice:** Add a helper in `astro.config.mjs` that walks `public/docs/` (if present), converts each `.html` file path to its canonical URL under `https://itemizedapp.com/docs/` (`dir/index.html` -> `.../dir/`, `page.html` -> `.../page.html`), and passes the sorted array into `@astrojs/sitemap`'s `customPages`.
- **Rationale:** `prebuild` (`scripts/fetch-docs.mjs`) always populates `public/docs/` before `astro build` runs, so `astro.config.mjs` sees the exact 40 docs pages present in that build without hardcoding URLs that could drift across docs releases. Guarding on `fs.existsSync('public/docs')` keeps `astro check` and `astro dev` working even if `fetch:docs` has not been run yet.
- **Alternatives considered:** Generating a separate `docs-sitemap.xml` manually in a postbuild script. Rejected because `@astrojs/sitemap` natively merges `customPages` into `sitemap-0.xml` and keeps `sitemap-index.xml` and `robots.txt` single-index.

### 4. Structured Data (`SoftwareApplication`, `Organization`, `BreadcrumbList`)
- **Choice:** Extend `JsonLd.astro` usage on `/` (`WebSite`, `Organization`, `SoftwareApplication` with `license`, `codeRepository`, `softwareHelp`, `screenshot`, demo link, and all four `itemizedapp/*` repos in `Organization.sameAs`) and add an optional `breadcrumbs?: { name: string; href: string }[]` prop on `src/layouts/Base.astro` that renders `BreadcrumbList` JSON-LD (using absolute `https://itemizedapp.com` URLs) on `/compare/grocy/`, `/home-assistant/`, and `/label-printing/`.
- **Rationale:** Keeping `BreadcrumbList` generation in `Base.astro` avoids repeating boilerplate JSON-LD objects across new pages and guarantees consistent `item` URLs rooted at `SITE.url`.

### 5. Deterministic `public/og-card.png` Generation
- **Choice:** Add a small Node script (e.g., `scripts/generate-og-card.mjs`, runnable via `node scripts/generate-og-card.mjs`) using `sharp` (already in `devDependencies`) to composite a `1200x630` dark-slate SVG backdrop (`#0f172a` / `#6366f1`, lowercase `itemized` mark + updated pantry & food expiration copy) with `/docs/assets/inventory.png` into `public/og-card.png`.
- **Rationale:** Keeps the binary asset reproducible and consistent with `src/styles/tokens.css` and the latest UI screenshot without introducing new npm dependencies or running at every build.
- **Note on text rendering in SVG:** Use system/clean sans-serif stack or embed `@fontsource-variable/inter` WOFF2/TTF only if available locally in `node_modules/@fontsource-variable/inter`, or test rendered output visually with `read_file` to verify crisp typography on macOS `librsvg`/`sharp`.

### 6. Extended Checks in `scripts/checks/seo.mjs`
- **Choice:** Expand `scripts/checks/seo.mjs` to check:
  1. `dist/robots.txt` contains `Sitemap: https://itemizedapp.com/sitemap-index.xml`.
  2. `dist/sitemap-0.xml` (referenced by `sitemap-index.xml`) contains every non-404 HTML file's `<link rel="canonical">` href (covering both Astro routes and `/docs/`).
  3. Every `<script type="application/ld+json">` tag across `dist/` parses via `JSON.parse`.
  4. Every non-docs, non-404 page's `<meta name="description">` is `<= 165` characters.
  5. Every non-docs page's `<main>` heading hierarchy (`h1`..`h6`) does not skip levels (next heading level `<= prev + 1`).
- **Rationale:** Catches regressions automatically in CI (`npm run check:dist`) without touching `/docs/` copy rules (since `/docs/` is built upstream). Note: verify existing marketing pages do not skip heading levels (e.g., check `src/pages/configuration.astro` and `src/pages/self-host.astro` sections — `<section>` titles are `<h2>` and subsections `<h3>`, and `<footer>` is outside `<main>`, so scoping the heading continuity check to `main` avoids footer `<h2>` false positives).

## Risks / Trade-offs

- **Heading level skips in existing pages** -> Scoping the heading-continuity check to `main` and verifying all existing pages (`npm run check:dist`) during implementation ensures any accidental `h1 -> h3` skip is fixed cleanly.
- **`public/docs/` absent during `astro check` in clean checkouts** -> Guarding the directory walk in `astro.config.mjs` with `fs.existsSync` prevents `astro check` from failing before `prebuild` runs `fetch-docs.mjs`.
- **`sharp` SVG font rendering differences for `og-card.png`** -> Since `public/og-card.png` is committed as a static asset (not generated in CI), visually inspect the generated PNG in `read_file` after running the generator script to confirm spacing, contrast, and text rendering.
- **Meta description cap (`<= 165` chars)** -> Authored descriptions target `<= 160` chars, leaving a small buffer at `165` in `seo.mjs` while keeping search snippets untruncated.

### 7. Consistent Button Styling in Page CTA Rows
- **Choice:** Replace `.btn-ghost` with `.btn-secondary` across all marketing page `.cta-row` groups (`src/pages/compare/grocy.astro`, `src/pages/home-assistant.astro`, `src/pages/label-printing.astro`, `src/pages/about.astro`, `src/pages/self-host.astro`, `src/pages/features.astro`, `src/pages/index.astro`) while keeping `.btn-ghost` exclusively for the GitHub utility button in `src/components/SiteHeader.astro`.
- **Rationale:** `.btn-ghost` has `background: transparent` and `border-color: transparent`, which blends into the section surface and looks like unstyled text when wrapping onto a second row in a `.cta-row`.

### 8. Shared Responsive Stacked Table Pattern (`.stack-table` + `.compare-table`)
- **Choice:** Generalize the mobile-stacking CSS in `src/styles/site.css` into a shared `.stack-table` pattern used by both `/compare/grocy/` (`class="stack-table compare-table"` keeping balanced 22%/39%/39% desktop column widths) and `/configuration/` environment variable tables (`class="stack-table"` with `.row-head` on the `Variable` cell and `data-label` attributes on `Default`, `In-app UI`, and `Description`). At `>= 768px`, tables keep their standard multi-column layout. Below `768px`, `thead` is visually hidden while `tbody tr` and `td` stack vertically: `.row-head` renders as a full-width shaded row header, and each `td[data-label]` renders full-width with `::before { content: attr(data-label); }`.
- **Rationale:** Keeps semantic `<table>` HTML and desktop scanability across all marketing data tables while preventing narrow 1-2 word columns, mid-word code wrapping, or horizontal clipping on phones without JS or duplicate markup.
