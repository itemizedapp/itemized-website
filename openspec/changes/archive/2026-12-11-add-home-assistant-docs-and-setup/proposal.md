# Proposal

## Why

The `itemized-website` marketing and setup pages still present Home Assistant exclusively as manual `TRUST_INGRESS_HEADER` local-login Ingress and `GET /api/summary` REST polling, omitting the first-party Home Assistant App (`itemizedapp/itemized-ha-app`), the `itemizedapp/itemized-hass` HACS custom integration, and the three Home Assistant mode environment variables (`AUTH_MODE`, `HA_TRUSTED_PROXIES`, `HA_APP_SLUG`).

## What Changes

- Add Home Assistant repository and My Home Assistant install constants in `src/lib/site.ts`.
- Add a **Home Assistant App** deployment section and jump-nav entry on `/self-host/` (`src/pages/self-host.astro`) alongside Docker Compose, Docker Run, and Unraid, covering one-click App install, sidebar Ingress, default Home Assistant user authentication, `/app/<slug>` QR labels, cold SQLite backups, and pairing with `itemized-hass` (HACS search, custom repository, or My Home Assistant link). Update the **Subpath & Ingress** section to direct HA OS/Supervised users to the App instead of outdated local-login-only Ingress guidance.
- Add `AUTH_MODE`, `HA_TRUSTED_PROXIES`, and `HA_APP_SLUG` to `src/lib/config.ts` and `src/pages/configuration.astro`.
- Add a dedicated **Home Assistant** feature group to `src/lib/features.ts` and `/features/` (`src/pages/features.astro`) covering the HA App, `itemized-hass` HACS integration (local App auto-detection, `/pair` browser pairing, SSE live updates, 4 sensors + expiration calendar + two-way `todo` shopping list, 6 native Home Assistant actions & Assist/LLM use, integration-native blueprints), and the zero-HACS REST option; include the Home Assistant App in the **Self-Hosting** group.
- Update the Home page (`src/pages/index.astro`) `craftHighlights` integration card, `ownershipPillars`, `nextSteps`, and JSON-LD `featureList` using balanced placement without adding a separate full-width Home Assistant band.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `landing-and-features`: Add Home Assistant App and `itemized-hass` integration highlights to `/` and a dedicated Home Assistant feature group on `/features/`.
- `self-hosting-and-setup`: Add the Home Assistant App deployment section and App-aware Ingress guidance to `/self-host/`, and document `AUTH_MODE`, `HA_TRUSTED_PROXIES`, and `HA_APP_SLUG` on `/configuration/`.

## Impact

- `src/lib/site.ts`
- `src/lib/config.ts`
- `src/lib/features.ts`
- `src/pages/index.astro`
- `src/pages/features.astro`
- `src/pages/self-host.astro`
- `src/pages/configuration.astro`
