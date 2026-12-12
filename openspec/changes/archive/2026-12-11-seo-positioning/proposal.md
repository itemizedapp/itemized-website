# Proposal

## Why

`itemizedapp.com` currently positions itself primarily as a generic "household inventory" tool, a broad search category dominated by home-insurance and physical-asset tracking apps, rather than the high-intent pantry, food expiration/expiry tracking, Grocy-alternative, Home Assistant, and barcode/QR label-printing searches that match what itemized actually does. At the same time, 7 of 8 marketing pages exceed typical search snippet lengths (170-351 character meta descriptions), `dist/sitemap-0.xml` omits all 40 `/docs/` HTML pages, `public/og-card.png` still shows outdated "Household inventory, hosted at home." and Zebra-only copy, and the homepage JSON-LD lacks license, repository, screenshot, and ecosystem metadata.

## What Changes

- **Reposition homepage and site-wide metadata around pantry & food expiration tracking:**
  - Update `/`, `SITE.tagline`, `SITE.ogAlt`, and the footer legal boilerplate to lead with self-hosted pantry, fridge, and freezer inventory, food expiration/expiry tracking, and a synced shopping list, plus a quiet above-the-fold link strip pointing to Docker/Self-Host, Home Assistant, Label Printing, `/compare/grocy/`, and AGPL-3.0 GitHub source.
  - Tighten `<title>` and `<meta name="description">` (`<= 160` chars across all marketing pages) on `/`, `/features/`, `/self-host/`, `/configuration/`, `/install/`, `/about/`, `/security/`, and `/privacy/`.
  - Regenerate `public/og-card.png` (`1200x630`) with lowercase `itemized` branding, updated pantry & food expiration headline/subtitle, and the current `/docs/assets/inventory.png` screenshot.
- **Add three dedicated, indexable landing pages (keeping the 5-item top nav uncluttered):**
  - `/compare/grocy/` (`src/pages/compare/grocy.astro`): fair, factual itemized vs. Grocy comparison covering scope, nested locations/categories, product-entry friction (OpenFoodFacts + optional LLM), synced Shopping workspace + Stores + Put Away + receipt matching, built-in thermal/PDF label printing & Visual Label Designer, Home Assistant App/HACS integration, and Go + SQLite vs. PHP stack, with "Choose Grocy if..." / "Choose itemized if..." summaries and zero trash-talking.
  - `/home-assistant/` (`src/pages/home-assistant.astro`): dedicated Home Assistant App / Add-on and HACS integration page covering `itemized-ha-app` (sidebar Ingress, `auth_mode: home_assistant`, synced dark mode, cold SQLite backups, `HA_APP_SLUG` vs. `BASE_URL` QR label guidance) and `itemized-hass` (HACS install, `/pair/<code>` pairing, SSE live updates, 4 sensors, expiration calendar, two-way `todo` shopping list, 6 native actions for automations/Assist/LLM: `resolve_product`, `consume_item`, `add_item`, `toggle_shopping_list`, `print_label`, `snooze_item`, integration-native blueprints, and zero-HACS REST option), with all three `my.home-assistant.io` one-click links and docs links.
  - `/label-printing/` (`src/pages/label-printing.astro`): dedicated barcode scanning and pantry QR label printing page covering retail UPC/EAN scanning (no printer required), per-item (`/go/i/:id`), per-product (`/go/p/:id`), and location (`/go/l/:id`) QR labels with native-camera Quick Actions, `BASE_URL` guidance, the 3x3 Visual Label Designer with live preview, and all 6 printer drivers rendered from shared `PRINTER_PROTOCOLS` data (`Zebra ZPL :9100`, `Zebra ZSB IPP ZPL`, `Brother QL :9100`, `Rollo/Munbyn/TSC/iDPRT TSPL :9100`, `CUPS/AirPrint IPP PDF`, `Browser Print / PDF`). Condense `/configuration/#printing` to a concise summary preserving the `#printing` anchor and linking to `/label-printing/`.
- **Improve navigation cross-linking, sitemap completeness, structured data, and automated SEO checks:**
  - Keep `PRIMARY_NAV` unchanged at 5 items; add `/compare/grocy/`, `/home-assistant/`, and `/label-printing/` into the existing 3-column `FOOTER_GROUPS` and contextual CTAs on `/`, `/features/`, `/self-host/`, and `/configuration/`.
  - Auto-include all `/docs/` canonical HTML URLs in `dist/sitemap-0.xml` via `customPages` in `astro.config.mjs`.
  - Enrich `/` JSON-LD (`WebSite`, `Organization`, `SoftwareApplication`) with `license` (`https://www.gnu.org/licenses/agpl-3.0.html`), `codeRepository`, `softwareHelp`, `screenshot`, demo URL, pantry/expiry copy, and all ecosystem GitHub repos (`itemized`, `itemized-ha-app`, `itemized-hass`, `itemized-unraid`) in `Organization.sameAs`; add `BreadcrumbList` JSON-LD on the three new landing pages.
  - Extend `scripts/checks/seo.mjs` to assert `robots.txt` Sitemap directive, `sitemap-0.xml` coverage of all non-404 built HTML canonical URLs (marketing + `/docs/`), valid JSON-LD parsing, marketing meta description length `<= 165` chars, and continuous heading levels inside `<main>` on marketing pages; register the 3 new routes in `tests/pages.ts`.
- **UI polish for CTA rows & responsive mobile tables:**
  - Standardize all secondary CTA buttons inside page `.cta-row` groups to bordered `.btn-secondary` (removing transparent `.btn-ghost` from page CTA rows while keeping `.btn-ghost` in `SiteHeader.astro`).
  - Make both marketing data tables (`/compare/grocy/` comparison table and `/configuration/` environment variable tables) stack cleanly into full-width vertical row blocks on mobile viewports (`< 768px`) while preserving multi-column table layouts at `>= 768px`.

## Capabilities

### New Capabilities
- `seo-landing-pages`: Dedicated search-intent landing pages for Grocy comparison (`/compare/grocy/`), Home Assistant App/Add-on and HACS integration (`/home-assistant/`), and barcode scanning and QR label printing (`/label-printing/`), including `BreadcrumbList` structured data and docs cross-linking.

### Modified Capabilities
- `landing-and-features`: Update homepage pantry/food-expiration positioning, concise titles/descriptions, above-the-fold quick links, cross-links to `/home-assistant/` and `/label-printing/`, and enriched JSON-LD metadata on `/`.
- `self-hosting-and-setup`: Update titles/descriptions across `/self-host/`, `/configuration/`, and `/install/`, link `/self-host/#home-assistant` to `/home-assistant/`, and condense `/configuration/#printing` to a reference summary linking to `/label-printing/`.
- `project-and-trust-pages`: Tighten `<title>` and `<meta name="description">` lengths and align `/about/` copy with pantry and food-expiration positioning.
- `site-chrome-and-design`: Add the new landing pages to the 3-column footer navigation, update `SITE.tagline` / `SITE.ogAlt` and footer boilerplate, refresh `public/og-card.png`, support `BreadcrumbList` metadata, and include `/docs/` canonical URLs in `sitemap-0.xml`.
- `static-build-and-verification`: Include `/docs/` canonical URLs in the generated static sitemap, expand `scripts/checks/seo.mjs` verification rules, and add the three new routes to Playwright verification (`tests/pages.ts`).

## Impact

- Config & scripts: `astro.config.mjs`, `scripts/checks/seo.mjs`, `tests/pages.ts` (plus optional `og-card` generation helper script)
- Site metadata & chrome: `src/lib/site.ts`, `src/layouts/Base.astro`, `src/components/SiteFooter.astro`, `src/styles/site.css`, `public/og-card.png`
- Existing pages: `src/pages/index.astro`, `src/pages/features.astro`, `src/pages/self-host.astro`, `src/pages/configuration.astro`, `src/pages/install.astro`, `src/pages/about.astro`, `src/pages/security.astro`, `src/pages/privacy.astro`
- New pages: `src/pages/compare/grocy.astro`, `src/pages/home-assistant.astro`, `src/pages/label-printing.astro`
