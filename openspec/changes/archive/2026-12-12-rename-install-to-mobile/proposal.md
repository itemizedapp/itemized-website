# Proposal: Rename top-nav Install to Mobile and move /install/ to /mobile/

## Why

The top-navigation `Install` link on `itemizedapp.com` sits next to `Self-Host` and `Configuration`, which leads visitors to expect server installation instructions rather than guidance on adding the itemized web app to their phone's home screen and using hardware barcode scanners. Moving the route from `/install/` to `/mobile/` and renaming the nav item to `Mobile` makes both links unambiguous.

## What Changes

- Rename the top-navigation item in `PRIMARY_NAV` (`src/lib/site.ts`) from `Install` to `Mobile` (`Features`, `Self-Host`, `Configuration`, `Mobile`, `Docs`).
- Move the route `/install/` (`src/pages/install.astro`) to `/mobile/` (`src/pages/mobile.astro`), renaming `NAV.install` to `NAV.mobile` (`'/mobile/'`).
- Update the page kicker on `src/pages/mobile.astro` from `Install` to `Mobile` and `<title>` from `"Install Mobile PWA & USB Barcode Scanners"` to `"Mobile PWA & USB Barcode Scanners"`.
- Update all internal cross-links (`src/pages/index.astro`, `src/pages/self-host.astro`, `src/pages/configuration.astro`, `src/pages/label-printing.astro`, `src/pages/compare/pantry-check-nowaste.astro`) and footer link target (`src/lib/site.ts`, keeping the `Install as PWA` label) from `NAV.install` to `NAV.mobile`.
- Update `tests/pages.ts` to check `/mobile/` instead of `/install/`.
- **BREAKING** (URL removal): Drop `/install/` cleanly with no redirect; requests to `/install/` will serve `/404.html`.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `site-chrome-and-design`: Rename the desktop/mobile primary navigation item from `Install` to `Mobile`, update sitemap route coverage from `/install/` to `/mobile/`, and update the callout page list from `/install/` to `/mobile/`.
- `self-hosting-and-setup`: Move the Mobile PWA and USB barcode scanners page from `/install/` to `/mobile/`, updating its kicker to `Mobile` and `<title>` to `Mobile PWA & USB Barcode Scanners`.
- `landing-and-features`: Update the Home page next-steps link target from `/install/` to `/mobile/`.
- `seo-landing-pages`: Update CTA cross-links on `/compare/pantry-check-nowaste/` and `/label-printing/` from `/install/` to `/mobile/`.

## Impact

- **Modified files** (in `itemized-website`): `src/lib/site.ts`, `src/pages/index.astro`, `src/pages/self-host.astro`, `src/pages/configuration.astro`, `src/pages/label-printing.astro`, `src/pages/compare/pantry-check-nowaste.astro`, `tests/pages.ts`.
- **Moved file**: `src/pages/install.astro` -> `src/pages/mobile.astro`.
- **Unchanged**: `itemized` repository, `scripts/checks/*`, `astro.config.mjs`, Cloudflare Pages configuration (no redirect rules added).
