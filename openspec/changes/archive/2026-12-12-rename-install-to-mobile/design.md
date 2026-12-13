# Design: Rename top-nav Install to Mobile and move /install/ to /mobile/

## Context

`itemized-website` is a static Astro site (`output: 'static'`, `trailingSlash: 'always'`, `build: { format: 'directory' }`) deployed to Cloudflare Pages. Post-build verification runs `scripts/checks/links.mjs`, `scripts/checks/seo.mjs`, `scripts/checks/scripts.mjs`, and Playwright accessibility/route checks (`tests/pages.ts`). See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**
- Disambiguate client/mobile setup from server self-hosting by renaming the primary navigation item to `Mobile` and moving the page from `/install/` to `/mobile/`.
- Keep all internal links, Astro sitemap generation, SEO metadata checks, and Playwright route checks passing with zero broken links or references to `/install/`.

**Non-Goals:**
- Preserving `/install/` via Cloudflare Pages `_redirects` or Astro HTML redirect stubs.
- Changing the footer `Product` column link label (`Install as PWA`), page layout, or USB/Bluetooth scanner and HTTPS/iOS push guidance content.
- Modifying any files in the `itemized` repository.

## Decisions

1. **Rename `PRIMARY_NAV` label to `Mobile` and move `src/pages/install.astro` to `src/pages/mobile.astro`**
   - Update `NAV.install` to `NAV.mobile: '/mobile/'` in `src/lib/site.ts`, update `PRIMARY_NAV` entry `'Install'` to `'Mobile'`, and point the footer `Install as PWA` link at `NAV.mobile`.
   - On `src/pages/mobile.astro`, change `<p class="kicker">Install</p>` to `<p class="kicker">Mobile</p>` and `<title>` from `"Install Mobile PWA & USB Barcode Scanners"` to `"Mobile PWA & USB Barcode Scanners"` while preserving the description (`<= 160` characters), lowercase `itemized` mid-sentence, no em dashes, HTTPS/iOS push callouts, mobile screenshot, and hardware scanner section.
   - *Alternative considered*: Keeping `/install/` as the URL while renaming only the nav label. Rejected because the `/install/` URL itself implies server installation.

2. **Drop `/install/` cleanly without a redirect**
   - Remove `src/pages/install.astro` without adding `public/_redirects` or Astro `redirects` config.
   - *Rationale*: Site is hosted on Cloudflare Pages and `/install/` has no known external links; dropping it avoids adding redirect rules or modifying `scripts/checks/seo.mjs` to exempt meta-refresh redirect stubs from `<h1>`/OG/sitemap checks. Visitors hitting `/install/` receive `/404.html`, which links back to Home, Features, and Self-Host.
   - *Alternative considered*: Cloudflare Pages `_redirects` (`/install/* /mobile/ 301`) or Astro `redirects`. Reversible later if external links appear.

## Risks / Trade-offs

- **Stale bookmarks or search index entries to `/install/`** → Visitors receive `/404.html` with navigation back to Home, Features, and Self-Host until Cloudflare Pages serves the updated `sitemap-0.xml` and search engines re-index `/mobile/`.
- **Missed internal reference to `NAV.install` or `/install/`** → Mitigated by TypeScript compilation (`npm run check`), `npm run check:dist` (`links.mjs` and `seo.mjs`), `tests/pages.ts`, and a repository-wide search across `src/` and `tests/`.
