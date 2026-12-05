# Proposal

## Why

`itemized` 1.4 through 1.6 unified the Shopping workspace, renamed several core UI concepts, and added store and price tracking with per-product Price History, normalized unit pricing, household currency, and optional AI receipt matching. The website still describes the pre-1.4 workflow, omits price and receipt capabilities entirely, and publishes screenshots and environment-variable references that no longer match the shipped app. Updating the site keeps `itemizedapp.com` accurate and gives the new capabilities a natural place in the product story.

## What Changes

- **Prices and receipts become a first-class marketing story.** Add a new **Prices & Receipts** feature group with Price History, normalized unit pricing, purchase store and unit price capture, household currency, and the optional **Match Receipt (Beta)** flow. Add a matching home-page section and update the Shopping workflow copy.
- **Correct Shipping and Scanning vocabulary.** Replace stale terms across the site: Shopping Mode becomes the Shopping workspace with List, In Cart, and Put Away tabs; Store Layouts becomes Stores; Cart tab becomes In Cart; Transfer Mode becomes Put Away; Finish Shopping & Print becomes Finish & Print; Scan / Action becomes Scan. Remove references to Cancel Trip, which no longer exists.
- **Update site metadata for discovery.** Add price tracking, unit pricing, and optional receipt matching to the site tagline, home and Features meta descriptions, and structured data.
- **Bring configuration and trust pages in line with 1.6.0.** Add `BASE_PATH`, `TRUST_INGRESS_HEADER`, and `LLM_RECEIPT_MODEL` to the environment reference, describe the in-app Currency and Receipt Matching Model settings, document subpath and Home Assistant Ingress deployment, surface the Home Assistant blueprints, and disclose how receipt photos and price data are handled.
- **Refresh the published evidence.** Rebuild the docs bundle so the 1.6 documentation appears under `/docs/`, refresh pre-1.4 screenshots where they show retired UI, and add a Price History screenshot for the new section.

Copy SHALL describe shipped behavior as standard built-in functionality, without release-note framing, and SHALL mark Match Receipt as optional Beta functionality that requires a configured vision model.

## Capabilities

### New Capabilities

_(None. This change updates requirements in existing website capability specs.)_

### Modified Capabilities

- `landing-and-features`: Add store and price tracking, Price History, normalized unit pricing, household currency, and optional receipt matching to the Home and Features requirements; update Shopping and Scanning terminology; refresh screenshot references.
- `self-hosting-and-setup`: Add `BASE_PATH`, `TRUST_INGRESS_HEADER`, and `LLM_RECEIPT_MODEL` to the Configuration reference, document in-app currency settings and subpath/Ingress deployment, and update shared Shopping/Scanning terminology.
- `project-and-trust-pages`: Add receipt photo handling and purchase price storage to the Privacy page requirements, and note receipt upload limits as a security control.

## Impact

- Shared content and metadata: `src/lib/site.ts`, `src/lib/features.ts`, `src/lib/config.ts`, `src/components/Icon.astro`.
- Pages: `src/pages/index.astro`, `src/pages/features.astro`, `src/pages/configuration.astro`, `src/pages/self-host.astro`, `src/pages/install.astro`, `src/pages/security.astro`, `src/pages/privacy.astro`.
- Docs bundle: `public/docs/` refreshed from the 1.6.0 documentation build via `npm run fetch:docs`.
- Screenshots: refreshed assets under `public/docs/assets/`, including a new Price History image and updated Shopping workspace, Put Away, Scan, and hero screenshots.
- Verification: existing post-build link, SEO, em dash, script hygiene, and Playwright accessibility/responsive checks in `npm run check`.
