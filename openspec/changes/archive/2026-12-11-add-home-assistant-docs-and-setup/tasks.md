# Tasks

## 1. Site Links and Environment Reference

- [x] 1.1 Update `src/lib/site.ts` with Home Assistant App (`itemizedapp/itemized-ha-app`), HACS integration (`itemizedapp/itemized-hass`), and My Home Assistant one-click install URL constants, verifying `npm run check` passes without type errors.
- [x] 1.2 Add `AUTH_MODE`, `HA_TRUSTED_PROXIES`, and `HA_APP_SLUG` to `ENV_VARS` in `src/lib/config.ts` and update the env-only summary in `src/pages/configuration.astro`, confirming the Configuration table matches upstream `configuration.md` and `npm run check` passes.

## 2. Self-Host, Features, and Home Page Content

- [x] 2.1 Update `src/pages/self-host.astro` to add a **Home Assistant** jump-nav link and dedicated deployment section (`#home-assistant`) covering `itemized-ha-app` one-click install, sidebar Ingress, default `auth_mode: home_assistant`, `/app/<slug>` QR labels, cold SQLite backups, and pairing with `itemized-hass` (HACS search / custom repo / My Home Assistant link), and update `#ingress` to direct HA OS/Supervised users to the App while preserving manual `TRUST_INGRESS_HEADER` guidance.
- [x] 2.2 Add a dedicated **Home Assistant** feature group (and update **Self-Hosting** and notifications/API copy) in `src/lib/features.ts` and `src/pages/features.astro`, checking `src/components/Icon.astro` for icon availability and avoiding em-dashes and mid-sentence capitalized `Itemized`.
- [x] 2.3 Update `src/pages/index.astro` (`craftHighlights`, `ownershipPillars`, `nextSteps`, and JSON-LD `featureList`) to highlight the Home Assistant App and `itemized-hass` integration without adding a separate full-width Home Assistant landing band, ensuring all prose has zero em-dashes and lowercase `itemized` mid-sentence.

## 3. Build, Links, and Browser Verification

- [x] 3.1 Run `npm run check && npm run build && npm run check:dist` in `/Users/hagerman/Code/itemized-website`, confirming zero broken links (including in CI release-docs mode), valid SEO metadata, and script hygiene.
- [x] 3.2 Run `npm run test:browser` in `/Users/hagerman/Code/itemized-website` and confirm Playwright WCAG 2.1 AA accessibility, responsive width overflow, and no-JS checks pass across all pages.
