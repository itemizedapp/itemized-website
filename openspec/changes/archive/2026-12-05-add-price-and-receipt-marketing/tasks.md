# Tasks

> Design was intentionally skipped. This is a content, metadata, and asset change with no architectural, dependency, security, performance, or migration decisions beyond the delta specs.

## 1. Shared Metadata, Icons, and Docs Bundle

- [x] 1.1 Update `src/lib/site.ts` so the tagline covers store and price tracking, Price History, unit pricing, and optional receipt matching, then run `npx astro check` and verify the module compiles
- [x] 1.2 Add a `receipt` icon to `src/components/Icon.astro` for the Prices & Receipts feature group, then run `npx astro check` and verify the icon path renders with `fill="none"`
- [x] 1.3 Refresh the docs bundle with `npm run fetch:docs`, then verify `public/docs/use/inventory-and-expiration.html` contains Price History, `public/docs/use/shopping-mode.html` contains Match Receipt, and `public/docs/self-hosting/configuration.html` contains `LLM_RECEIPT_MODEL`, `BASE_PATH`, and `TRUST_INGRESS_HEADER`

## 2. Features Page and Home Page

- [x] 2.1 Update `src/lib/features.ts` to replace Shopping Mode, Store Layouts, Cart tab, Cancel Trip, Transfer Mode, Finish Shopping & Print, and Scan / Action with the current Shopping workspace, Stores, In Cart, Put Away, Finish & Print, and Scan vocabulary, then verify no stale terms remain in the module
- [x] 2.2 Add the `prices-and-receipts` feature group to `src/lib/features.ts` with purchase store and unit price capture, Price History, normalized unit pricing, household currency, optional Beta Match Receipt, the `receipt` icon, and `price-history.png`, then run `npx astro check` and verify the jump-nav entry and section render
- [x] 2.3 Update `src/pages/features.astro` metadata and the group-specific CTA for Prices & Receipts (link to `/docs/use/inventory-and-expiration.html#price-history-and-unit-pricing`), then run `npm run build` and verify the page has one `h1`, the new anchor, and a unique description
- [x] 2.4 Update `src/pages/index.astro` hero lede, workflow steps 1 and 5, the Shopping daily workflow card, the new store and price section with `price-history.png`, the meta description, and JSON-LD (`featureList` plus a description covering price tracking), then run `npm run build` and verify the new section and links render
- [x] 2.5 Verify the Home and Features copy uses lowercase `itemized`, contains no em dashes, and does not use release-note framing by running `npm run build && npm run check:seo`

## 3. Configuration, Self-Host, and Install Pages

- [x] 3.1 Add `BASE_PATH`, `TRUST_INGRESS_HEADER`, and `LLM_RECEIPT_MODEL` to `src/lib/config.ts` with defaults and descriptions, then run `npx astro check` and verify all three variables are present
- [x] 3.2 Update `src/pages/configuration.astro` to include the new variables in the environment-only caveat and add the in-app Currency and Receipt Matching Model guidance, then run `npm run build` and verify `/configuration/` lists every variable
- [x] 3.3 Add a Subpath and Home Assistant Ingress section to `src/pages/self-host.astro`, including `BASE_PATH`, `TRUST_INGRESS_HEADER`, stable `BASE_URL` guidance, and the OIDC caveat, then run `npm run check:links` and verify the new anchor resolves
- [x] 3.4 Replace Scan / Action with Scan in `src/pages/install.astro` and verify the Install page description and body contain no stale term

## 4. Trust Pages

- [x] 4.1 Update `src/pages/privacy.astro` to state that purchase prices and Price History stay in local SQLite, that receipt photos go only to the configured vision provider and are never persisted, and that receipt matching is disabled in the demo, then run `npm run build` and verify the rendered text
- [x] 4.2 Update `src/pages/security.astro` to document receipt upload limits and in-memory processing, then run `npm run build` and verify the security controls list includes the receipt control

## 5. Screenshots and Visual Evidence

Screenshots are supplied by the upstream docs repository and are intentionally not modified in this change. The website references the upstream `docs/assets` files, including `price-history.png`.

## 6. Integration Verification

- [x] 6.1 Run `npm run build && npm run check && npm run check:dist` and verify type checks, internal links, SEO metadata, and script hygiene pass
- [x] 6.2 Run `npm run test:browser` and verify axe-core WCAG 2.1 AA checks, zero horizontal overflow at 320px, 768px, and 1280px, and screenshot layout rendering pass on all core routes
- [x] 6.3 Run `openspec validate add-price-and-receipt-marketing --type change` and verify the change validates with all three delta specs

## Workflow follow-up

- Archive the change after implementation and review are complete.
- Confirm the refreshed docs bundle and screenshots are committed so deployments do not depend on a local itemized checkout.
