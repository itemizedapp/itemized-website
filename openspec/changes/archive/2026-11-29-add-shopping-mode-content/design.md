# Design

## Context

See `proposal.md` for motivation and `specs/landing-and-features/spec.md` for the behavioral requirements.

The marketing site is a static Astro site (`src/pages/`, `src/lib/features.ts`, `src/lib/site.ts`) whose product screenshots and `/docs/` pages are populated at build time by `scripts/fetch-docs.mjs` (from `../itemized/dist/docs` locally, or from the latest `itemizedapp/itemized` GitHub release tarball in CI). Post-build verification (`npm run check:dist` and `npm run test:browser`) enforces broken-link checks on all internal `href`/`src`/`#fragment` targets, unique SEO metadata, zero em dashes (`—`, U+2014) across marketing pages, WCAG 2.1 AA accessibility, and zero horizontal overflow at 320px/768px/1280px.

## Goals / Non-Goals

**Goals:**
- Surface Shopping Mode prominently on `/` and `/features/` using the existing Astro layout primitives (`.grid-3`, `.shot-grid`, `.jump-nav`, `.cta-row`) with zero new CSS layout patterns.
- Reuse docs-sourced screenshots (`/docs/assets/shopping-mode.png` and `/docs/assets/shopping-mode-transfer.png`, both `2560x1600`) without duplicating binaries in `src/assets/`.
- Keep all existing anchor IDs (`#shopping-list`, etc.) intact so inbound links do not break.

**Non-Goals:**
- Rewriting or duplicating the full user guide from `itemized/docs/use/shopping-mode.md` on the marketing pages (link to `/docs/use/shopping-mode.html` for step-by-step instructions instead).
- Adding new top-level navigation items or standalone marketing routes.
- Modifying `scripts/fetch-docs.mjs` or the `itemized` repository itself.

## Decisions

1. **Dedicated `#shopping-mode` feature group on `/features/`**
   - *Decision*: Insert a new `FeatureGroup` (`id: 'shopping-mode'`, `kicker: 'Shopping Mode'`) in `src/lib/features.ts` immediately after `#shopping-list`, containing 3 feature cards (Store layouts & synced trips; Staged cart scanning & trip controls; Checkout, batch printing & Transfer Mode), 2 side-by-side screenshots (`shopping-mode.png` and `shopping-mode-transfer.png`), and a secondary CTA button to `/docs/use/shopping-mode.html` in `src/pages/features.astro`.
   - *Rationale*: Preserves `#shopping-list` intact, fits the existing 3-column card grid and 2-column `.shot-grid` pattern (matching `#inventory-and-expiration`), and gives Shopping Mode a direct anchor in the jump nav and from `/`.
   - *Alternative considered*: Expanding `#shopping-list` into a combined 4-to-6 card group with 3 screenshots. Rejected because `.grid-3` and `.shot-grid` stay cleaner with 3 cards and 2 screenshots per section, and a separate anchor lets the Home page link directly to Shopping Mode.

2. **Integrating Shopping Mode on the Home page (`/`) without breaking grid symmetry**
   - *Decision*: Update the hero lede, refine steps 1, 4, and 5 of the 5-step purchase-to-tracking workflow to mention Shopping Mode scanning, batch printing at checkout, and Transfer Mode put-away, and update the third `dailyWorkflows` card to cover both the automatic shopping list and synced Shopping Mode (linking to `/features/#shopping-mode`).
   - *Rationale*: Keeps the 5-step workflow and 3-column `.grid-3` structure balanced on desktop and mobile while weaving Shopping Mode naturally into the core narrative.
   - *Alternative considered*: Adding a fourth card to `dailyWorkflows` or a new top-level section on `/`. Rejected to avoid breaking the 3-column grid or elongating the landing page.

3. **Distinct icon for Shopping Mode**
   - *Decision*: Add a lightweight `store` inline SVG path to `src/components/Icon.astro` for `#shopping-mode` so it is visually distinct from `#shopping-list` (`shopping-cart`).
   - *Rationale*: Keeps adjacent sections on `/features/` visually scannable with minimal markup.

4. **Copy hygiene when adapting `shopping-mode.md`**
   - *Decision*: Replace any em dashes from the source documentation with commas, parentheses, or semicolons in all marketing copy, alt text, and meta descriptions.
   - *Rationale*: Required by the `static-build-and-verification` em-dash prohibition check (`npm run check:seo`).

## Risks / Trade-offs

- **[CI docs release lag]** → In CI, `scripts/fetch-docs.mjs` fetches `itemized-docs.tar.gz` from the latest GitHub release of `itemizedapp/itemized`. If this website change runs in CI before a release containing `/docs/use/shopping-mode.html`, `/docs/assets/shopping-mode.png`, and `/docs/assets/shopping-mode-transfer.png` is published, `npm run check:links` will fail. Mitigation: verify local builds against `../itemized/dist/docs` and ensure an `itemized` release with the updated docs bundle is published before deploying the website to CI/production.
- **[Section alternating backgrounds on `/features/`]** → Inserting a new group in `FEATURE_GROUPS` shifts `idx % 2 === 1` alternating `section-alt` backgrounds for subsequent groups and the final CTA section (`features-cta-title` currently hardcodes `section-alt`). Mitigation: inspect `/features/` after adding the 9th group (0-indexed 0..8, so index 8 is non-alt and the final CTA `section-alt` alternates cleanly with index 8).
