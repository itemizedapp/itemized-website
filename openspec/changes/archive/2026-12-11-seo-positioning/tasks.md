# Tasks

## 1. Site Navigation, Metadata, and Breadcrumb Support

- [x] 1.1 Update `src/lib/site.ts` to add `NAV.compareGrocy` (`/compare/grocy/`), `NAV.homeAssistant` (`/home-assistant/`), and `NAV.labelPrinting` (`/label-printing/`), update `SITE.tagline` and `SITE.ogAlt` for pantry and food expiration positioning, and add the three new landing pages into the existing 3-column `FOOTER_GROUPS` while leaving `PRIMARY_NAV` at 5 items; verify TypeScript types pass via `npm run check`.
- [x] 1.2 Update `src/components/SiteFooter.astro` footer legal line (`Self-hosted Go + SQLite pantry & food expiry inventory`) and extend `src/layouts/Base.astro` with an optional `breadcrumbs` prop that emits `BreadcrumbList` JSON-LD using `SITE.url` without affecting existing pages; verify with `npm run check`.

## 2. Homepage Repositioning and Existing Page Updates

- [x] 2.1 Update `src/pages/index.astro` `<title>` (`itemized | Self-hosted pantry & food expiration tracker`), `<meta name="description">` (`<= 160` chars), hero kicker, `<h1>`, hero lede, and quiet above-the-fold ecosystem links (`/self-host/`, `/home-assistant/`, `/label-printing/`, `/compare/grocy/`, `SITE.appRepo`), point `craftHighlights` cards to `/label-printing/` and `/home-assistant/`, and enrich `/` JSON-LD (`Organization.sameAs` across all four `itemizedapp/*` repos, `SoftwareApplication` `license`, `codeRepository`, `softwareHelp`, `screenshot`, pantry/expiry `description` & `featureList`); verify `npm run check`.
- [x] 2.2 Tighten `<title>` and `<meta name="description">` (`<= 160` chars) across `src/pages/features.astro`, `src/pages/self-host.astro`, `src/pages/configuration.astro`, `src/pages/install.astro`, `src/pages/about.astro`, `src/pages/security.astro`, and `src/pages/privacy.astro`, update `/about/` H1 and cross-links, point `/features/#home-assistant` CTA to `/home-assistant/` and `/features/#label-printing` CTA to `/label-printing/`, link `/self-host/#home-assistant` prominently to `/home-assistant/`, and condense `/configuration/#printing` (preserving `#printing` anchor) to summarize protocols and `BASE_URL` while linking to `/label-printing/`; verify zero broken anchors via `npm run build && npm run check:links`.

## 3. Three Dedicated Search-Intent Landing Pages

- [x] 3.1 Create `src/pages/compare/grocy.astro` (`/compare/grocy/`) with `BreadcrumbList` JSON-LD, fair factual comparison table (scope, nested locations/categories, OpenFoodFacts + LLM onboarding, synced Shopping workspace + Stores + Put Away + receipt matching, built-in thermal/PDF label printing & Visual Label Designer, Home Assistant App/HACS + 6 native actions, Go + SQLite vs. PHP), "Choose Grocy if..." / "Choose itemized if..." cards, and CTAs to `demo.itemizedapp.com`, `/self-host/`, and `/home-assistant/`; verify build and links with `npm run build && npm run check:links`.
- [x] 3.2 Create `src/pages/home-assistant.astro` (`/home-assistant/`) with `BreadcrumbList` JSON-LD, pairing "App" and "Add-on" terms, covering `itemized-ha-app` (My Home Assistant repository button, sidebar Ingress, `auth_mode: home_assistant`, synced dark mode, cold backups, `HA_APP_SLUG` vs. `BASE_URL` callout) and `itemized-hass` (HACS + Config Flow My Home Assistant links, `/pair/<code>`, live SSE sync, 4 sensors, expiration calendar, two-way `todo` shopping list, 6 native Assist actions, integration-native blueprints, zero-HACS REST option), plus docs links; verify build and links with `npm run build && npm run check:links`.
- [x] 3.3 Create `src/pages/label-printing.astro` (`/label-printing/`) with `BreadcrumbList` JSON-LD covering retail UPC/EAN scanning (no printer required), per-item (`/go/i/:id`), per-product (`/go/p/:id`), and location (`/go/l/:id`) QR labels and Quick Actions, `BASE_URL` guidance, 3x3 Visual Label Designer + live preview, all 6 printer drivers rendered from `PRINTER_PROTOCOLS` in `src/lib/config.ts`, `/docs/assets/settings-printers.png` and `/docs/assets/scanner.png`, and docs/install/config links; verify build and links with `npm run build && npm run check:links`.

## 4. Open Graph Card Refresh

- [x] 4.1 Create `scripts/generate-og-card.mjs` using `sharp` to composite a `1200x630` dark-slate + indigo SVG backdrop (lowercase `itemized` wordmark, pantry & food expiration headline, synced shopping list / barcode / QR label printing / Home Assistant subtitle) with `public/docs/assets/inventory.png`, run it to regenerate `public/og-card.png`, and visually inspect `public/og-card.png` for crisp typography, contrast, and framing.

## 5. Sitemap Coverage, Extended SEO Checks, and Browser Verification

- [x] 5.1 Update `astro.config.mjs` to discover all `.html` files in `public/docs/` (guarded cleanly when absent) and pass their canonical `https://itemizedapp.com/docs/...` URLs into `@astrojs/sitemap`'s `customPages`; run `npm run build` and verify `dist/sitemap-0.xml` includes all 11 marketing routes and all `/docs/` pages.
- [x] 5.2 Extend `scripts/checks/seo.mjs` to verify `dist/robots.txt` declares `Sitemap: https://itemizedapp.com/sitemap-index.xml`, `dist/sitemap-0.xml` includes every non-404 built HTML canonical URL (marketing + `/docs/`), every `<script type="application/ld+json">` parses as valid JSON, every non-docs marketing `<meta name="description">` is `<= 165` chars, and `<main>` headings on non-docs pages do not skip levels; run `npm run check:dist` to verify all checks pass.
- [x] 5.3 Add `/compare/grocy/`, `/home-assistant/`, and `/label-printing/` to `tests/pages.ts` and run full verification (`npm run check`, `npm run build`, `npm run check:dist`, `npm run test:browser`) to confirm zero TypeScript, link, SEO, accessibility, overflow, or no-JS failures across all routes.

## 6. UI Polish: CTA Buttons & Responsive Mobile Tables

- [x] 6.1 Replace `btn-ghost` with `btn-secondary` in all page `.cta-row` groups across marketing pages (`src/pages/compare/grocy.astro`, `src/pages/home-assistant.astro`, `src/pages/label-printing.astro`, `src/pages/about.astro`, `src/pages/self-host.astro`, `src/pages/features.astro`, `src/pages/index.astro`) while keeping `btn-ghost` in `src/components/SiteHeader.astro`; verify zero `.cta-row` ghost buttons remain and `npm run check` passes.
- [x] 6.2 Add responsive `.compare-table` mobile-stacking styles in `src/styles/site.css` and update `src/pages/compare/grocy.astro` with `.compare-table` and `data-label` cell attributes so rows stack cleanly below `768px` and stay 3-column at `>= 768px`; verify with `npm run build` and Playwright width/a11y tests.
- [x] 6.3 Run full verification (`npm run check`, `npm run build`, `npm run check:dist`, `npm run test:browser`) to confirm zero errors across all routes.
- [x] 6.4 Generalize the mobile-stacking table CSS in `src/styles/site.css` (`.stack-table` + `.row-head`, with `.compare-table` keeping 3-column desktop widths) for both `src/pages/compare/grocy.astro` and `src/pages/configuration.astro`, and add `class="stack-table"`, `class="row-head"`, and `data-label` attributes (`Default`, `In-app UI`, `Description`) to the environment variable tables in `src/pages/configuration.astro`; verify with `npm run check && npm run build`.
- [x] 6.5 Run full verification (`npm run check`, `npm run build`, `npm run check:dist`, `npm run test:browser`) to confirm zero errors across all routes and viewports.

## Workflow follow-up

- Review generated `dist/sitemap-0.xml`, `public/og-card.png`, and Playwright output before committing and opening a PR in `itemized-website`.
- Archive `seo-positioning` after implementation and review are complete.
